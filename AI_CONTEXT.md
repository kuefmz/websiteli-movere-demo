# AI Context: Movere

## Business Context

Movere is a physiotherapy and movement care practice in Florence / Firenze, Italy. The website should be treated as launch-ready and professional. It presents Movere as a premium clinical brand focused on recovery, mobility, posture, prevention, and long-term wellbeing.

## Brand Identity

- Name: Movere
- Visual identity: charcoal, off-white, teal-blue, and red exclusively for appointment CTAs.
- Approved brand-guide palette: `#282825`, `#F6F5F5`, `#4295A6`; appointment red `#B83B34`.
- Typeface: Roboto, all 12 original supplied TTF files in `public/assets/fonts/`.
- Tone: premium, calm, confident, medical, human, and trustworthy.
- Original Illustrator asset: `assets/brand/MOVERECLINIC_logo.ai` (all 18 pages).
- Live logo: `public/assets/brand/movere-page-2.svg`, the second artboard's vector artwork, cropped to remove empty margins and with transparent background; teal matches the supplied brand guide.
- Keep the approved artwork unchanged; use the icon and complete Movere Clinic wordmark.

## Tech Stack

- Astro
- TypeScript
- React for interactive sections only
- Static output
- Clean global CSS
- GitHub Actions deployment to GitHub Pages

## GitHub Pages Deployment

Production URL:

```text
https://movereclinic.com
```

`astro.config.mjs` must keep:

```js
site: "https://movereclinic.com"
```

Use `withBase(...)` or `import.meta.env.BASE_URL` for public assets, including logo, hero images, favicon files, manifest, and preloads.

## Content Structure

All website copy is in:

```text
src/content/siteContent.ts
```

Brand settings are in:

```text
src/config/brand.ts
```

Colors are defined in `BRAND.colors` and passed to CSS variables from `src/components/HomePage.astro`.

Do not hardcode editable copy inside components unless it is purely decorative or structural.

## Language Structure

- Supported languages: English and Italian
- The page renders both language versions and hides/shows content based on `html[data-lang]`
- `LanguageSwitcher.tsx` updates local state, `localStorage`, HTML language attributes, and SEO metadata
- Keep Italian natural, polished, and clinically appropriate
- Keep one structural section/card/step and swap text with `data-lang-content`; do not duplicate whole visible sections for each language

## Components

- `Header.astro`
- `Hero.astro`
- `Logo.astro`
- `LanguageSwitcher.tsx`
- `ServiceCard.astro`
- `AboutSection.astro`
- `TreatmentsSection.astro`
- `WhyMovere.astro`
- `WhyChooseSection.astro`
- `SuitableSection.astro`
- `OpeningSoon.astro`
- `Footer.astro`

`OpeningSoon.astro` is retained as a component name for continuity, but its visible copy must use appointment inquiry language.

## Appointment Request Rules

Appointment requests currently use a direct WhatsApp CTA. Set the production number in `BRAND.contact.whatsappNumber` in `src/config/brand.ts` using international format without `+`, spaces, or punctuation.

## Logo And Browser Tab Assets

- Logo: `public/assets/brand/movere-page-2.svg`
- Browser tab icon: `public/assets/brand/movere-icon.png`

Head links for these assets live in `src/components/HomePage.astro` and must use base-safe URLs.

## What Not To Add

- No prices
- No booking calendar
- No fake reviews or testimonials
- No medical guarantees
- No invented opening dates
- No insurance claims unless confirmed
- No interim positioning language
- No language that says the clinic is unfinished
- No generic filler text
- Public copy must read as launch-ready clinic content

## Future AI Edit Rules

- Keep the site one page unless explicitly asked otherwise
- Keep all copy in `siteContent.ts`
- Keep brand colors and asset paths in `brand.ts`
- Preserve accessibility labels, semantic HTML, contrast, and visible focus states
- Preserve EN / IT switching
- Run `npm run build` before finishing code changes
- Search for disallowed launch-positioning language before completion
