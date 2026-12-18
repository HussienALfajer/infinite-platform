/** Zod schemas shared by every app. Seed files in data/seed are validated with these. */
import { z } from 'zod';

/** A decimal amount as a string, e.g. "315" or "12.50". Money is never a float. */
export const decimalString = z.string().regex(/^-?\d+(\.\d+)?$/, 'Expected a decimal string');

/** Translatable text: Arabic is required, other languages optional. */
export const translatable = z.object({ ar: z.string().min(1) }).catchall(z.string());
export type Translatable = z.infer<typeof translatable>;

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Expected a kebab-case slug');

export const priceMode = z.enum(['visible', 'ask_price', 'starting_from', 'offer']);
export const availability = z.enum(['available', 'out_of_stock', 'coming_soon', 'discontinued']);

export const currencySeed = z.object({
  code: z.string().length(3),
  name: translatable,
  symbol: z.string().min(1),
  decimals: z.number().int().min(0).max(4),
  roundingStep: decimalString,
  roundingMode: z.enum(['nearest', 'up', 'down']),
  symbolPosition: z.enum(['before', 'after']),
  isBase: z.boolean(),
  active: z.boolean(),
  /** Units of this currency per one unit of the base currency. */
  rate: decimalString,
  /** True while the value is a placeholder that the owner must confirm. */
  needsConfirmation: z.boolean().default(false),
});

export const categorySeed = z.object({
  slug,
  parent: slug.nullable(),
  name: translatable,
  sortOrder: z.number().int(),
  synonyms: z.array(z.string()).default([]),
});

export const branchSeed = z.object({
  code: slug,
  name: translatable,
  city: translatable,
  governorate: slug,
  address: translatable,
});

export const governorateSeed = z.object({
  code: slug,
  name: translatable,
  deliveryDays: z.number().int().positive(),
  peakSunHours: z.number().positive(),
});

export const specSeed = z.object({ key: translatable, value: translatable });

export const productSeed = z.object({
  slug,
  sku: z.string().min(1),
  category: slug,
  brand: z.string().nullable(),
  name: translatable,
  description: translatable,
  highlights: z.array(z.object({ title: translatable, description: translatable })),
  specs: z.array(specSeed),
  energy: z
    .object({
      inverterW: z.number().positive().optional(),
      batteryWh: z.number().positive().optional(),
      batteryVoltage: z.number().positive().optional(),
      panelW: z.number().positive().optional(),
    })
    .default({}),
  priceMode,
  availability,
  basePrice: decimalString.nullable(),
  compareAtPrice: decimalString.nullable(),
  /** Never shown publicly (e.g. the old price of an ask-price product). */
  internalPrice: decimalString.nullable(),
  warrantyMonths: z.number().int().positive().nullable(),
  warrantyTerms: translatable.nullable(),
  faq: z.array(z.object({ question: translatable, answer: translatable })),
  images: z.array(z.string()),
  video: z.string().nullable(),
  /** Old site URL kept for SEO (301 or same path). */
  legacyPath: z.string(),
  /** Data issues still waiting for the owner (docs/18 §5). */
  reviewNotes: z.array(z.string()).default([]),
  /** Corrections applied to the source data, kept for traceability (docs/18 §6). */
  dataFixes: z.array(z.string()).default([]),
  translationStatus: z.enum(['source', 'machine', 'reviewed']).default('machine'),
});
export type ProductSeed = z.infer<typeof productSeed>;

export const seedBundle = z.object({
  currencies: z.array(currencySeed),
  categories: z.array(categorySeed),
  branches: z.array(branchSeed),
  governorates: z.array(governorateSeed),
  products: z.array(productSeed),
});
export type SeedBundle = z.infer<typeof seedBundle>;
