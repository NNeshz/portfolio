# Portfolio — Neftali Hernández

My personal portfolio: a fast, minimal, single-column site built with Astro.
It leads with what I'm building now (Nelyvo), then experience and experiments,
with full English/Spanish support.

## Tech stack

- [Astro](https://astro.build) — static site, View Transitions for smooth navigation
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com), Inter and Newsreader (self-hosted via Fontsource)
- i18n (`es` / `en`) and a light/dark theme

## Development

All commands run from the root of the project:

| Command         | Action                                       |
| :-------------- | :------------------------------------------- |
| `bun install`   | Install dependencies                         |
| `bun dev`       | Start the dev server at `localhost:4321`     |
| `bun build`     | Build the production site to `./dist/`       |
| `bun preview`   | Preview the production build locally         |

## Project structure

```text
src/
├── assets/        # Brand logos, Nelyvo screenshots
├── components/    # Astro components (no client-side framework)
├── i18n/          # Translations (es / en)
├── layouts/       # Base layout
├── pages/         # Routes (/ and /en)
└── styles/        # Global styles
```
