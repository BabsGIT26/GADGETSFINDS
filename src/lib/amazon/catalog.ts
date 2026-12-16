import STATIC_IMAGES from "./static-images.json";

/**
 * Saved product photo URLs, keyed by catalog ID (hotlinked, unaltered). They are the only thing
 * this module serves: there is no live product API call and no price on the site.
 * Photos are left exactly as they were until they are replaced.
 */
const savedImages = STATIC_IMAGES as Record<string, { url: string; width: number; height: number }>;

export type AmazonItem = {
  asin: string;
  title: string | null;
  image: { url: string; width: number; height: number } | null;
  price: string | null;
  listPrice: string | null;
  savingsAmount: string | null;
  savingsPercent: number | null;
  availability: string | null;
  fetchedAt: string;
};

const ASIN_IN_URL = /\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?#]|$)/;

/** Catalog ID from a legacy product URL, or null. */
export function asinFromUrl(url?: string | null): string | null {
  if (!url) return null;
  return url.match(ASIN_IN_URL)?.[1] ?? null;
}

/** Saved photo for a catalog ID, or null. Never carries a price. */
export async function getAmazonItem(asin?: string | null): Promise<AmazonItem | null> {
  if (!asin) return null;
  const image = savedImages[asin];
  if (!image) return null;
  return { asin, title: null, image, price: null, listPrice: null, savingsAmount: null, savingsPercent: null, availability: null, fetchedAt: "" };
}
