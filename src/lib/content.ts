import type { CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export const categoryOrder = ['网络安全', 'Linux', 'Docker', '开发', '数据库'] as const;

export function isPublished(entry: BlogEntry) {
  return !entry.data.draft;
}

export function sortByDate(entries: BlogEntry[]) {
  return [...entries].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

export function getReadingTime(body: string | undefined) {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`~[\]()!-]/g, ' ')
    .trim();
  const chineseCharacters = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (text.match(/[a-zA-Z0-9]+/g) ?? []).length;
  return Math.max(1, Math.ceil(chineseCharacters / 350 + latinWords / 220));
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

export function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

export function categorySummary(entries: BlogEntry[]) {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    counts.set(entry.data.category, (counts.get(entry.data.category) ?? 0) + 1);
  }

  return categoryOrder
    .filter((category) => counts.has(category))
    .map((category) => ({
      name: category,
      count: counts.get(category) ?? 0,
    }));
}
