'use client';

import Link from 'next/link';
import Header from '@/components/common/Header';
import Icon from '@/components/ui/AppIcon';
import latestFeed from '@/lib/search/latest-articles.json';

type LatestArticle = {
  title: string;
  href: string;
  publishedAt: string;
  image?: string;
};

const ARTICLES = (latestFeed.articles ?? []) as LatestArticle[];

function timeAgo(dateStr: string): string {
  const then = new Date(dateStr).getTime();
  if (!Number.isFinite(then)) return '';
  const diff = Math.max(0, Math.floor((Date.now() - then) / 1000));
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 86400 * 2) return 'yesterday';
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="BellIcon" size={28} variant="outline" className="text-foreground" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Latest articles</h1>
              <p className="text-sm text-muted-foreground">New guides and product articles, newest first</p>
            </div>
          </div>

          <div className="space-y-3">
            {ARTICLES.length === 0 ? (
              <div className="text-center py-16">
                <Icon name="BellSlashIcon" size={48} variant="outline" className="text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground font-medium">No articles yet</p>
              </div>
            ) : (
              ARTICLES.map((article) => (
                <Link
                  key={article.href}
                  href={article.href}
                  className="block rounded-xl border border-border bg-card transition-all hover:shadow-md"
                >
                  <div className="flex items-start space-x-4 p-4">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt=""
                        width={56}
                        height={56}
                        className="w-14 h-14 rounded-md object-cover bg-muted flex-shrink-0"
                      />
                    ) : (
                      <span className="w-14 h-14 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                        <Icon name="DocumentTextIcon" size={20} variant="outline" className="text-muted-foreground" />
                      </span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold leading-snug text-foreground">{article.title}</p>
                      <p className="text-xs text-muted-foreground mt-2">{timeAgo(article.publishedAt)}</p>
                    </div>
                    <Icon name="ChevronRightIcon" size={16} variant="outline" className="text-muted-foreground flex-shrink-0 mt-1" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
