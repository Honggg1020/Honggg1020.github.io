import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { contentDir, pattern, hasEntries } from './lib/sources';
import { z } from 'astro/zod';
import { writeupCategories } from './config/site';

function files(folder: string): Loader {
  const source = glob({ base: contentDir(folder), pattern });
  return {
    ...source,
    async load(context) {
      // In dev, keep Astro's watcher even before the first post is added.
      if (!context.watcher && !hasEntries(folder)) {
        context.store.clear();
        return;
      }
      await source.load(context);
    },
  };
}
const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https$/ }).refine((s) => {
  const u = new URL(s);
  return !u.username && !u.password;
}, 'Use an HTTPS URL without embedded credentials');
const image = text.regex(/^\/images\/[\w/-]+\.(png|jpe?g|gif|webp|avif|svg)$/i);
const common = { draft: z.boolean().default(true), featured: z.boolean().default(false) };
const article = {
  title: text,
  description: text,
  date: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  category: text,
  tags: z.array(text).default([]),
  draft: common.draft,
};
const projects = defineCollection({
  loader: files('projects'),
  schema: z.object({
    ...common,
    title: text,
    shortName: text,
    subtitle: text.optional(),
    description: text,
    summaryEN: text,
    contribution: text,
    cvNote: text.optional(),
    type: text,
    status: text,
    role: text,
    order: z.number().default(100),
    date: z.coerce.date().optional(),
    tags: z.array(text).default([]),
    repository: url.optional(),
    activity: text.optional(),
    illustration: z.enum(['defense', 'agent', 'generic']).default('generic'),
    figures: z
      .array(
        z.object({
          after: text,
          kind: z.enum(['defense', 'overlay', 'evidence', 'results', 'cycle']),
        }),
      )
      .default([]),
    experiment: z
      .object({
        label: text,
        before: z.number().positive(),
        after: z.number().positive(),
        unit: text,
        ratio: text,
        isolation: text,
        source: text,
        team: z.array(z.object({ agent: text, decrease: text })),
      })
      .optional(),
  }),
});
const achievements = defineCollection({
  loader: files('achievements'),
  schema: z.object({
    ...common,
    competitionName: text,
    year: z.number().int(),
    date: z.coerce.date().optional(),
    teamName: text,
    result: text,
    type: z.enum(['award', 'competition']),
    phase: text.optional(),
    description: text.optional(),
    officialUrl: url.optional(),
    certificateImage: image.optional(),
    authority: text.optional(),
    resultEN: text.optional(),
  }),
});
const research = defineCollection({
  loader: files('research'),
  schema: z.object({
    ...article,
    cve: text.optional(),
    kve: text.optional(),
    officialUrl: url.optional(),
  }),
});
const writeups = defineCollection({
  loader: files('writeups'),
  schema: z.object({
    ...article,
    category: z.enum(writeupCategories),
    difficulty: text.optional(),
    platform: text.optional(),
    challengeUrl: url.optional(),
  }),
});

export const collections = { projects, achievements, research, writeups };
