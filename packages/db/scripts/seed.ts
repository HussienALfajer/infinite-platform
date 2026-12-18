/**
 * Idempotent seed: loads data/seed/*.json into PostgreSQL and uploads media to S3-compatible storage.
 * Running it twice creates no duplicates: every row is upserted by a stable key (code, slug, sku).
 *
 * Usage: pnpm db:seed            (database + media)
 *        pnpm db:seed --no-media (database only)
 */
import { config } from 'dotenv';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CreateBucketCommand,
  HeadBucketCommand,
  HeadObjectCommand,
  PutBucketPolicyCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { seedBundle } from '@infinite/validation';
import { createPrismaClient, type Prisma } from '../src/index.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
config({ path: join(root, '.env') });

const read = (file: string) => JSON.parse(readFileSync(join(root, 'data/seed', file), 'utf8'));
const bundle = seedBundle.parse({
  currencies: read('currencies.json'),
  categories: read('categories.json'),
  branches: read('branches.json'),
  governorates: read('governorates.json'),
  products: read('products.json'),
});

const prisma = createPrismaClient();
const withMedia = !process.argv.includes('--no-media');
const json = (v: unknown) => v as Prisma.InputJsonValue;

async function seedSettings() {
  for (const lang of [
    { code: 'ar', name: 'العربية', direction: 'rtl', isDefault: true, sortOrder: 1 },
    { code: 'en', name: 'English', direction: 'ltr', isDefault: false, sortOrder: 2 },
  ] as const) {
    await prisma.language.upsert({ where: { code: lang.code }, create: lang, update: lang });
  }

  for (const c of bundle.currencies) {
    const data = {
      name: json(c.name),
      symbol: c.symbol,
      decimals: c.decimals,
      roundingStep: c.roundingStep,
      roundingMode: c.roundingMode,
      symbolPosition: c.symbolPosition,
      isBase: c.isBase,
      active: c.active,
      needsConfirmation: c.needsConfirmation,
    };
    await prisma.currency.upsert({
      where: { code: c.code },
      create: { code: c.code, ...data },
      update: data,
    });
    // Rates are history: add a row only when the latest rate differs.
    const latest = await prisma.exchangeRate.findFirst({
      where: { currencyCode: c.code },
      orderBy: { effectiveFrom: 'desc' },
    });
    if (!latest || latest.rate.toString() !== c.rate) {
      await prisma.exchangeRate.create({
        data: { currencyCode: c.code, rate: c.rate, setBy: 'seed' },
      });
    }
  }

  for (const g of bundle.governorates) {
    const data = { name: json(g.name), deliveryDays: g.deliveryDays, peakSunHours: g.peakSunHours };
    await prisma.governorate.upsert({
      where: { code: g.code },
      create: { code: g.code, ...data },
      update: data,
    });
  }

  for (const b of bundle.branches) {
    const data = {
      name: json(b.name),
      city: json(b.city),
      address: json(b.address),
      governorateCode: b.governorate,
    };
    await prisma.branch.upsert({
      where: { code: b.code },
      create: { code: b.code, ...data },
      update: data,
    });
  }
}

