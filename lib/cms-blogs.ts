import { BLOG_POSTS } from '@/data/blog';
import type { BlogPost } from '@/types/blog';

export const STORAGE_KEY = 'dazzle_cms_blogs';

export interface CmsBlogRecord extends BlogPost {
  updatedAt?: string;
  source?: 'local' | 'static';
}

function readLocalBlogs(): CmsBlogRecord[] {
  if (typeof window === 'undefined') {
    return BLOG_POSTS.map((post) => ({ ...post, source: 'static' as const }));
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded: CmsBlogRecord[] = BLOG_POSTS.map((post) => ({
        ...post,
        source: 'local',
        updatedAt: new Date().toISOString(),
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as CmsBlogRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return BLOG_POSTS.map((post) => ({ ...post, source: 'static' as const }));
  }
}

function writeLocalBlogs(blogs: CmsBlogRecord[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
}

function sortByDateDesc(blogs: CmsBlogRecord[]): CmsBlogRecord[] {
  return [...blogs].sort((a, b) =>
    (b.publishedAt || '').localeCompare(a.publishedAt || '')
  );
}

export async function fetchCmsBlogs(): Promise<CmsBlogRecord[]> {
  return sortByDateDesc(readLocalBlogs());
}

export async function fetchCmsBlogBySlug(
  slug: string
): Promise<CmsBlogRecord | null> {
  const blogs = readLocalBlogs();
  return blogs.find((post) => post.slug === slug) || null;
}

export async function saveCmsBlog(
  post: BlogPost,
  previousSlug?: string
): Promise<void> {
  const cleanSlug = post.slug.trim().toLowerCase();
  if (!cleanSlug) {
    throw new Error('A valid blog slug is required.');
  }

  const blogs = readLocalBlogs();
  const record: CmsBlogRecord = {
    ...post,
    slug: cleanSlug,
    updatedAt: new Date().toISOString(),
    source: 'local',
  };

  const targetSlug = previousSlug || cleanSlug;
  const filtered = blogs.filter(
    (item) => item.slug !== targetSlug && item.slug !== cleanSlug
  );
  filtered.unshift(record);
  writeLocalBlogs(sortByDateDesc(filtered));
}

export async function deleteCmsBlog(slug: string): Promise<void> {
  const blogs = readLocalBlogs();
  const filtered = blogs.filter((item) => item.slug !== slug);
  writeLocalBlogs(filtered);
}

export async function seedStaticBlogsToFirestore(): Promise<number> {
  const seeded: CmsBlogRecord[] = BLOG_POSTS.map((post) => ({
    ...post,
    updatedAt: new Date().toISOString(),
    source: 'local',
  }));
  writeLocalBlogs(sortByDateDesc(seeded));
  return seeded.length;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
