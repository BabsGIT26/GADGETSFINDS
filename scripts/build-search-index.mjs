/**
 * Build a static client-side search index from the same source data as the
 * site. New articles and product lists are picked up automatically on prebuild.
 * Also writes latest-articles.json for the header bell.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const APP = path.join(ROOT, 'src/app');
const OUT = path.join(ROOT, 'src/lib/search/search-index.json');

const SKIP_SEGMENTS = new Set([
  'api',
  'og',
  'assets',
  'homepage',
  'article-detail-page',
  'notifications',
  'member-trial',
  'newsletter-signup',
  'unified-search',
  'search',
  'product-comparison-engine',
  'black-friday-50-off',
]);

const SKIP_PREFIXES = ['og-', 'apple-touch-icon'];

const LEGAL = new Set([
  '/about-us',
  '/contact-us',
  '/privacy-policy',
  '/terms-of-service',
  '/cookies',
  '/how-we-research',
  '/affiliate-disclosure',
]);

const STR = String.raw`"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'`;

function unquote(raw) {
  if (!raw) return '';
  const q = raw[0];
  let s = raw.slice(1, -1);
  s = s.replace(/\\["'\\]/g, (m) => m[1]).replace(/\\n/g, '\n');
  if (q === '"' || q === "'") return s;
  return raw;
}

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) acc.push(full);
  }
  return acc;
}

function routeFromPage(file) {
  const rel = path.relative(APP, path.dirname(file)).replaceAll(path.sep, '/');
  if (!rel || rel === '.') return '/';
  const segs = rel.split('/');
  if (segs.some((s) => SKIP_SEGMENTS.has(s) || s.startsWith('[') || s.startsWith('('))) return null;
  if (SKIP_PREFIXES.some((p) => segs[0].startsWith(p))) return null;
  return `/${rel}`;
}

function first(re, src) {
  const m = re.exec(src);
  return m ? unquote(m[1]) : '';
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function unique(arr) {
  return [...new Set(arr.filter(Boolean))];
}

function classifyPage(route, title) {
  if (!route || route === '/') return 'article';
  if (LEGAL.has(route)) return 'article';
  const segs = route.split('/').filter(Boolean);
  if (route.startsWith('/black-friday-') && segs.length >= 2) return 'product';
  if (
    /\/(best-|black-friday-|tech-trends|tech-gift-guide|amazon-outlet|roborock-vs-|macbook-neo-vs-|samsung-990-pro-vs-|iphone-17-vs-|mini-gadgets$)/.test(
      route,
    ) ||
    route.includes('/tech-trends-2026')
  ) {
    return 'article';
  }
  const slug = segs[segs.length - 1];
  if (/-article$/.test(slug) && segs.length === 1) {
    if (
      /macbook|iphone|ipad|samsung|sony|nvidia|playstation|xbox|roborock|tesla|logitech|hisense|starlink|whoop/.test(
        slug,
      )
    ) {
      return 'product';
    }
    return 'article';
  }
  if (segs.length === 1) return 'product';
  return 'article';
}

function extractConstString(src, name) {
  const re = new RegExp(`const ${name}\\s*=\\s*(${STR})`);
  return first(re, src);
}

const pageFiles = walk(APP).filter((f) => path.basename(f) === 'page.tsx' || path.basename(f) === 'page.ts');

const pages = [];
const products = [];

function addProduct(prod) {
  products.push(prod);
}

for (const file of pageFiles) {
  const route = routeFromPage(file);
  if (!route) continue;
  const src = fs.readFileSync(file, 'utf8');
  if (/permanentRedirect\(/.test(src) && src.length < 800) continue;
  const pathConst = extractConstString(src, 'PATH');
  const href = pathConst || route;
  const seo = extractConstString(src, 'SEO_TITLE');
  const h1 = extractConstString(src, 'TITLE');
  const metaTitle =
    first(new RegExp(`title:\\s*(${STR})`), src);
  const title = seo || h1 || metaTitle || href.slice(1).replace(/-/g, ' ');
  const desc = extractConstString(src, 'DESCRIPTION');
  const keywords = unique([title, h1, seo, desc, href.replace(/\//g, ' ').replace(/-/g, ' ')]);

  pages.push({ file, href, title: h1 || title, type: classifyPage(href, title), keywords });

  // Roundup products: id + name
  const idName = new RegExp(`id:\\s*(${STR})\\s*,\\s*name:\\s*(${STR})`, 'g');
  let m;
  while ((m = idName.exec(src))) {
    addProduct({
      title: unquote(m[2]),
      href: `${href}#${unquote(m[1])}`,
      keywords: [unquote(m[2]), unquote(m[1]).replace(/-/g, ' ')],
      source: title,
    });
  }

  const asinName = new RegExp(
    `\\{\\s*asin:\\s*(${STR})\\s*,\\s*name:\\s*(${STR})(?:\\s*,\\s*detail:\\s*(${STR}))?`,
    'g',
  );
  while ((m = asinName.exec(src))) {
    const asin = unquote(m[1]);
    const name = unquote(m[2]);
    const detail = unquote(m[3] || '');
    addProduct({
      title: name,
      href: `${href}#deal-${asin}`,
      keywords: [name, detail, asin],
      source: title,
    });
  }
}

// Data files next to a page (deals.ts) and slug catalogs (vacuums.ts, watches.ts)
for (const file of walk(APP).filter((f) => !f.endsWith('page.tsx') && !f.endsWith('page.ts'))) {
  const rel = file.replaceAll(path.sep, '/');
  if (!/\.tsx?$/.test(rel)) continue;
  if (SKIP_SEGMENTS.has(path.basename(path.dirname(file))) || rel.includes('/black-friday-50-off/')) continue;
  const src = fs.readFileSync(file, 'utf8');

  // slug catalogs for [slug] routes live beside the dynamic segment
  const dir = path.dirname(file);
  const parentRoute = (() => {
    const relDir = path.relative(APP, dir).replaceAll(path.sep, '/');
    if (!relDir || relDir.startsWith('..')) return null;
    const segs = relDir.split('/');
    if (segs.some((s) => SKIP_SEGMENTS.has(s))) return null;
    return `/${relDir}`;
  })();

  const slugName = new RegExp(`slug:\\s*(${STR})\\s*,\\s*name:\\s*(${STR})`, 'g');
  let m;
  let foundSlug = false;
  while ((m = slugName.exec(src))) {
    foundSlug = true;
    const slug = unquote(m[1]);
    const name = unquote(m[2]);
    const href = `${parentRoute}/${slug}`;
    pages.push({
      file,
      href,
      title: name,
      type: 'product',
      keywords: [name, slug.replace(/-/g, ' ')],
    });
    addProduct({
      title: name,
      href,
      keywords: [name, slug.replace(/-/g, ' ')],
      source: name,
    });
  }

  if (foundSlug) continue;

  const pagePath = path.join(dir, 'page.tsx');
  const route = fs.existsSync(pagePath) ? routeFromPage(pagePath) : parentRoute;
  if (!route) continue;
  const host = pages.find((p) => p.href === route);
  const source = host?.title || route;

  const asinName = new RegExp(
    `\\{\\s*asin:\\s*(${STR})\\s*,\\s*name:\\s*(${STR})(?:\\s*,\\s*detail:\\s*(${STR}))?`,
    'g',
  );
  while ((m = asinName.exec(src))) {
    addProduct({
      title: unquote(m[2]),
      href: `${route}#deal-${unquote(m[1])}`,
      keywords: [unquote(m[2]), unquote(m[3] || ''), unquote(m[1])],
      source,
    });
  }

  const idName = new RegExp(`id:\\s*(${STR})\\s*,\\s*name:\\s*(${STR})`, 'g');
  while ((m = idName.exec(src))) {
    addProduct({
      title: unquote(m[2]),
      href: `${route}#${unquote(m[1])}`,
      keywords: [unquote(m[2]), unquote(m[1]).replace(/-/g, ' ')],
      source,
    });
  }
}

// Pages permanently redirected in next.config.mjs (Dec 25 2026 SEO cleanup) stay out of search and the latest feed.
const REDIRECTED = new Set([
  '/anker-maggo-power-bank',
  '/ipad-pro-13-m5',
  '/iphone-18-pro-max',
  '/iphone-duo-cases',
  '/samsung-990-pro-vs-9100-pro',
  '/mini-gan-charger-65w',
]);
const isRedirected = (href) => REDIRECTED.has(String(href || '').split('#')[0]);
for (let i = pages.length - 1; i >= 0; i--) if (isRedirected(pages[i].href)) pages.splice(i, 1);
for (let i = products.length - 1; i >= 0; i--) if (isRedirected(products[i].href)) products.splice(i, 1);

const productPages = pages.filter((p) => p.type === 'product');

function scoreHref(name, href) {
  const slug = slugify(name);
  const last = (href.split('#')[0].split('/').pop() || '').replace(/-article$/, '');
  const nameMatch =
    last === slug ||
    last.startsWith(`${slug}-`) ||
    last.includes(slug) ||
    (slug.length >= 8 && last.length >= 8 && slug.includes(last));
  if (!nameMatch) return -1;
  let score = 50;
  if (!href.includes('#')) score += 40;
  if (last === slug) score += 50;
  else if (last.startsWith(`${slug}-`) || last.includes(slug)) score += 30;
  if (href.includes('/black-friday-50-off')) score -= 100;
  return score;
}

function bestHref(name, fallback) {
  const slug = slugify(name);
  if (!slug || slug.length < 4) return fallback;
  let best = fallback;
  let bestScore = scoreHref(name, fallback);
  for (const p of productPages) {
    const s = scoreHref(name, p.href);
    if (s > bestScore) {
      best = p.href;
      bestScore = s;
    }
  }
  return best;
}

const productEntries = [];
const seenProduct = new Set();
for (const prod of products) {
  const href = bestHref(prod.title, prod.href);
  const key = `${slugify(prod.title)}|${href.split('#')[0]}`;
  if (seenProduct.has(key)) continue;
  seenProduct.add(key);
  productEntries.push({
    type: 'product',
    title: prod.title,
    href,
    keywords: unique([...(prod.keywords || []), prod.source]).join(' '),
  });
}

const articleEntries = pages
  .filter((p) => p.href !== '/')
  .map((p) => ({
    type: p.type === 'product' ? 'product' : 'article',
    title: p.title,
    href: p.href,
    keywords: unique(p.keywords).join(' '),
  }));

articleEntries.unshift({
  type: 'article',
  title: 'Gadgets Finds home',
  href: '/',
  keywords: 'home gadgets finds buying guides holiday tech deals',
});

// Ensure the gift guide is findable as an article even if also classified elsewhere
articleEntries.push({
  type: 'article',
  title: 'Tech Gift Guide 2026',
  href: '/tech-gift-guide',
  keywords: 'tech gift guide gifts headphones tvs tablets smart home vacuums holiday',
});

const entries = [];
const seen = new Set();
function add(entry) {
  const key = `${entry.type}|${entry.href}|${slugify(entry.title)}`;
  if (seen.has(key)) return;
  seen.add(key);
  entries.push({
    type: entry.type,
    title: entry.title,
    href: entry.href,
    keywords: entry.keywords || '',
  });
}

for (const e of productEntries) add(e);
for (const e of articleEntries) add(e);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), entries }, null, 2)}\n`);
const nProd = entries.filter((e) => e.type === 'product').length;
const nArt = entries.filter((e) => e.type === 'article').length;
console.log(`[search] indexed ${entries.length} entries (${nProd} products, ${nArt} articles) -> ${path.relative(ROOT, OUT)}`);

const LATEST_OUT = path.join(ROOT, 'src/lib/search/latest-articles.json');
const PAGE_DATES_FILE = path.join(ROOT, 'src/lib/page-dates.ts');

function gitLines(args) {
  try {
    return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' })
      .trim()
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
}

function isRedirectStub(src) {
  return !src || (/permanentRedirect\(/.test(src) && src.length < 800);
}

function parsePageDates() {
  const src = fs.readFileSync(PAGE_DATES_FILE, 'utf8');
  const site = (src.match(/SITE_UPDATED = '(\d{4}-\d{2}-\d{2})'/) || [])[1] || '';
  const dates = {};
  for (const m of src.matchAll(/'(\/[^']*)': '(\d{4}-\d{2}-\d{2})'/g)) {
    dates[m[1]] = m[2];
  }
  const home = src.match(/^\s*'': '(\d{4}-\d{2}-\d{2})'/m);
  if (home) dates['/'] = home[1];
  return { site, dates };
}

function publishedIso(file, href, pageDates, siteUpdated) {
  const rel = path.relative(ROOT, file);
  const commits = gitLines(['log', '--reverse', '--format=%aI %H', '--', rel]);
  // First time the page became a real article (not a redirect stub). If it was
  // later turned into a stub and restored, use the most recent republication.
  let published = '';
  let wasStub = true;
  for (const line of commits) {
    const sp = line.indexOf(' ');
    if (sp === -1) continue;
    const date = line.slice(0, sp);
    const hash = line.slice(sp + 1);
    let src = '';
    try {
      src = execFileSync('git', ['show', `${hash}:${rel}`], {
        cwd: ROOT,
        encoding: 'utf8',
        maxBuffer: 10_000_000,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      continue;
    }
    const stub = isRedirectStub(src);
    if (wasStub && !stub) published = date;
    wasStub = stub;
  }
  if (published) return new Date(published).toISOString();
  const pd = pageDates[href];
  if (pd) return `${pd}T00:00:00.000Z`;
  if (siteUpdated) return `${siteUpdated}T00:00:00.000Z`;
  return new Date().toISOString();
}

function extractThumb(src) {
  const kind = src.match(/illustrationPath\(\s*['"]([^'"]+)['"]/);
  if (kind) return `/assets/illustrations/${kind[1]}.svg`;
  const local = src.match(/['"](\/assets\/(?:illustrations|images)\/[^'"]+)['"]/)
    || src.match(/(?:ogImage|fallback):\s*['"](\/[^'"]+)['"]/);
  return local ? local[1] : null;
}

function isContentArticle(href) {
  if (!href || href === '/') return false;
  if (LEGAL.has(href)) return false;
  const segs = href.split('/').filter(Boolean);
  if (href.startsWith('/black-friday-') && segs.length >= 2) return false;
  return true;
}


function extractExcerpt(src) {
  const desc =
    extractConstString(src, 'DESCRIPTION') || first(new RegExp(`description:\\s*(${STR})`), src);
  if (!desc) return '';
  return desc.replace(/\s+/g, ' ').trim();
}

function inferFeedCategory(href, src, type) {
  if (/tech-gift-guide|amazon-outlet|black-friday|deals-this-week/.test(href)) return 'Deals';
  if (/-vs-/.test(href)) return 'Comparison';
  if (/\/tech-trends-2026/.test(href)) return 'News';
  if (/\/(best-|how-we-)/.test(href) || /\bRoundup\b/.test(src)) return 'Buying Guide';
  if (type === 'product' || /\bProductArticle\b|\bProductGuide\b/.test(src)) return 'Review';
  return 'Guide';
}

const { site: siteUpdated, dates: pageDates } = parsePageDates();
const latestArticles = pages
  .filter((p) => isContentArticle(p.href))
  .map((p) => {
    const src = fs.readFileSync(p.file, 'utf8');
    const publishedAt = publishedIso(p.file, p.href, pageDates, siteUpdated);
    const article = {
      title: p.title,
      href: p.href,
      publishedAt,
    };
    const updated = pageDates[p.href];
    if (updated) article.updatedAt = `${updated}T00:00:00.000Z`;
    const excerpt = extractExcerpt(src);
    if (excerpt) article.excerpt = excerpt;
    const category = inferFeedCategory(p.href, src, p.type);
    if (category) article.category = category;
    const image = extractThumb(src);
    if (image) article.image = image;
    return article;
  })
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : a.publishedAt > b.publishedAt ? -1 : a.href.localeCompare(b.href)));

fs.writeFileSync(LATEST_OUT, `${JSON.stringify({ generatedAt: new Date().toISOString(), articles: latestArticles }, null, 2)}\n`);
console.log(`[latest] ${latestArticles.length} articles -> ${path.relative(ROOT, LATEST_OUT)} (newest ${latestArticles[0]?.href ?? 'none'})`);
