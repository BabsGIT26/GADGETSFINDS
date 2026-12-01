import { splitHighlights } from '@/lib/search/query';

export function HighlightedTitle({ title, query, className = '' }: { title: string; query: string; className?: string }) {
  const parts = splitHighlights(title, query);
  return (
    <span className={className}>
      {parts.map((part, index) =>
        part.match ? (
          <mark key={index} className="rounded-sm bg-primary/15 font-semibold text-primary">
            {part.text}
          </mark>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </span>
  );
}

export function SearchGroupLabel({ kind }: { kind: 'product' | 'article' }) {
  const isProduct = kind === 'product';
  return (
    <span
      className={
        isProduct
          ? 'inline-flex items-center rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-primary-foreground'
          : 'inline-flex items-center rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-accent-foreground'
      }
    >
      {isProduct ? 'Products' : 'Articles'}
    </span>
  );
}
