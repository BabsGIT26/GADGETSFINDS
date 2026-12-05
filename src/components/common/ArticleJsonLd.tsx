import { PAGE_DATES, SITE_UPDATED } from '@/lib/page-dates';
import { getAmazonItem } from '@/lib/amazon/catalog';
import { ROUTE_ASIN } from '@/lib/amazon/route-photos';

const BASE = 'https://www.gadgets-finds.com';

/**
 * Article + ItemList structured data for single-product and comparison pages.
 * No ratings, review scores, or prices are included: we only describe what the
 * page is about, so nothing here can drift from the visible content.
 */
export default async function ArticleJsonLd({
  path,
  headline,
  description,
  products,
  asin,
  includeArticle = true,
}: {
  path: string;
  headline: string;
  description?: string;
  products: string[];
  /** ASIN whose Amazon photo is the article image. Falls back to the route's photo ASIN. */
  asin?: string;
  includeArticle?: boolean;
}) {
  const url = `${BASE}${path}`;
  const graph: Record<string, unknown>[] = [];
  // Article image: the live Amazon product photo (hotlinked, framed to 1200x630 like the share image),
  // or the site image when no fresh photo is available.
  let photo: string | undefined;
  const photoAsin = asin ?? ROUTE_ASIN[path];
  if (includeArticle && photoAsin) {
    const item = await getAmazonItem(photoAsin);
    photo = item?.image?.url;
  }
  const image = photo ? `${BASE}/og/frame?src=${encodeURIComponent(photo)}` : `${BASE}/og-home.png`;
  if (includeArticle) {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: headline.slice(0, 110),
      ...(description ? { description } : {}),
      url,
      mainEntityOfPage: url,
      image: [image],
      datePublished: PAGE_DATES[path] ?? SITE_UPDATED,
      dateModified: PAGE_DATES[path] ?? SITE_UPDATED,
      author: { '@type': 'Organization', name: 'Gadgets Finds Editorial Team', url: BASE },
      publisher: {
        '@type': 'Organization',
        name: 'Gadgets Finds',
        logo: { '@type': 'ImageObject', url: `${BASE}/apple-touch-icon.png` },
      },
      ...(products.length ? { about: products.map((name) => ({ '@type': 'Thing', name })) } : {}),
    });
  }
  if (products.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#products`,
      name: `Products covered: ${headline}`.slice(0, 150),
      url,
      itemListElement: products.map((name, index) => ({ '@type': 'ListItem', position: index + 1, name })),
    });
  }
  const schema = { '@context': 'https://schema.org', '@graph': graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
