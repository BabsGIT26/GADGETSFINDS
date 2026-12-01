'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { groupHits, searchSite, type SearchHit } from '@/lib/search/query';
import { HighlightedTitle, SearchGroupLabel } from '@/components/common/SearchHighlight';

export default function SiteSearchOverlay({ onClose, initialQuery = '' }: { onClose: () => void; initialQuery?: string }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [active, setActive] = useState(0);

  const hits = useMemo(() => searchSite(query, 16), [query]);
  const groups = useMemo(() => groupHits(hits), [hits]);
  const flat: SearchHit[] = useMemo(() => [...groups.products, ...groups.articles], [groups]);
  const bestIndex = hits[0] ? Math.max(0, flat.findIndex((hit) => hit.href === hits[0].href && hit.title === hits[0].title)) : 0;

  useEffect(() => {
    setActive(bestIndex);
  }, [query, bestIndex]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.cancelAnimationFrame(id);
      document.body.style.overflow = prev;
    };
  }, []);

  function go(href?: string) {
    const dest = href ?? flat[active]?.href ?? hits[0]?.href;
    if (!dest) {
      const q = query.trim();
      if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
      onClose();
      return;
    }
    onClose();
    router.push(dest);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, Math.max(flat.length - 1, 0)));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      go();
    }
  }

  const activeId = flat[active] ? `${listId}-${active}` : undefined;

  return (
    <div className="fixed inset-0 z-[80]" role="presentation">
      <button type="button" className="absolute inset-0 bg-black/50" aria-label="Close search" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${listId}-title`}
        className="relative mx-auto mt-[min(15vh,6rem)] w-[min(40rem,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onKeyDown={onKeyDown}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-primary" aria-hidden="true" />
        <h2 id={`${listId}-title`} className="sr-only">
          Search Gadgets Finds
        </h2>
        <form
          action="/search"
          onSubmit={(event) => {
            event.preventDefault();
            go();
          }}
          className="flex items-center gap-2 border-b border-border bg-primary/5 px-3 py-2"
        >
          <svg className="h-5 w-5 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, guides, and articles"
            autoComplete="off"
            aria-autocomplete="list"
            aria-controls={listId}
            aria-activedescendant={activeId}
            className="w-full rounded-md bg-transparent py-2 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
          />
          <button type="button" onClick={onClose} className="rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted">
            Esc
          </button>
        </form>
        <div id={listId} role="listbox" aria-label="Search suggestions" className="max-h-[min(24rem,55vh)] overflow-y-auto p-2">
          {!query.trim() ? (
            <p className="px-3 py-6 text-sm text-muted-foreground">Type a product, brand, or topic. Enter opens the best match.</p>
          ) : flat.length === 0 ? (
            <div className="px-3 py-6 text-sm text-muted-foreground">
              <p>No instant matches for “{query.trim()}”.</p>
              <a href={`/search?q=${encodeURIComponent(query.trim())}`} className="mt-2 inline-block font-medium text-primary hover:underline" onClick={onClose}>
                Open the search page
              </a>
            </div>
          ) : (
            <>
              {groups.products.length > 0 && (
                <SuggestionGroup
                  kind="product"
                  query={query}
                  hits={groups.products}
                  offset={0}
                  active={active}
                  listId={listId}
                  onPick={go}
                  onHover={setActive}
                />
              )}
              {groups.articles.length > 0 && (
                <SuggestionGroup
                  kind="article"
                  query={query}
                  hits={groups.articles}
                  offset={groups.products.length}
                  active={active}
                  listId={listId}
                  onPick={go}
                  onHover={setActive}
                />
              )}
              <a
                href={`/search?q=${encodeURIComponent(query.trim())}`}
                className="mt-1 block rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-primary/10 hover:underline"
                onClick={onClose}
              >
                See all results
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SuggestionGroup({
  kind,
  query,
  hits,
  offset,
  active,
  listId,
  onPick,
  onHover,
}: {
  kind: 'product' | 'article';
  query: string;
  hits: SearchHit[];
  offset: number;
  active: number;
  listId: string;
  onPick: (href: string) => void;
  onHover: (index: number) => void;
}) {
  return (
    <div className="mb-2">
      <p className="px-2 py-1">
        <SearchGroupLabel kind={kind} />
      </p>
      <ul>
        {hits.map((hit, index) => {
          const i = offset + index;
          const current = i === active;
          return (
            <li key={`${hit.type}-${hit.href}-${hit.title}`} id={`${listId}-${i}`} role="option" aria-selected={current}>
              <button
                type="button"
                onMouseEnter={() => onHover(i)}
                onClick={() => onPick(hit.href)}
                className={`flex w-full items-start gap-2 rounded-lg border-l-2 px-3 py-2 text-left text-sm ${
                  current
                    ? 'border-l-primary bg-primary/10'
                    : 'border-l-transparent hover:border-l-primary/50 hover:bg-primary/5'
                }`}
              >
                <HighlightedTitle title={hit.title} query={query} className="min-w-0 flex-1 font-medium text-foreground" />
                <span className="max-w-[45%] truncate text-xs text-muted-foreground">{hit.href}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
