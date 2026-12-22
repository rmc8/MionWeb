<p align="center">
  <img src="./public/mion.svg" alt="Mion logo" width="96" height="96" />
</p>

# MionWeb

Landing page for [Mion](https://github.com/rmc8/Mion), a self-hosted podcast server. It is built with Astro and Tailwind CSS, and ships as a static site in 11 languages.

> [!NOTE]
> The Mion application itself lives in [rmc8/Mion](https://github.com/rmc8/Mion).

## What is in this repository

- Astro pages with locale routing: English at `/`, all other languages under `/<locale>/`
- 11 language dictionaries
- Language switcher and localized metadata, including `hreflang` alternates
- Light and dark themes, with the selected theme saved in `localStorage`
- Starwind UI components (Button, Badge, Card) under `src/components/starwind/`
- Feature screenshots under `src/assets/screenshots/`, optimized at build time with Astro's image service (`astro:assets`) and the Rust-based `@astrojs/image-napi` service
- Fontsource fonts with locale-specific stacks for Japanese, Korean, Simplified Chinese, and Traditional Chinese

## Requirements

- Node.js 22.23.4 or later
- pnpm

## Development

Install dependencies and start the dev server:

```sh
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:4321`.

Build the static site and preview the result:

```sh
pnpm build
pnpm preview
```

`pnpm build` writes the generated files to `dist/`.

## Project structure

```text
src/
├── assets/
│   └── screenshots/     # Feature screenshots (optimized by astro:assets)
├── components/
│   ├── Landing.astro
│   └── starwind/        # Button, Badge, Card
├── i18n/
│   ├── index.ts         # locale config, path helpers, dictionary lookup
│   └── messages/        # one dictionary per locale
├── layouts/
│   └── Layout.astro
├── pages/
│   ├── index.astro      # Japanese
│   └── [locale]/index.astro
└── styles/
    └── starwind.css
```

## Languages

| Language | Code | Path |
| --- | --- | --- |
| English | `en` | `/` |
| Japanese | `ja` | `/ja/` |
| German | `de` | `/de/` |
| Spanish | `es` | `/es/` |
| French | `fr` | `/fr/` |
| Italian | `it` | `/it/` |
| Korean | `ko` | `/ko/` |
| Portuguese (Brazil) | `pt-br` | `/pt-br/` |
| Russian | `ru` | `/ru/` |
| Simplified Chinese | `zh-hans` | `/zh-hans/` |
| Traditional Chinese | `zh-hant` | `/zh-hant/` |

To add a language:

1. Copy `src/i18n/messages/en.ts` to `src/i18n/messages/<code>.ts` and translate the values. The `Dictionary` type exported from `ja.ts` catches missing keys.
2. Import the new dictionary and add it to `dictionaries` in `src/i18n/index.ts`.
3. Add the locale code to `localeConfigs` in `src/i18n/index.ts` and to `i18n.locales` in `astro.config.mjs`.
4. If the language needs its own font stack, import the Fontsource package in `src/layouts/Layout.astro` and add a `:root[lang="..."]` override in `src/styles/starwind.css`.
5. Run `pnpm build` and confirm that the new route is generated.

## Deployment

The site is published to GitHub Pages at `https://mion.rmc-8.com/` by `.github/workflows/deploy.yml`. The workflow runs on pushes to `main` and can also be started manually.

In the repository settings, set **Pages** → **Source** to **GitHub Actions** once. The Astro config sets `site` to `https://mion.rmc-8.com`; update it if the custom domain changes.

## Styling

Theme tokens are defined in `src/styles/starwind.css`. Both light and dark palettes use a warm neutral ramp, with `--studio-accent` reserved for small status dots, the playback waveform, and the activity heatmap. Component styles come from the vendored Starwind UI files in `src/components/starwind/`.
