/**
 * Builds normalized seed files in data/seed/ from the raw scrape in data/source-products/.
 * The raw scrape is never modified. Data-quality fixes follow docs/18-product-data-import.md §5;
 * anything that needs the owner's confirmation is kept in `reviewNotes`.
 *
 * English text comes from data/seed/i18n/en.json, keyed by the id of each Arabic source string
 * (data/seed/i18n/source-strings.json). Missing translations fall back to Arabic.
 *
 * Usage: pnpm seed:build
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  seedBundle,
  type ProductSeed,
  type SeedBundle,
  type Translatable,
} from '@infinite/validation';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const sourceDir = join(root, 'data/source-products');
const seedDir = join(root, 'data/seed');
const i18nDir = join(seedDir, 'i18n');

interface RawProduct {
  id: string;
  type: 'available' | 'ask-us' | 'soon';
  category: { id: string; name: string };
  code: string;
  name: string;
  description: string;
  originalPrice: number;
  price: number;
  specifications: { key: string; value: string }[];
  guarantee: string;
  cancellationPolicy: string;
  faq: { question: string; answer: string }[];
  mainSpecs: { title: string; desc: string }[];
  local_images: string[];
  local_video?: string | null;
}

const raw: RawProduct[] = JSON.parse(readFileSync(join(sourceDir, 'products.json'), 'utf8'));

// ───────────── translations ─────────────

const sourceStrings = new Map<string, string>();
const en: Record<string, string> = existsSync(join(i18nDir, 'en.json'))
  ? JSON.parse(readFileSync(join(i18nDir, 'en.json'), 'utf8'))
  : {};
let missing = 0;

const stringId = (ar: string) => createHash('sha1').update(ar).digest('hex').slice(0, 10);

/** Translatable value for an Arabic source string. */
function t(ar: string): Translatable {
  const text = ar.trim();
  const id = stringId(text);
  sourceStrings.set(id, text);
  const english = en[id];
  if (!english) missing++;
  return english ? { ar: text, en: english } : { ar: text };
}

// ───────────── fixed reference data ─────────────

const currencies: SeedBundle['currencies'] = [
  {
    code: 'USD',
    name: { ar: 'دولار أمريكي', en: 'US Dollar' },
    symbol: '$',
    decimals: 0,
    roundingStep: '1',
    roundingMode: 'nearest',
    symbolPosition: 'before',
    isBase: true,
    active: true,
    rate: '1',
    needsConfirmation: false,
  },
  {
    // Syrian pound after the redenomination (two zeros removed). The rate and the rounding
    // step are placeholders until the owner confirms them (docs/05 §2).
    code: 'SYP',
    name: { ar: 'ليرة سورية', en: 'Syrian Pound' },
    symbol: 'ل.س',
    decimals: 0,
    roundingStep: '10',
    roundingMode: 'up',
    symbolPosition: 'after',
    isBase: false,
    active: true,
    rate: '120',
    needsConfirmation: true,
  },
];

const categories: SeedBundle['categories'] = [
  {
    slug: 'solar',
    parent: null,
    name: { ar: 'طاقة شمسية', en: 'Solar Energy' },
    sortOrder: 1,
    synonyms: ['طاقة', 'سولار', 'solar', 'منظومة'],
  },
  {
    slug: 'inverters',
    parent: 'solar',
    name: { ar: 'انفرترات', en: 'Inverters' },
    sortOrder: 1,
    synonyms: ['انفرتر', 'إنفرتر', 'عاكس', 'inverter'],
  },
  {
    slug: 'batteries',
    parent: 'solar',
    name: { ar: 'بطاريات', en: 'Batteries' },
    sortOrder: 2,
    synonyms: ['بطارية', 'ليثيوم', 'ليتيوم', 'بطاريه', 'battery', 'lithium'],
  },
  {
    slug: 'panels',
    parent: 'solar',
    name: { ar: 'ألواح شمسية', en: 'Solar Panels' },
    sortOrder: 3,
    synonyms: ['لوح', 'لوحة', 'الواح', 'ألواح', 'بانل', 'panel'],
  },
  {
    slug: 'ac',
    parent: null,
    name: { ar: 'مكيفات', en: 'Air Conditioners' },
    sortOrder: 2,
    synonyms: ['مكيف', 'مكيّف', 'سبليت', 'تكييف', 'ac', 'air conditioner'],
  },
  {
    slug: 'kitchen',
    parent: null,
    name: { ar: 'أجهزة مطبخ', en: 'Kitchen Appliances' },
    sortOrder: 3,
    synonyms: [
      'براد',
      'ثلاجة',
      'تلاجة',
      'ليزرية',
      'تحريضية',
      'غاز كهربائي',
      'fridge',
      'induction',
      'cooker',
    ],
  },
  {
    slug: 'heating',
    parent: null,
    name: { ar: 'أجهزة تدفئة', en: 'Heating' },
    sortOrder: 4,
    synonyms: ['صوبة', 'صوبيا', 'مدفأة', 'سخان', 'heater'],
  },
  {
    slug: 'cleaning',
    parent: null,
    name: { ar: 'أجهزة تنظيف', en: 'Cleaning' },
    sortOrder: 5,
    synonyms: ['روبوت', 'مكنسة', 'غسالة', 'vacuum', 'robot', 'washing machine'],
  },
];

