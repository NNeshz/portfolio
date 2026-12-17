// Loads portfolio.json (the only file you need to edit), validates it at build
// time so mistakes fail with a clear message, and exposes typed helpers.
import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import raw from '../../portfolio.json';

const text = z.string().min(1);
const url = z.string().url();
/** Path of an image inside src/assets, e.g. "brands/acme.png". */
const assetPath = text;

const localeSchema = z.object({
  meta: z.object({
    title: text,
    description: text,
    /** Open Graph locale, e.g. "en_US". */
    ogLocale: text,
  }),
  ui: z.object({
    /** Short name of this language, shown in the switcher, e.g. "EN". */
    language: text,
    /** Accessible label of the link that switches to this language. */
    switchTo: text,
    theme: text,
    now: text,
    experience: text,
    experiments: text,
    certificates: text,
    contact: text,
    viewDemo: text,
    viewCode: text,
  }),
  intro: z.object({
    role: text,
    /** Paragraphs. `{key}` renders the badge `key` from `badges` inline. */
    bio: z.array(text).min(1),
  }),
  now: z.array(
    z.object({
      name: text,
      tagline: text,
      period: text,
      summary: text,
      /** Longer description, used for search engines (JSON-LD). */
      description: text,
      url,
      image: assetPath.optional(),
      imageAlt: text.optional(),
      tags: z.array(text).default([]),
    }),
  ),
  experience: z.array(
    z.object({
      company: text,
      summary: text,
      period: text,
      role: text,
      points: z.array(text).default([]),
    }),
  ),
  experiments: z.array(
    z.object({
      name: text,
      summary: text,
      stack: text,
      description: text,
      tags: z.array(text).default([]),
      /** Live demo. */
      url: url.optional(),
      repo: url.optional(),
    }),
  ),
  certificates: z.array(
    z.object({
      name: text,
      issuer: text,
      /** Verification page. */
      url: url.optional(),
    }),
  ).default([]),
});

const schema = z
  .object({
    site: z.object({
      /** Production URL, used for canonical links, the sitemap and social cards. */
      url,
      defaultLocale: text,
      /** Files in public/. */
      favicon: text,
      ogImage: text,
    }),
    person: z.object({
      name: text,
      jobTitle: text,
      email: z.string().email().optional(),
      twitter: text.optional(),
      sameAs: z.array(url).default([]),
      knowsAbout: z.array(text).default([]),
    }),
    /** `url` also accepts mailto: links. */
    contact: z.array(z.object({ label: text, handle: text, url })),
    badges: z.record(
      z.object({
        label: text,
        url: url.optional(),
        /** Without a logo the badge shows the first letter of the label. */
        logo: assetPath.optional(),
      }),
    ),
    locales: z.record(localeSchema),
  })
  .superRefine((data, ctx) => {
    if (!(data.site.defaultLocale in data.locales)) {
      ctx.addIssue({
        code: 'custom',
        path: ['site', 'defaultLocale'],
        message: `"${data.site.defaultLocale}" is not one of the locales: ${Object.keys(data.locales).join(', ')}`,
      });
    }
    for (const [locale, localeContent] of Object.entries(data.locales)) {
      localeContent.intro.bio.forEach((line, i) => {
        for (const [, key] of line.matchAll(/\{(\w+)\}/g)) {
          if (!(key in data.badges)) {
            ctx.addIssue({
              code: 'custom',
              path: ['locales', locale, 'intro', 'bio', i],
              message: `"{${key}}" does not match any key in "badges"`,
            });
          }
        }
      });
    }
  });

const parsed = schema.safeParse(raw);
if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`);
  throw new Error(`portfolio.json is not valid:\n${issues.join('\n')}`);
}

export const portfolio = parsed.data;
export type Locale = string;
type LocaleContent = z.infer<typeof localeSchema>;

/** Every locale, with the default one first. */
export const locales: Locale[] = [
  portfolio.site.defaultLocale,
  ...Object.keys(portfolio.locales).filter((l) => l !== portfolio.site.defaultLocale),
];

export const content = (locale: Locale): LocaleContent => portfolio.locales[locale];

/** "/" for the default locale, "/<locale>/" for the others. */
export const localePath = (locale: Locale) =>
  locale === portfolio.site.defaultLocale ? '/' : `/${locale}/`;

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{png,jpg,jpeg,webp,avif,svg}', {
  eager: true,
});

/** Resolves an image path from portfolio.json to an image Astro can optimize. */
export function asset(path: string): ImageMetadata {
  const image = images[`/src/assets/${path}`];
  if (!image) {
    throw new Error(`portfolio.json points to "src/assets/${path}", but that file does not exist`);
  }
  return image.default;
}
