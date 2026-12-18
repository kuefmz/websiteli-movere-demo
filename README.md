# Movere

Premium one-page Astro website for **Movere**, a physiotherapy and movement care practice in Florence, Italy. The site is bilingual, SEO-friendly, statically generated, and built for simple maintenance.

## Tech Stack

- Astro with static output
- TypeScript
- React only for interactive components
- Clean global CSS
- WhatsApp-backed appointment inquiry flow

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Astro will print the local URL, usually `http://localhost:4321`.

## Build

```bash
npm run build
```

The static site is generated in `dist/`.

Preview the build locally:

```bash
npm run preview
```

## Deploy

The repository includes `.github/workflows/deploy.yml`. Every push to `main` installs dependencies, builds the Astro site, uploads `dist/`, and deploys it to GitHub Pages.

Production URL:

```text
https://movereclinic.com
```

`astro.config.mjs` must keep:

```js
site: "https://movereclinic.com"
```

All public assets must be referenced through `withBase(...)` or `import.meta.env.BASE_URL` so images, CSS, JS, favicon files, and the manifest resolve below the GitHub Pages base path.

In GitHub repository settings:

- Open **Settings → Pages**
- Set **Source** to **GitHub Actions**
- Push to `main`

For Netlify or Hostpoint, run `npm run build` and deploy the `dist/` folder.

### Deployment Troubleshooting

- If the GitHub Actions build fails, check the **Actions** tab and inspect the failing step.
- If dependencies fail to install, confirm `package-lock.json` is committed.
- If assets do not load on GitHub Pages, confirm `astro.config.mjs` has the exact `site` and `base` values above.
- If appointment links open the wrong chat, update `BRAND.contact.whatsappNumber`.

## Edit Text

All English and Italian copy is in:

```text
src/content/siteContent.ts
```

Keep both languages complete when editing.

The one-page site structure is:

- Hero
- About Movere
- Treatments
- How we work
- Why choose Movere
- For whom
- Appointment inquiry/contact
- Footer

## Edit Colors And Brand Settings

Brand values live in:

```text
src/config/brand.ts
```

Approved palette (hex values from the supplied brand guide):

- Charcoal: `#282825`
- Off-white: `#F6F5F5`
- Teal-blue: `#4295A6`
- Appointment buttons only: `#B83B34` (hover: `#8F241F`)

The CSS variables are set from `src/config/brand.ts` in `src/components/HomePage.astro`.
The primary typeface is the supplied Roboto family, self-hosted under `public/assets/fonts/`.

## Edit Logo

The original, complete 18-artboard Illustrator file is preserved in `assets/brand/MOVERECLINIC_logo.ai`.
The live header and footer use the original vector paths from artboard 2 with the brand-guide teal applied, with the outer empty margins and solid background removed for web layout, in `public/assets/brand/movere-page-2.svg`.
The favicon uses its original icon on the brand charcoal background.

## Browser Tab Icon

The browser tab icon uses:

```text
public/assets/brand/movere-icon.png
```

The head links in `src/components/HomePage.astro` must point to this file through `withBase(...)`.

## Language Switching

Default language is English. All editable copy lives in `src/content/siteContent.ts`.

Components should render one structural section/card/step and swap the text with `data-lang-content="en"` and `data-lang-content="it"`. The language switcher updates `html[data-lang]`, `html[lang]`, local storage, and SEO metadata. Do not create separate visible sections for each language.

## Appointment Inquiry

Appointment requests currently use a direct WhatsApp CTA in the contact area.

Set the production number in `BRAND.contact.whatsappNumber` in `src/config/brand.ts`.
Use the WhatsApp international format without `+`, spaces, or punctuation.

## Public Copy Rule

Public-facing copy must read as launch-ready clinic content. Avoid interim status language in website text, contact notes, section headings, metadata, and image alt text.
