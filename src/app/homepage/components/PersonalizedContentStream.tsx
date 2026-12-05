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

function byNewest(a: FeedArticle, b: FeedArticle): number {
  const diff = dateValue(b) - dateValue(a);
  return diff !== 0 ? diff : a.href.localeCompare(b.href);
}

const NEWEST_ARTICLES = [...ALL_ARTICLES].sort(byNewest);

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
  })().slice(0, PAGE_SIZE);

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
          const image = photos[item.href] || item.image || '/assets/illustrations/gadget.svg';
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
