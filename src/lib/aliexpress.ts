import LINKS from "@/data/aliexpress-links.json";

/**
 * Every AliExpress product link on the site lives in src/data/aliexpress-links.json,
 * keyed by the product's catalog ID (the same ID the page uses for its product photo).
 * Until the AliExpress API is connected, article photos are product images from the internet, not the site illustrations.
 * Pages and components call ali(key) and never write an AliExpress URL by hand.
 *
 * When the AliExpress affiliate account and API (App Key, App Secret, tracking ID) are ready,
 * turn the links into tracked affiliate links in ONE place: toAffiliateUrl() below.
 */

export type AliExpressMatch = "official" | "authorized" | "unverified" | "none";

export type AliExpressEntry = {
  name: string;
  /** Clean item URL, https://www.aliexpress.com/item/<id>.html. Null when there is no genuine listing. */
  url: string | null;
  /** Seller store name as shown on AliExpress. */
  store?: string;
  match: AliExpressMatch;
  note?: string;
};

const TABLE = (LINKS as unknown as { links: Record<string, AliExpressEntry> }).links;

/** The one disclosure sentence used everywhere on the site. */
export const ALIEXPRESS_DISCLOSURE =
  "As an AliExpress affiliate, we may earn a commission from qualifying purchases made through links on this site, at no extra cost to you.";

/** Button label used for every AliExpress product link. */
export const ALIEXPRESS_BUTTON = "Check price on AliExpress";

/**
 * Single place to turn a plain item URL into a tracked affiliate link.
 * Today it returns the URL unchanged. Later: swap in the tracking ID or the API's promotion link.
 */
export function toAffiliateUrl(url: string): string {
  return url;
}

/** AliExpress link for a product key, or undefined when the product has no genuine AliExpress listing. */
export function ali(key: string): string | undefined {
  const entry = TABLE[key];
  return entry?.url ? toAffiliateUrl(entry.url) : undefined;
}

export function isAliExpressUrl(href?: string | null): boolean {
  return !!href && (/^https:\/\/(?:[a-z0-9-]+\.)*aliexpress\.(?:com|us)\//i.test(href) || href.includes("s.click.aliexpress.com"));
}

/** All product keys that currently have a link, for the audit script. */
export const ALIEXPRESS_KEYS = Object.keys(TABLE).filter((key) => TABLE[key]?.url);
