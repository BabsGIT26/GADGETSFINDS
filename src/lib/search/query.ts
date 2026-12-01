import data from './search-index.json';

export type SearchEntry = {
  type: 'product' | 'article';
  title: string;
  href: string;
  keywords: string;
};

export type SearchHit = SearchEntry & { score: number };

export const SEARCH_INDEX = (data as { entries: SearchEntry[] }).entries;

export function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0);
}

export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (a === b) return 0;
  if (!m) return n;
  if (!n) return m;
  if (Math.abs(m - n) > 2 && Math.min(m, n) >= 5) return 99;
  const row = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) row[j] = j;
  for (let i = 1; i <= m; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= n; j++) {
      const cur = row[j];
      row[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, row[j], row[j - 1]);
      prev = cur;
    }
  }
  return row[n];
}

function tokenScore(hayTokens: string[], token: string): number {
  if (hayTokens.includes(token)) return 3;
  if (hayTokens.some((hay) => hay.startsWith(token) && token.length >= 2)) return 2;
  if (hayTokens.some((hay) => token.startsWith(hay) && hay.length >= 3 && hay.length >= token.length - 1)) return 2;
  const max = token.length >= 6 ? 2 : token.length >= 4 ? 1 : 0;
  if (!max) return 0;
  for (const hay of hayTokens) {
    if (Math.abs(hay.length - token.length) > max) continue;
    if (levenshtein(hay, token) <= max) return 1;
  }
  return 0;
}

export function searchSite(query: string, limit = 24): SearchHit[] {
  const tokens = tokenize(query);
  if (!tokens.length) return [];
  const needed = tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.7);
  const hits: SearchHit[] = [];
  const joined = tokens.join(' ');

  for (const entry of SEARCH_INDEX) {
    const titleTokens = tokenize(entry.title);
    const keywordTokens = tokenize(`${entry.title} ${entry.keywords}`);
    let score = 0;
    let matched = 0;
    for (const token of tokens) {
      const inTitle = tokenScore(titleTokens, token);
      const inKeywords = tokenScore(keywordTokens, token);
      if (inTitle || inKeywords) matched += 1;
      if (inTitle) score += inTitle * 14;
      else if (inKeywords) score += inKeywords * 5;
    }
    if (matched < needed) continue;
    const titleJoined = titleTokens.join(' ');
    if (titleJoined === joined) score += 90;
    else if (titleJoined.startsWith(joined)) score += 45;
    else if (titleJoined.includes(joined)) score += 20;
    score += Math.max(0, 12 - Math.abs(titleTokens.length - tokens.length) * 4);
    if (!entry.href.includes('#')) score += 4;
    hits.push({ ...entry, score });
  }

  hits.sort((a, b) => b.score - a.score || a.title.length - b.title.length || a.title.localeCompare(b.title));
  const deduped: SearchHit[] = [];
  const seen = new Set<string>();
  for (const hit of hits) {
    const key = `${hit.type}|${hit.href}`;
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(hit);
    if (deduped.length >= limit) break;
  }
  return deduped;
}

export function groupHits(hits: SearchHit[]) {
  return {
    products: hits.filter((hit) => hit.type === 'product'),
    articles: hits.filter((hit) => hit.type === 'article'),
  };
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function splitHighlights(title: string, query: string): { text: string; match: boolean }[] {
  const tokens = [...new Set(tokenize(query).filter((token) => token.length >= 2))];
  if (!tokens.length) return [{ text: title, match: false }];
  const re = new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'ig');
  const parts: { text: string; match: boolean }[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(title))) {
    if (match.index > last) parts.push({ text: title.slice(last, match.index), match: false });
    parts.push({ text: match[0], match: true });
    last = match.index + match[0].length;
    if (match[0] === '') re.lastIndex += 1;
  }
  if (last < title.length) parts.push({ text: title.slice(last), match: false });
  return parts.length ? parts : [{ text: title, match: false }];
}
