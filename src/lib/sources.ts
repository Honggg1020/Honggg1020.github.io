import { globSync } from 'node:fs';

export const contentDir = (name: string) => 'src/content/' + name;
export const pattern = '**/*.md';
export function hasEntries(name: string) {
  return globSync(pattern, { cwd: contentDir(name) }).length > 0;
}