const governorates: SeedBundle['governorates'] = [
  ['damascus', 'دمشق', 'Damascus'],
  ['rif-dimashq', 'ريف دمشق', 'Rif Dimashq'],
  ['aleppo', 'حلب', 'Aleppo'],
  ['homs', 'حمص', 'Homs'],
  ['hama', 'حماة', 'Hama'],
  ['latakia', 'اللاذقية', 'Latakia'],
  ['tartus', 'طرطوس', 'Tartus'],
  ['idlib', 'إدلب', 'Idlib'],
  ['raqqa', 'الرقة', 'Raqqa'],
  ['deir-ez-zor', 'دير الزور', 'Deir ez-Zor'],
  ['hasakah', 'الحسكة', 'Al-Hasakah'],
  ['daraa', 'درعا', 'Daraa'],
  ['as-suwayda', 'السويداء', 'As-Suwayda'],
  ['quneitra', 'القنيطرة', 'Quneitra'],
].map(([code, ar, enName]) => ({
  code: code!,
  name: { ar: ar!, en: enName! },
  // From the current site: Aleppo 1 day, everywhere else 3 days.
  deliveryDays: code === 'aleppo' ? 1 : 3,
  // Placeholder until the technical team sets per-governorate values (docs/08 §2).
  peakSunHours: 5,
}));

const branches: SeedBundle['branches'] = [
  {
    code: 'aleppo-aziziyah',
    name: { ar: 'فرع العزيزية', en: 'Al-Aziziyah Branch' },
    city: { ar: 'حلب', en: 'Aleppo' },
    governorate: 'aleppo',
    address: {
      ar: 'شارع سينما أوغاريت، مقابل مدرسة المحبة',
      en: 'Ugarit Cinema Street, opposite Al-Mahabba School',
    },
  },
  {
    code: 'damascus-qusour',
    name: { ar: 'فرع القصور', en: 'Al-Qusour Branch' },
    city: { ar: 'دمشق', en: 'Damascus' },
    governorate: 'damascus',
    address: { ar: 'القصور، شارع الكندي', en: 'Al-Qusour, Al-Kindi Street' },
  },
];

// ───────────── product normalization ─────────────

const brandOf = (name: string): string | null => {
  for (const b of ['Felicity', 'Must', 'Jinko', 'Longi', 'Trina', 'Risen'])
    if (name.includes(b)) return b;
  return 'Infinite';
};

function subCategory(p: RawProduct): string {
  if (p.category.id !== 'solar') return p.category.id;
  if (p.id.startsWith('inverter')) return 'inverters';
  if (p.id.startsWith('felicity') || p.id.startsWith('must')) return 'batteries';
  return 'panels';
}

function warranty(
  p: RawProduct,
  notes: string[],
): { months: number | null; terms: Translatable | null } {
  const g = p.guarantee.trim();
  if (g === '7 سنوات2') {
    notes.push('Warranty was "7 سنوات2" in the source (typo); normalized to 7 years.');
    return { months: 84, terms: null };
  }
  const table: Record<string, number> = {
    'سنة واحدة': 12,
    سنتان: 24,
    '3 سنوات': 36,
    '5 سنوات': 60,
    '7 سنوات': 84,
    '10 سنوات': 120,
  };
  if (g in table) return { months: table[g]!, terms: null };
  if (g === '3 سنوات ضمان شامل') return { months: 36, terms: t('ضمان شامل') };
  notes.push(`Warranty "${g}" has no duration; owner must set it.`);
  return { months: null, terms: g === 'غير محدد' ? null : t(g) };
}

function energy(p: RawProduct, sub: string): ProductSeed['energy'] {
  const e: ProductSeed['energy'] = {};
  if (sub === 'inverters') {
    const w = Number(/inverter-(\d+)/.exec(p.id)?.[1]);
    if (w) e.inverterW = w;
  }
  if (sub === 'batteries') {
    const v = Number(/(\d+)V/.exec(p.name)?.[1]);
    if (v) e.batteryVoltage = v;
    const cap = p.specifications.find((s) => /السعة|الطاقة/.test(s.key) && /كيلوواط/.test(s.value));
    const kwh = cap ? Number(/([\d.]+)/.exec(cap.value)?.[1]) : NaN;
    if (kwh) e.batteryWh = Math.round(kwh * 1000);
  }
  if (sub === 'panels') {
    const w = Number(/(\d{3})W/.exec(p.name)?.[1]);
    if (w) e.panelW = w;
  }
  return e;
}

