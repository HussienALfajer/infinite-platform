/**
 * Builds normalized seed files in data/seed/ from the raw scrape in data/source-products/.
 * The raw scrape is never modified. Data-quality fixes follow docs/18-product-data-import.md §5;
 * every fix is logged in `dataFixes`, and anything still open for the company in `reviewNotes`.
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
    // New Syrian pound (two zeros removed). Selling rate in the Damascus/Aleppo market on
    // 2026-12-18 (~158 buy / 158.5 sell; the central bank bulletin of 2026-12-17 was 134.5).
    // Stores price at the market selling rate; the admin updates it (docs/05 §2, D-37).
    code: 'SYP',
    name: { ar: 'ليرة سورية', en: 'Syrian Pound' },
    symbol: 'ل.س',
    decimals: 0,
    roundingStep: '100',
    roundingMode: 'up',
    symbolPosition: 'after',
    isBase: false,
    active: true,
    rate: '158.5',
    needsConfirmation: false,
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
  fixes: string[],
): { months: number | null; terms: Translatable | null } {
  const g = p.guarantee.trim();
  if (g === '7 سنوات2') {
    fixes.push('Warranty "7 سنوات2" (typo) normalized to 7 years.');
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
  // No duration in the source. A duration is never invented (it is a binding policy):
  // the product shows the company's own wording instead.
  if (g === 'غير محدد') {
    fixes.push(
      'Warranty "غير محدد" shown as "per the manufacturer\'s warranty, ask us for details".',
    );
    return { months: null, terms: t('حسب ضمان الشركة المصنّعة، اسألنا عن التفاصيل') };
  }
  fixes.push(`Warranty "${g}" shown as written, without a duration.`);
  return { months: null, terms: t(g) };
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

function normalizeName(p: RawProduct, sub: string, fixes: string[]): string {
  let name = p.name.trim();
  if (sub === 'inverters') {
    // "انفرتر 2500kw" is a 2.5 kW (2500 W) inverter (docs/18 §5.1).
    name = name.replace(/(\d+)\s*kw/i, (_, w: string) => `${Number(w) / 1000} كيلوواط`);
    fixes.push(`Name unit fixed from "${p.name}" (W, not kW).`);
  }
  if (sub === 'panels') name = name.replace('لوحة طاقة', 'لوح طاقة');
  return name;
}

function priceFields(p: RawProduct, fixes: string[]) {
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
      fixes.push(
        `Ask-price product carried a price (${p.price}); kept hidden as on the current site, stored as internal price.`,
      );
    return {
      priceMode: 'ask_price',
      availability: 'available',
      basePrice: null,
      compareAtPrice: null,
      internalPrice: price,
    } as const;
  }
  // A coming-soon price can still change before arrival, so it is not published:
  // the page offers "notify me when available" instead.
  if (price)
    fixes.push(
      `Coming-soon product price (${p.price}) hidden until arrival; stored as internal price.`,
    );
  return {
    priceMode: 'ask_price',
    availability: 'coming_soon',
    basePrice: null,
    compareAtPrice: null,
    internalPrice: price,
  } as const;
}

const extraFixes: Record<string, string> = {
  'inverter-4000':
    'Not a contradiction: 4 kW is the inverter output and 5 kW is the solar charger (PV input) limit; the description now says so explicitly.',
  'felicity-fla-24200':
    'Warranty of 10 years kept: it matches the product\'s own description ("ضمان طويل يصل إلى 10 سنوات").',
};

const products: ProductSeed[] = raw.map((p) => {
  const fixes: string[] = [];
  const sub = subCategory(p);
  const w = warranty(p, fixes);
  const prices = priceFields(p, fixes);
  if (extraFixes[p.id]) fixes.push(extraFixes[p.id]!);
  // "كرت الشمسي 5000kw" is the solar charger rating in W: state it clearly, and use
  // Arabic commas in the feature list.
  const description = p.description
    .replace(/(\d{4,5})kw/gi, (_, n: string) => `${Number(n) / 1000} كيلوواط`)
    .replace(/كرت الشمسي\s*([\d.]+) كيلوواط/g, 'شاحن شمسي حتى $1 كيلوواط')
    .replace(/\s*,(?!\d{3})\s*/g, '، ');
  return {
    slug: p.id,
    sku: p.code,
    category: sub,
    brand: brandOf(p.name),
    name: t(normalizeName(p, sub, fixes)),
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
    reviewNotes: [],
    dataFixes: fixes,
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

const notes = bundle.products.filter((p) => p.dataFixes.length).length;
console.log(
  `Seed built: ${bundle.products.length} products, ${bundle.categories.length} categories, ` +
    `${sourceStrings.size} source strings (${missing} uses without English), ${notes} products with data fixes.`,
);
