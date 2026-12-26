'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CardImage } from '@/components/common/Media';
import Icon from '@/components/ui/AppIcon';
import latestFeed from '@/lib/search/latest-articles.json';

type FeedArticle = {
  title: string;
  href: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
  excerpt?: string;
  category?: string;
};

const ALL_ARTICLES = (latestFeed.articles ?? []) as FeedArticle[];
const PAGE_SIZE = 36;

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function dateValue(article: FeedArticle): number {
  const published = Date.parse(article.publishedAt);
  const updated = article.updatedAt ? Date.parse(article.updatedAt) : Number.NaN;
  return Math.max(Number.isFinite(published) ? published : 0, Number.isFinite(updated) ? updated : 0);
}

function formatDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return '';
  return `${MONTHS[Number(match[2]) - 1]} ${Number(match[3])}, ${match[1]}`;
}

// Real product photos for homepage cards whose feed image is still one of our
// hand-drawn SVG illustrations. Amazon photos are hotlinked unaltered from
// m.media-amazon.com (same _SL500_ URLs the article pages use). The Vision Pro 2
// has not been announced and has no Amazon listing, so its card uses Apple's
// official newsroom photo of the current Apple Vision Pro (M5).
const HOMEPAGE_CARD_PHOTOS: Record<string, string> = {
  '/apple-vision-pro-2-article':
    'https://www.apple.com/newsroom/images/2025/10/apple-vision-pro-upgraded-with-the-m5-chip-and-dual-knit-band/article/Apple-Vision-Pro-Dual-Knit-Band-251015_big.jpg.large_2x.jpg',
  // Lenovo IdeaPad Slim 3i 15.6 inch, the first pick in the guide
  '/best-laptops-under-500': 'https://m.media-amazon.com/images/I/31ldYAUEB9L._SL500_.jpg',
  // Google Pixel 11 Pro Fold, the first phone in the guide
  '/best-foldable-phones-2026': 'https://m.media-amazon.com/images/I/31bJfwXlzpL._SL500_.jpg',
  // Logitech G305 LIGHTSPEED, the first pick in the guide
  '/best-budget-gaming-mouse-and-keyboard': 'https://m.media-amazon.com/images/I/31zy93Vq31L._SL500_.jpg',
  // Fire TV Stick 4K Plus, the first pick in the gift guide
  '/tech-gift-guide': 'https://m.media-amazon.com/images/I/31yfUxKSAeL._SL500_.jpg',
  // JBL Tune 530BT, the first pick in the guide
  '/best-wireless-headphones-under-100': 'https://m.media-amazon.com/images/I/41Q12y1rNXL._SL500_.jpg',
  // Kindle Paperwhite (2026), the first pick in the guide
  '/best-e-readers-2026': 'https://m.media-amazon.com/images/I/61mUPskG7WL._SL500_.jpg',
  // Roku Streaming Stick Plus, the first pick in the guide
  '/best-streaming-devices-2026': 'https://m.media-amazon.com/images/I/71HqQO3bKyL._SL500_.jpg',
};

// Dec 2026: lead with the best, longest buying guides (ordered by body word count,
// guides ahead of comparisons, deals, single-product reviews and news).
const FEATURED_ORDER = [
  '/best-mini-pcs-2026',
  '/best-portable-projectors-2026',
  '/best-4k-laser-projectors-2026',
  '/best-e-readers-2026',
  '/best-streaming-devices-2026',
  '/best-cheap-tablets-under-150',
  '/best-ps5-accessories-2026',
  '/best-graphics-cards-2026',
  '/best-mesh-wifi-systems-2026',
  '/best-laptops-under-500',
  '/best-mid-range-robot-vacuums-2026',
  '/best-macbooks-2026',
  '/best-budget-gaming-mouse-and-keyboard',
  '/best-portable-chargers-for-travel',
  '/best-podcast-microphones-2026',
  '/best-laptops-developers-2026',
  '/best-mini-gadgets-under-30',
  '/best-wireless-headphones-under-100',
  '/best-smartwatches-under-350',
  '/best-budget-robot-vacuums-under-300',
  '/best-gaming-consoles-2026',
  '/best-phones-2026',
  '/best-foldable-phones-2026',
  '/best-noise-cancelling-headphones-2026',
];

// Held articles: never moved up. They keep their slot at the end of the homepage grid.
const HELD_ARTICLES = new Set([
  '/sensibo-sky',
  '/flashforge-creator-5',
  '/hisense-75-u6-pro',
  '/surface-laptop-13',
  '/msi-aegis-r2',
  '/samsung-odyssey-g93sc',
  '/samsung-galaxy-s26-ultra',
  '/macbook-pro-16-proled-m5-max',
]);

