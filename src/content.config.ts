import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Blog collection.
 *
 * This schema is the contract between three writers:
 *   1. a human editing in Pages CMS (browser forms, writes .md)
 *   2. the n8n automation (writes .md through the GitHub API)
 *   3. local `astro dev`
 *
 * Any field added here must also be added to `.pages.yml`, or Pages CMS
 * silently drops it. Keep the two files in step.
 */
const blog = defineCollection({
  // generateId keeps the dots in '<slug>.<lang>' so the router can strip the
  // language suffix cleanly (the default slugifier eats them).
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().max(120),
    description: z.string().max(200).nullish().transform((v) => v ?? ''),
    // ISO date of publication. Drives ordering and the sitemap.
    pubDate: z.coerce.date(),
    // Set for scheduled/automated drafts; unset for published articles.
    updatedDate: z.coerce.date().nullish().transform((v) => v ?? undefined),
    draft: z.boolean().default(false),
    category: z.string().nullish().transform((v) => v ?? 'Technology'),
    tags: z.array(z.string()).nullish().transform((v) => v ?? []),
    // Path under /public, or an absolute URL.
    heroImage: z.string().nullish().transform((v) => (v ? v : undefined)),
    heroAlt: z.string().nullish().transform((v) => (v ? v : undefined)),
    // Who produced it. Lets a human see at a glance which posts are
    // machine-generated and need review.
    author: z.string().nullish().transform((v) => v ?? 'Mr Salih'),
    generator: z.enum(['human', 'n8n']).nullish().transform((v) => v ?? 'human'),
    // Sources are mandatory for automated articles: a publication that
    // cannot cite is not a publication.
    sources: z
      .array(z.object({ title: z.string(), url: z.string().url() }))
      .nullish()
      .transform((v) => v ?? []),
    // Prevents the same topic being regenerated forever.
    topicKey: z.string().nullish().transform((v) => v ?? undefined),
    // Language of this file ('en' for the source article) and the shared key
    // that ties a translation to its original (defaults to the file name).
    lang: z.string().nullish().transform((v) => v ?? 'en'),
    translationKey: z.string().nullish().transform((v) => v ?? undefined),
    // Structured extras (all optional) — summary box, FAQ accordion + FAQPage
    // structured data for answer engines, and disclosed affiliate links.
    tldr: z.array(z.string()).nullish().transform((v) => v ?? []),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).nullish().transform((v) => v ?? []),
    affiliate: z
      .array(z.object({ label: z.string(), url: z.string().url(), note: z.string().optional() }))
      .nullish()
      .transform((v) => v ?? []),
  }),
});

export const collections = { blog };
