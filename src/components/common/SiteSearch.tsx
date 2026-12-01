'use client';

import { useCallback, useEffect, useState, type ComponentType } from 'react';

type OverlayProps = { onClose: () => void; initialQuery?: string };

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [Overlay, setOverlay] = useState<ComponentType<OverlayProps> | null>(null);

  const openSearch = useCallback(() => {
    setOpen(true);
    void import('./SiteSearchOverlay').then((mod) => {
      setOverlay(() => mod.default);
    });
  }, []);

  const closeSearch = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSearch]);

  return (
    <>
      <button
        type="button"
        onClick={openSearch}
        aria-label="Search the site"
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`p-2 rounded-md transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          open ? 'bg-primary/10 text-primary' : 'text-foreground hover:bg-primary/10 hover:text-primary'
        }`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
      {open && Overlay ? <Overlay onClose={closeSearch} /> : null}
    </>
  );
}