async function seedCatalog(): Promise<Map<string, string>> {
  const categoryIds = new Map<string, string>();
  // Parents first.
  const ordered = [...bundle.categories].sort((a, b) => Number(!!a.parent) - Number(!!b.parent));
  for (const c of ordered) {
    const data = {
      name: json(c.name),
      synonyms: c.synonyms,
      sortOrder: c.sortOrder,
      parentId: c.parent ? (categoryIds.get(c.parent) ?? null) : null,
    };
    const row = await prisma.category.upsert({
      where: { slug: c.slug },
      create: { slug: c.slug, ...data },
      update: data,
    });
    categoryIds.set(c.slug, row.id);
  }

  const brandIds = new Map<string, string>();
  for (const name of new Set(bundle.products.map((p) => p.brand).filter((b): b is string => !!b))) {
    const slug = name.toLowerCase();
    const row = await prisma.brand.upsert({
      where: { slug },
      create: { slug, name },
      update: { name },
    });
    brandIds.set(name, row.id);
  }

  const productIds = new Map<string, string>();
  for (const p of bundle.products) {
    const categoryId = categoryIds.get(p.category);
    if (!categoryId) throw new Error(`Unknown category ${p.category} for ${p.slug}`);
    const data = {
      sku: p.sku,
      categoryId,
      brandId: p.brand ? (brandIds.get(p.brand) ?? null) : null,
      name: json(p.name),
      description: json(p.description),
      highlights: json(p.highlights),
      specs: json(p.specs),
      energy: json(p.energy),
      faq: json(p.faq),
      priceMode: p.priceMode,
      availability: p.availability,
      basePrice: p.basePrice,
      compareAtPrice: p.compareAtPrice,
      internalPrice: p.internalPrice,
      warrantyMonths: p.warrantyMonths,
      warrantyTerms: p.warrantyTerms ? json(p.warrantyTerms) : undefined,
      reviewNotes: p.reviewNotes,
      translationStatus: p.translationStatus,
      publishState: 'published' as const,
    };
    const row = await prisma.product.upsert({
      where: { slug: p.slug },
      create: { slug: p.slug, ...data },
      update: data,
    });
    productIds.set(p.slug, row.id);

    // Keep the old site's URL working (docs/15, CLAUDE.md): /products/<id> → /ar/products/<id>.
    const redirect = { toPath: `/ar/products/${p.slug}`, statusCode: 301 };
    await prisma.redirect.upsert({
      where: { fromPath: p.legacyPath },
      create: { fromPath: p.legacyPath, ...redirect },
      update: redirect,
    });
  }
  return productIds;
}

const contentTypes: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
};

async function seedMedia(productIds: Map<string, string>) {
  const bucket = process.env.S3_BUCKET_MEDIA ?? 'media';
  const s3 = new S3Client({
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION ?? 'us-east-1',
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY ?? '',
      secretAccessKey: process.env.S3_SECRET_KEY ?? '',
    },
  });

  try {
    await s3.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch {
    await s3.send(new CreateBucketCommand({ Bucket: bucket }));
    // Product media is public; private documents (IDs, installment files) use a separate bucket.
    await s3.send(
      new PutBucketPolicyCommand({
        Bucket: bucket,
        Policy: JSON.stringify({
          Version: '2012-10-17',
          Statement: [
            {
              Effect: 'Allow',
              Principal: '*',
              Action: ['s3:GetObject'],
              Resource: [`arn:aws:s3:::${bucket}/*`],
            },
          ],
        }),
      }),
    );
  }

  let uploaded = 0;
  let skipped = 0;
  for (const p of bundle.products) {
    const productId = productIds.get(p.slug)!;
    const files = [
      ...p.images.map((f) => ({ f, kind: 'image' as const })),
      ...(p.video ? [{ f: p.video, kind: 'video' as const }] : []),
    ];
    for (const [index, { f, kind }] of files.entries()) {
      const body = readFileSync(join(root, f));
      const checksum = createHash('sha256').update(body).digest('hex');
      // Shared category videos are stored once under media/shared/.
      const key =
        kind === 'video' ? `shared/videos/${basename(f)}` : `products/${p.slug}/${basename(f)}`;
      const exists = await s3
        .send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
        .then((r) => r.Metadata?.checksum === checksum)
        .catch(() => false);
      if (exists) skipped++;
      else {
        await s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: body,
            ContentType: contentTypes[extname(f).toLowerCase()] ?? 'application/octet-stream',
            CacheControl: 'public, max-age=31536000, immutable',
            Metadata: { checksum },
          }),
        );
        uploaded++;
      }
      const data = {
        kind,
        sortOrder: index,
        checksum,
        alt: kind === 'image' ? json(p.name) : undefined,
      };
      await prisma.productMedia.upsert({
        where: { productId_key: { productId, key } },
        create: { productId, key, ...data },
        update: data,
      });
    }
  }
  console.log(`Media: ${uploaded} uploaded, ${skipped} already present.`);
}

async function main() {
  await seedSettings();
  const productIds = await seedCatalog();
  if (withMedia) await seedMedia(productIds);
  const counts = {
    currencies: await prisma.currency.count(),
    categories: await prisma.category.count(),
    products: await prisma.product.count(),
    branches: await prisma.branch.count(),
    governorates: await prisma.governorate.count(),
    media: await prisma.productMedia.count(),
    redirects: await prisma.redirect.count(),
  };
  console.log('Seed complete:', counts);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
