# Portfolio — Neftalí Hernández

A fast, minimal, single-column portfolio built with Astro. It leads with what
you're building now, then experience, projects and certificates, in as many
languages as you want. Live at [nneshz.xyz](https://nneshz.xyz).

All the content lives in one file, [`portfolio.json`](./portfolio.json), so you
can make it yours without touching any code.

## Use it for your own portfolio

1. Fork or clone this repository and install dependencies:

   ```sh
   bun install
   ```

2. Edit [`portfolio.json`](./portfolio.json) with your own content (see the
   reference below).
3. Replace the images:
   - `src/assets/`: logos for the badges and screenshots for "Now" (any
     png, jpg, webp, avif or svg; they are optimized at build time).
   - `public/card.png`: the social sharing image (2400×1260).
   - `public/logo.svg`: the favicon.
4. Run `bun dev` and open `http://localhost:4321`.
5. Deploy the `dist/` folder from `bun run build` to any static host (Vercel,
   Netlify, Cloudflare Pages, GitHub Pages…).

`portfolio.json` is validated when the site builds: a missing field, a locale
that doesn't exist, a `{badge}` that isn't defined or an image that can't be
found stops the build with a message that says what to fix.

## `portfolio.json` reference

| Key | What it is |
| :-- | :-- |
| `site.url` | Production URL, used for canonical links, the sitemap, `robots.txt` and social cards. |
| `site.defaultLocale` | Locale served at `/`. Every other locale is served at `/<locale>/`. |
| `site.favicon`, `site.ogImage` | Paths of files in `public/`. |
| `person` | Name, job title and, optionally, email, Twitter/X handle, profile links (`sameAs`) and skills (`knowsAbout`). Used in the header and in the structured data for search engines. |
| `contact` | Links shown under the last section, e.g. `{ "label": "X", "handle": "@you", "url": "https://x.com/you" }`. `mailto:` URLs work too. |
| `badges` | Inline badges for the bio, by key: `label`, optional `url` and optional `logo` (a path in `src/assets/`). Without a logo the badge shows the first letter of the label. |
| `locales.<locale>` | The content of each language (below). Add or remove locales freely; with a single locale, the language switcher disappears. |

Inside each locale:

| Key | What it is |
| :-- | :-- |
| `meta` | Page `title`, `description` and Open Graph locale (`ogLocale`, e.g. `en_US`). |
| `ui` | Interface text: the short name of the language (`language`, e.g. `EN`), the label of the link that switches to it (`switchTo`), the theme button label and the section titles. |
| `intro` | Your `role` and the `bio` paragraphs. Write `{key}` to place a badge from `badges`. |
| `now` | What you're building: `name`, `tagline`, `period`, `summary`, `description`, `url`, `tags` and an optional `image` (a path in `src/assets/`) with its `imageAlt`. |
| `experience` | Jobs: `company`, `summary`, `period`, `role` and `points` (shown when the row is opened). |
| `experiments` | Side projects: `name`, `summary`, `stack`, `description`, `tags` and optional `url` (live demo) and `repo` links. |
| `certificates` | Optional list of certificates: `name`, `issuer` and an optional verification `url`. |

Empty `now`, `experience`, `experiments` or `certificates` lists hide their section.

## Tech stack

- [Astro](https://astro.build): static site with no client-side framework; the
  only JavaScript is the theme toggle.
- [Tailwind CSS](https://tailwindcss.com), with Inter and Newsreader
  self-hosted through Fontsource.
- [Zod](https://zod.dev) (bundled with Astro) to validate `portfolio.json`.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `bun install`     | Install dependencies                        |
| `bun dev`         | Start the dev server at `localhost:4321`    |
| `bun run build`   | Build the production site to `./dist/`      |
| `bun run preview` | Preview the production build locally        |

## Project structure

```text
portfolio.json        # All the content: edit this file
public/               # Favicon and social sharing image
src/
├── assets/           # Badge logos and screenshots referenced from portfolio.json
├── components/       # One Astro component per section
├── layouts/          # Page shell: meta tags, structured data, theme
├── lib/portfolio.ts  # Loads and validates portfolio.json
├── pages/            # One page per locale, plus robots.txt
└── styles/           # Global styles and theme colors
```

## License

The code is released under the [MIT License](./LICENSE). The content in
`portfolio.json` and the images in `src/assets/` and `public/` describe me and
my work: replace them with your own.
