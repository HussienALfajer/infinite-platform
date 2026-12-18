/** Minimal typed fetch for the main API until packages/api-client is generated from OpenAPI. */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export interface Translatable {
  ar: string;
  [locale: string]: string;
}

export interface CategorySummary {
  slug: string;
  name: Translatable;
  productCount: number;
  children: { slug: string; name: Translatable; productCount: number }[];
}

export async function getCategories(): Promise<CategorySummary[] | null> {
  try {
    const res = await fetch(`${API_URL}/v1/catalog/categories`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    return (await res.json()) as CategorySummary[];
  } catch {
    // The page still renders when the API is down; it shows a notice instead of categories.
    return null;
  }
}