function byHref(a: FeedArticle, b: FeedArticle): number {
  return a.href.localeCompare(b.href);
}

// The homepage grid shows PAGE_SIZE cards. The cards shown before this change were
// the first PAGE_SIZE routes in alphabetical order (every card showed the same
// date, so the newest-first sort fell back to the href). Keep that same set of
// cards, so no article that was off the homepage (including held ones) is pulled
// onto it, and only reorder inside it:
//   1. featured buying guides, in FEATURED_ORDER
//   2. the other non-held cards, alphabetical
//   3. held cards, alphabetical, at the end of the grid
// Dec 26 2026: new high-ticket guides are pinned to the front of the grid, and the
// unbranded i9 laptop page (now noindex) is left off the homepage. The alphabetical
// window skips both, so the cards that were already on the homepage stay on it.
const PINNED_NEW = new Set(['/best-mini-pcs-2026', '/best-portable-projectors-2026', '/best-4k-laser-projectors-2026']);
const OFF_GRID = new Set(['/i9-10980hk-laptop']);
const PINNED_ARTICLES = ALL_ARTICLES.filter((a) => PINNED_NEW.has(a.href)).sort(
  (a, b) => FEATURED_ORDER.indexOf(a.href) - FEATURED_ORDER.indexOf(b.href),
);
const ALPHABETICAL = [...ALL_ARTICLES].filter((a) => !PINNED_NEW.has(a.href)).sort(byHref);
const ON_HOMEPAGE = ALPHABETICAL.slice(0, PAGE_SIZE).filter((a) => !OFF_GRID.has(a.href));
const OFF_HOMEPAGE = ALPHABETICAL.slice(PAGE_SIZE);
const featuredRank = (a: FeedArticle) => {
  const i = FEATURED_ORDER.indexOf(a.href);
  return i === -1 ? FEATURED_ORDER.length : i;
};
const HOMEPAGE_ORDERED = [
  ...PINNED_ARTICLES,
  ...ON_HOMEPAGE.filter((a) => !HELD_ARTICLES.has(a.href)).sort(
    (a, b) => featuredRank(a) - featuredRank(b) || byHref(a, b),
  ),
  ...ON_HOMEPAGE.filter((a) => HELD_ARTICLES.has(a.href)),
];

const NEWEST_ARTICLES = [...HOMEPAGE_ORDERED, ...OFF_HOMEPAGE];

const PersonalizedContentStream = ({ photos = {} }: { photos?: Record<string, string> }) => {
  const [activeFilter, setActiveFilter] = useState('See All');
  const filters = ['See All', 'Latest', 'Trending', 'Reviews', 'Guides'];

  const filteredItems = (() => {
    switch (activeFilter) {
      case 'Trending':
        return NEWEST_ARTICLES.filter(
          (item) => item.category === 'News' || item.category === 'Comparison' || item.category === 'Deals',
        );
      case 'Reviews':
        return NEWEST_ARTICLES.filter((item) => item.category === 'Review');
      case 'Guides':
        return NEWEST_ARTICLES.filter(
          (item) => item.category === 'Guide' || item.category === 'Buying Guide',
        );
      case 'Latest':
      case 'See All':
      default:
        return NEWEST_ARTICLES;
    }
  })().slice(0, HOMEPAGE_ORDERED.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-2xl font-bold text-foreground leading-tight">Latest articles</h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold ${
                activeFilter === filter
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => {
          const image =
            HOMEPAGE_CARD_PHOTOS[item.href] || photos[item.href] || item.image || '/assets/illustrations/gadget.svg';
          const shownDate = item.updatedAt && dateValue(item) === Date.parse(item.updatedAt)
            ? item.updatedAt
            : item.publishedAt;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow min-w-0"
            >
              <CardImage src={image} alt={item.title} priority={index < 3} />
              <div className="p-5 min-w-0">
                {item.category ? (
                  <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded mb-2">
                    {item.category}
                  </span>
                ) : null}
                <h3 className="text-lg font-bold text-foreground mb-2 leading-snug break-words">{item.title}</h3>
                {item.excerpt ? (
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed break-words">{item.excerpt}</p>
                ) : null}
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Icon name="Clock" size={14} />
                  <span>{formatDate(shownDate)}</span>
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalizedContentStream;