function normalizeName(p: RawProduct, sub: string, notes: string[]): string {
  let name = p.name.trim();
  if (sub === 'inverters') {
    // "انفرتر 2500kw" is a 2.5 kW (2500 W) inverter (docs/18 §5.1).
    name = name.replace(/(\d+)\s*kw/i, (_, w: string) => `${Number(w) / 1000} كيلوواط`);
    notes.push(`Name unit fixed from "${p.name}" (W, not kW).`);
  }
  if (sub === 'panels') name = name.replace('لوحة طاقة', 'لوح طاقة');
  return name;
}

function priceFields(p: RawProduct, notes: string[]) {
  const price = p.price > 0 ? String(p.price) : null;
  const compare = p.originalPrice > p.price && p.price > 0 ? String(p.originalPrice) : null;
  if (p.type === 'available') {
    return {
      priceMode: compare ? 'offer' : 'visible',
      availability: 'available',
      basePrice: price,
      compareAtPrice: compare,
      internalPrice: null,
    } as const;
  }
  if (p.type === 'ask-us') {
    if (price)
      notes.push(
        `Ask-price product has a price in the source (${p.price}); kept as internal price only. Confirm whether it should be public.`,
      );
    return {
      priceMode: 'ask_price',
      availability: 'available',
      basePrice: null,
      compareAtPrice: null,
      internalPrice: price,
    } as const;
  }
  if (price) notes.push(`Coming-soon product shows a public price (${p.price}); confirm it.`);
  return {
    priceMode: price ? (compare ? 'offer' : 'visible') : 'ask_price',
    availability: 'coming_soon',
    basePrice: price,
    compareAtPrice: compare,
    internalPrice: null,
  } as const;
}

const extraNotes: Record<string, string> = {
  'inverter-4000':
    'Description mentions a 5000 W solar charger while the name says 4000 W; confirm.',
  'felicity-fla-24200': 'Warranty is 10 years while other Felicity batteries have 7; confirm.',
};

const products: ProductSeed[] = raw.map((p) => {
  const notes: string[] = [];
  const sub = subCategory(p);
  const w = warranty(p, notes);
  const prices = priceFields(p, notes);
  if (extraNotes[p.id]) notes.push(extraNotes[p.id]!);
  const description = p.description.replace(
    /(\d{4,5})kw/gi,
    (_, n: string) => `${Number(n) / 1000} كيلوواط`,
  );
  return {
    slug: p.id,
    sku: p.code,
    category: sub,
    brand: brandOf(p.name),
    name: t(normalizeName(p, sub, notes)),
    description: t(description),
    highlights: p.mainSpecs.map((h) => ({ title: t(h.title), description: t(h.desc) })),
    specs: p.specifications.map((s) => ({ key: t(s.key), value: t(s.value) })),
    energy: energy(p, sub),
    ...prices,
    warrantyMonths: w.months,
    warrantyTerms: w.terms,
    faq: p.faq.map((f) => ({ question: t(f.question), answer: t(f.answer) })),
    images: p.local_images.map((i) => `data/source-products/${i}`),
    video: p.local_video ? `data/source-products/${p.local_video}` : null,
    legacyPath: `/products/${p.id}`,
    reviewNotes: notes,
    translationStatus: 'machine',
  };
});

// Cancellation policy is shared by every product; register it for translation.
const policy = t(raw[0]!.cancellationPolicy);

const bundle = seedBundle.parse({ currencies, categories, branches, governorates, products });

mkdirSync(i18nDir, { recursive: true });
const write = (file: string, data: unknown) =>
  writeFileSync(join(seedDir, file), `${JSON.stringify(data, null, 2)}\n`, 'utf8');
write('currencies.json', bundle.currencies);
write('categories.json', bundle.categories);
write('branches.json', bundle.branches);
write('governorates.json', bundle.governorates);
write('products.json', bundle.products);
write('policies.json', { cancellation: policy });
write(
  'i18n/source-strings.json',
  Object.fromEntries([...sourceStrings].sort(([a], [b]) => a.localeCompare(b))),
);

const notes = bundle.products.filter((p) => p.reviewNotes.length).length;
console.log(
  `Seed built: ${bundle.products.length} products, ${bundle.categories.length} categories, ` +
    `${sourceStrings.size} source strings (${missing} uses without English), ${notes} products with review notes.`,
);
