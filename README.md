# CS Septic & Services — Website

One-page marketing homepage for **CS Septic & Services**, a septic contractor serving the South Carolina Lowcountry. Static HTML/CSS/JS — no framework, no build step.

> ⚠️ The phone number on the site, **(555) 010-0123**, is a placeholder, and the review count / stats (120+ reviews, 15+ years, 500+ systems) are placeholder copy. Replace them with real values before going live.

## Features

- **5-second clarity** — logo, "septic" headline, and a call button all above the fold; the phone number repeats in the top bar, header, every section, and the footer
- **Google review badge** in the hero (G logo, 5 stars, rating + review count)
- **Six service cards**: Septic Repair, New Septic Systems, Drain Fields, Aerobic Systems, Pumps & Lift Stations, Risers & Lids
- **Trust signals** — licensed & insured, locally owned, fast response, upfront pricing
- **Estimate form** (demo only — submitting shows a success state, nothing is sent)
- Reviews, 3-step process, FAQ accordion, final CTA band
- **Dynamics** — staggered scroll reveals (respects `prefers-reduced-motion`), card hover zoom, skewed trust band, slanted section edges, ghost background typography
- Fully responsive; tablet and mobile get a hamburger nav (the header call button stays visible on tablet)

## Design

- **Palette**: monochrome ink `#111111` / silver `#a3a3a3` sampled from the logo, with a deep lawn-green accent (`#15803d`) for CTAs and highlights — all managed as CSS custom properties in `css/style.css`
- **Type**: [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) (display) + [Inter](https://fonts.google.com/specimen/Inter) (body) via Google Fonts
- **Photos**: free stock from [Pexels](https://www.pexels.com), stored locally in `img/`
- **Logo**: `img/logo-crop-ink.png` / `logo-crop-white.png` are cropped from the client's original logo files to remove the real phone number baked into the artwork (originals at https://cssepticservices.pages.dev/logo/)

## Project structure

```
index.html              The entire page
css/style.css           All styles (palette tokens at the top)
js/main.js              Mobile nav, demo form, scroll reveals
img/                    Logos + photos
tests/homepage.spec.js  Playwright E2E tests
playwright.config.js    Test config (serves the site on :4173)
```

## Run locally

```bash
npm install
npx serve -l 4173 .
# open http://localhost:4173
```

## Tests

Playwright E2E tests cover the phone/CTA visibility, Google badge, all six service cards, trust signals, form success state, FAQ accordion, and the tablet/mobile hamburger nav.

```bash
npx playwright install chromium   # first time only
npx playwright test
```

Set the `SHOT_DIR` environment variable to also capture desktop/mobile screenshots during the run.

## Notes

- Nav links are in-page anchors only — this is a single-page site by design.
- The estimate form is intentionally non-functional; wire it to a backend or form service before launch.
