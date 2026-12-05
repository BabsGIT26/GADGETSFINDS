'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import SiteSearch from '@/components/common/SiteSearch';
import latestFeed from '@/lib/search/latest-articles.json';

const STORAGE_KEY = 'gf_notif_last_opened';
const DROPDOWN_COUNT = 8;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

type LatestArticle = {
  title: string;
  href: string;
  publishedAt: string;
  image?: string;
};

const ALL_ARTICLES = (latestFeed.articles ?? []) as LatestArticle[];
const LATEST_ARTICLES = ALL_ARTICLES.slice(0, DROPDOWN_COUNT);

function getLastOpened(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const t = Date.parse(raw);
    return Number.isFinite(t) ? t : null;
  } catch {
    return null;
  }
}

function saveLastOpened(ts: number) {
  try {
    localStorage.setItem(STORAGE_KEY, new Date(ts).toISOString());
  } catch {
    // ignore
  }
}

function countNewArticles(since: number): number {
  return ALL_ARTICLES.filter((article) => {
    const published = Date.parse(article.publishedAt);
    return Number.isFinite(published) && published > since;
  }).length;
}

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

function badgeLabel(count: number): string {
  return count > 9 ? '9+' : String(count);
}

const Header = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [badgeCount, setBadgeCount] = useState(0);
  const [highlightSince, setHighlightSince] = useState<number | null>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const notifButtonRef = useRef<HTMLButtonElement>(null);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  useEffect(() => {
    const lastOpened = getLastOpened();
    const since = lastOpened ?? Date.now() - WEEK_MS;
    setBadgeCount(countNewArticles(since));
  }, []);

  const toggleNotif = () => {
    setIsNotifOpen((prev) => {
      const next = !prev;
      if (next) {
        const lastOpened = getLastOpened();
        setHighlightSince(lastOpened ?? Date.now() - WEEK_MS);
        saveLastOpened(Date.now());
        setBadgeCount(0);
      }
      return next;
    });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (notifRef.current?.contains(target) || notifButtonRef.current?.contains(target)) return;
      setIsNotifOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsNotifOpen(false);
    };
    if (isNotifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isNotifOpen]);

  useEffect(() => {
    setIsNotifOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { label: 'Home', href: '/', icon: 'HomeIcon' },
    { label: 'Vacuums', href: '/best-budget-robot-vacuums-under-300', icon: 'SparklesIcon' },
    { label: 'Mini Gadgets', href: '/mini-gadgets', icon: 'CubeIcon' },
    { label: 'Tablets', href: '/best-cheap-tablets-under-150', icon: 'DevicePhoneMobileIcon' },
    { label: 'PS5 gear', href: '/best-ps5-accessories-2026', icon: 'PuzzlePieceIcon' },
    { label: 'Chargers', href: '/best-portable-chargers-for-travel', icon: 'BoltIcon' },
    { label: 'Laptops', href: '/best-macbooks-2026', icon: 'ComputerDesktopIcon' },
    { label: 'Consoles', href: '/best-gaming-consoles-2026', icon: 'PuzzlePieceIcon' },
    { label: 'Phones', href: '/best-phones-2026', icon: 'DevicePhoneMobileIcon' },
  ];

  // Items shown directly in header on desktop (Black Friday removed to avoid overflow)
  const primaryNavItems = [
    { label: 'Home', href: '/', icon: 'HomeIcon' },
    { label: 'Vacuums', href: '/best-budget-robot-vacuums-under-300', icon: 'SparklesIcon' },
    { label: 'Mini Gadgets', href: '/mini-gadgets', icon: 'CubeIcon' },
    { label: 'Tablets', href: '/best-cheap-tablets-under-150', icon: 'DevicePhoneMobileIcon' },
    { label: 'Chargers', href: '/best-portable-chargers-for-travel', icon: 'BoltIcon' },
    { label: 'PS5 gear', href: '/best-ps5-accessories-2026', icon: 'PuzzlePieceIcon' },
  ];

  // Items kept in the dropdown menu
  const dropdownNavItems = [
    { label: 'Home', href: '/', icon: 'HomeIcon' },
    { label: 'Vacuums', href: '/best-budget-robot-vacuums-under-300', icon: 'SparklesIcon' },
    { label: 'Mini Gadgets', href: '/mini-gadgets', icon: 'CubeIcon' },
    { label: 'Tablets', href: '/best-cheap-tablets-under-150', icon: 'DevicePhoneMobileIcon' },
    { label: 'PS5 gear', href: '/best-ps5-accessories-2026', icon: 'PuzzlePieceIcon' },
    { label: 'Chargers', href: '/best-portable-chargers-for-travel', icon: 'BoltIcon' },
    { label: 'Laptops', href: '/best-macbooks-2026', icon: 'ComputerDesktopIcon' },
    { label: 'Consoles', href: '/best-gaming-consoles-2026', icon: 'PuzzlePieceIcon' },
    { label: 'Phones', href: '/best-phones-2026', icon: 'DevicePhoneMobileIcon' },
  ];

  const isActive = (href: string) => pathname === href;

  const notifAriaLabel =
    badgeCount > 0 ? `Latest articles, ${badgeLabel(badgeCount)} new` : 'Latest articles';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card shadow-md">
      <div className="container mx-auto px-3 md:px-4">
        <div className="flex items-center h-14 md:h-16 gap-2">
          {/* Logo + Brand */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2 md:space-x-3 group flex-shrink-0">
              <div className="relative">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-black flex items-center justify-center transform transition-transform group-hover:scale-105 overflow-hidden">
                  <AppImage
                    src="/assets/images/c25f7797a5e24e21877a902e49174fd6-1768753589028.png"
                    alt="GadgetsFinds Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                    priority={true}
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base md:text-xl text-foreground tracking-tight whitespace-nowrap">
                  Gadgets Finds
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop primary nav links */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1 px-2">
            {primaryNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-1.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive(item.href)
                    ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item.icon} size={16} variant="outline" />
                <span>{item.label}</span>
              </Link>
            ))}
            {/* X/Twitter social link */}
            <a
              href="https://x.com/Gadgets_finds"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Gadgets Finds on X (Twitter)"
              className="flex items-center px-2.5 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </nav>

          {/* Right side: search, theme, latest articles, menu */}
          <div className="flex items-center flex-shrink-0 ml-auto lg:ml-0">
            <SiteSearch />
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 text-foreground hover:bg-muted rounded-md transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button
              ref={notifButtonRef}
              type="button"
              onClick={toggleNotif}
              aria-label={notifAriaLabel}
              aria-expanded={isNotifOpen}
              aria-haspopup="dialog"
              aria-controls="latest-articles-panel"
              className={`p-2 rounded-md transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center relative ${
                isNotifOpen ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-muted'
              }`}
            >
              <span className="relative">
                <Icon name="BellIcon" size={20} variant="outline" />
                {badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[1.1rem] h-4 px-0.5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {badgeLabel(badgeCount)}
                  </span>
                )}
              </span>
            </button>

            <button
              className="p-2 text-foreground hover:bg-muted rounded-md transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <Icon
                name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
                size={24}
                variant="outline"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav strip — below header row, horizontal scrollable, mobile only */}
      <div className="lg:hidden border-t border-border/50 bg-card overflow-x-auto scrollbar-hide">
        <nav className="flex items-center gap-1 px-2 py-1.5 w-max">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                isActive(item.href)
                  ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item.icon} size={14} variant="outline" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      {isNotifOpen && (
        <div
          id="latest-articles-panel"
          ref={notifRef}
          role="dialog"
          aria-label="Latest articles"
          className="absolute top-full mt-1 z-50 w-[min(24rem,calc(100vw-1.5rem))] bg-card border border-border rounded-xl shadow-2xl overflow-hidden left-1/2 -translate-x-1/2 lg:left-auto lg:right-4 lg:translate-x-0"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h3 className="font-bold text-base text-foreground">Latest articles</h3>
            <Link
              href="/notifications"
              onClick={() => setIsNotifOpen(false)}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="max-h-[min(420px,70vh)] overflow-y-auto">
            {LATEST_ARTICLES.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center px-4">
                <Icon name="BellSlashIcon" size={36} variant="outline" className="text-muted-foreground mb-3" />
                <p className="text-sm font-medium text-muted-foreground">No articles yet</p>
              </div>
            ) : (
              LATEST_ARTICLES.map((article) => {
                const published = Date.parse(article.publishedAt);
                const isNew = highlightSince !== null && Number.isFinite(published) && published > highlightSince;
                return (
                  <Link
                    key={article.href}
                    href={article.href}
                    onClick={() => setIsNotifOpen(false)}
                    className={`flex items-start space-x-3 px-4 py-3 hover:bg-muted transition-colors border-b border-border/50 last:border-0 ${
                      isNew ? 'bg-blue-50/30 dark:bg-blue-500/10' : ''
                    }`}
                  >
                    {article.image ? (
                      <img
                        src={article.image}
                        alt=""
                        width={40}
                        height={40}
                        className="w-10 h-10 rounded-md object-cover bg-muted flex-shrink-0"
                      />
                    ) : (
                      <span className="w-10 h-10 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                        <Icon name="DocumentTextIcon" size={16} variant="outline" className="text-muted-foreground" />
                      </span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                        {article.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1">{timeAgo(article.publishedAt)}</p>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Navigation dropdown menu — shown on all screen sizes */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-card border-t border-border shadow-lg">
          <nav className="px-3 py-4 space-y-1">
            {/* On mobile: show all nav items */}
            <div className="lg:hidden">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item.icon} size={18} variant="outline" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
            {/* On desktop: show dropdown items */}
            <div className="hidden lg:block">
              {dropdownNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item.icon} size={18} variant="outline" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
