import { getCollection, type CollectionEntry } from 'astro:content';
import { hasEntries } from './sources';
export type Project = CollectionEntry<'projects'>;
export type Result = CollectionEntry<'achievements'>;
export type Post = CollectionEntry<'research'> | CollectionEntry<'writeups'>;

export const href = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/?$/, '/') + path.replace(/^\/+/, '');
export const urlOf = (entry: Project | Post) => href(`/${entry.collection}/${entry.id}/`);
export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const formatDate = (d: Date) => iso(d).replaceAll('-', '.');
const published = ({ data }: { data: { draft: boolean } }) => !data.draft;
const byDate = (a: Post, b: Post) =>
  b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id);
export async function getPosts(kind?: 'writeups' | 'research'): Promise<Post[]> {
  if (kind && !hasEntries(kind)) return [];
  if (kind === 'research') return (await getCollection('research', published)).sort(byDate);
  if (kind === 'writeups') return (await getCollection('writeups', published)).sort(byDate);
  const [r, w] = await Promise.all([getPosts('research'), getPosts('writeups')]);
  return [...r, ...w].sort(byDate);
}
export async function getProjects() {
  return (await getCollection('projects', published)).sort(
    (a, b) =>
      a.data.order - b.data.order ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) ||
      a.id.localeCompare(b.id),
  );
}
export async function getResults() {
  return (await getCollection('achievements', published)).sort(
    (a, b) =>
      b.data.year - a.data.year ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) ||
      a.data.type.localeCompare(b.data.type) ||
      a.id.localeCompare(b.id),
  );
}
export function resultLabel(r: Result['data']) {
  return [r.phase, r.result].filter(Boolean).join(' ');
}
