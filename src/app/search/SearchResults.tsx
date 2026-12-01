'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { groupHits, searchSite } from '@/lib/search/query';
import { HighlightedTitle, SearchGroupLabel } from '@/components/common/SearchHighlight';

export default function SearchResults({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const hits = useMemo(() => searchSite(query, 50), [query]);
  const groups = useMemo(() => groupHits(hits), [hits]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-bold text-foreground">Search</h1>
      <form
        className="mt-4"
        action="/search"
        onSubmit={(event) => {
          event.preventDefault();
          const next = query.trim();
          router.replace(next ? `/search?q=${encodeURIComponent(next)}` : '/search');
        }}
      >
        <label htmlFor="site-search-q" className="sr-only">
          Search query
        </label>
        <input
          id="site-search-q"
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products, guides, and articles"
          autoComplete="off"
          className="w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary"
        />
      </form>
      {!query.trim() ? (
        <p className="mt-6 text-muted-foreground">Enter a product, brand, or topic to search this site.</p>
      ) : hits.length === 0 ? (
        <p className="mt-6 text-muted-foreground">No results for “{query.trim()}”.</p>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.products.length > 0 && (
            <section aria-labelledby="search-products">
              <h2 id="search-products" className="text-sm font-bold uppercase tracking-widest">
                <SearchGroupLabel kind="product" />
              </h2>
              <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
                {groups.products.map((hit) => (
                  <li key={`p-${hit.href}-${hit.title}`}>
                    <Link href={hit.href} className="block border-l-2 border-l-transparent px-4 py-3 hover:border-l-primary hover:bg-primary/10">
                      <HighlightedTitle title={hit.title} query={query} className="font-medium text-foreground" />
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{hit.href}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {groups.articles.length > 0 && (
            <section aria-labelledby="search-articles">
              <h2 id="search-articles" className="text-sm font-bold uppercase tracking-widest">
                <SearchGroupLabel kind="article" />
              </h2>
              <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
                {groups.articles.map((hit) => (
                  <li key={`a-${hit.href}-${hit.title}`}>
                    <Link href={hit.href} className="block border-l-2 border-l-transparent px-4 py-3 hover:border-l-primary hover:bg-primary/10">
                      <HighlightedTitle title={hit.title} query={query} className="font-medium text-foreground" />
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{hit.href}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
