import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@infinite/db';
import { resolvePrice, type CurrencyDef } from '@infinite/pricing';
import { PrismaService } from '../prisma.service.js';

type Json = Prisma.JsonValue;

export interface PublicPrice {
  mode: 'visible' | 'ask_price' | 'starting_from' | 'offer';
  currency: string;
  /** Null for ask_price: hidden prices never leave the API. */
  amount: string | null;
  compareAt: string | null;
}

/** Public product view. Internal prices and review notes are never included. */
export interface PublicProduct {
  slug: string;
  sku: string;
  category: string;
  brand: string | null;
  name: Json;
  description?: Json;
  highlights?: Json;
  specs?: Json;
  faq?: Json;
  energy: Json;
  availability: string;
  warrantyMonths: number | null;
  price: PublicPrice;
  images: string[];
}

@Injectable()
export class CatalogService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  private mediaUrl(key: string) {
    return `${process.env.S3_PUBLIC_URL ?? 'http://localhost:9000/media'}/${key}`;
  }

  async categories() {
    const rows = await this.prisma.client.category.findMany({
      orderBy: { sortOrder: 'asc' },
      include: { _count: { select: { products: { where: { publishState: 'published' } } } } },
    });
    const roots = rows.filter((r) => !r.parentId);
    return roots.map((root) => {
      const children = rows
        .filter((c) => c.parentId === root.id)
        .map((c) => ({ slug: c.slug, name: c.name, productCount: c._count.products }));
      return {
        slug: root.slug,
        name: root.name,
        productCount: root._count.products + children.reduce((n, c) => n + c.productCount, 0),
        children,
      };
    });
  }

  private async currency(code: string | undefined) {
    const base = await this.prisma.client.currency.findFirstOrThrow({ where: { isBase: true } });
    const target = code
      ? await this.prisma.client.currency.findFirst({
          where: { code: code.toUpperCase(), active: true },
        })
      : null;
    const cur = target ?? base;
    const rate =
      cur.code === base.code
        ? undefined
        : (
            await this.prisma.client.exchangeRate.findFirst({
              where: { currencyCode: cur.code, effectiveFrom: { lte: new Date() } },
              orderBy: { effectiveFrom: 'desc' },
            })
          )?.rate.toString();
    const def: CurrencyDef = {
      code: cur.code,
      decimals: cur.decimals,
      roundingStep: cur.roundingStep.toString(),
      roundingMode: cur.roundingMode,
      symbol: cur.symbol,
      symbolPosition: cur.symbolPosition,
    };
    return { base: base.code, def, rate };
  }

  private price(
    p: {
      priceMode: PublicPrice['mode'];
      basePrice: Prisma.Decimal | null;
      compareAtPrice: Prisma.Decimal | null;
      prices: { currencyCode: string; amount: Prisma.Decimal }[];
    },
    cur: Awaited<ReturnType<CatalogService['currency']>>,
  ): PublicPrice {
    if (p.priceMode === 'ask_price' || !p.basePrice) {
      return { mode: 'ask_price', currency: cur.def.code, amount: null, compareAt: null };
    }
    const explicitPrices = p.prices.map((x) => ({
      currency: x.currencyCode,
      amount: x.amount.toString(),
    }));
    const resolve = (amount: string) =>
      resolvePrice({
        basePrice: amount,
        baseCurrency: cur.base,
        target: cur.def,
        rate: cur.rate,
        explicitPrices,
      }).amount;
    return {
      mode: p.priceMode,
      currency: cur.def.code,
      amount: resolve(p.basePrice.toString()),
      compareAt: p.compareAtPrice
        ? resolvePrice({
            basePrice: p.compareAtPrice.toString(),
            baseCurrency: cur.base,
            target: cur.def,
            rate: cur.rate,
          }).amount
        : null,
    };
  }

  async products(opts: { category?: string; currency?: string }): Promise<PublicProduct[]> {
    const cur = await this.currency(opts.currency);
    const rows = await this.prisma.client.product.findMany({
      where: {
        publishState: 'published',
        ...(opts.category
          ? { category: { OR: [{ slug: opts.category }, { parent: { slug: opts.category } }] } }
          : {}),
      },
      include: {
        category: { select: { slug: true } },
        brand: { select: { name: true } },
        prices: { where: { priceList: 'retail' } },
        media: { where: { kind: 'image' }, orderBy: { sortOrder: 'asc' }, take: 1 },
      },
      orderBy: [{ availability: 'asc' }, { createdAt: 'asc' }],
    });
    return rows.map((p) => ({
      slug: p.slug,
      sku: p.sku,
      category: p.category.slug,
      brand: p.brand?.name ?? null,
      name: p.name,
      energy: p.energy,
      availability: p.availability,
      warrantyMonths: p.warrantyMonths,
      price: this.price(p, cur),
      images: p.media.map((m) => this.mediaUrl(m.key)),
    }));
  }

  async product(slug: string, currency?: string): Promise<PublicProduct> {
    const cur = await this.currency(currency);
    const p = await this.prisma.client.product.findFirst({
      where: { slug, publishState: 'published' },
      include: {
        category: { select: { slug: true } },
        brand: { select: { name: true } },
        prices: { where: { priceList: 'retail' } },
        media: { orderBy: { sortOrder: 'asc' } },
      },
    });
    if (!p) throw new NotFoundException(`Product ${slug} not found`);
    return {
      slug: p.slug,
      sku: p.sku,
      category: p.category.slug,
      brand: p.brand?.name ?? null,
      name: p.name,
      description: p.description,
      highlights: p.highlights,
      specs: p.specs,
      faq: p.faq,
      energy: p.energy,
      availability: p.availability,
      warrantyMonths: p.warrantyMonths,
      price: this.price(p, cur),
      images: p.media.filter((m) => m.kind === 'image').map((m) => this.mediaUrl(m.key)),
    };
  }
}
