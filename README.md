# Salah Yasser — Portfolio

Static, mobile-first portfolio built with [Astro](https://astro.build). No backend, minimal JavaScript, content in static HTML.

## Run locally
```bash
npm install
npm run dev                              # production content only
PUBLIC_SHOW_PENDING=true npm run dev     # preview: also shows projects awaiting approval
npm run build                            # outputs ./dist
```

## Update content
All user-facing text lives in `src/data/` — pages and components only render it. Edit the data, never the `.astro` files, for copy changes.

- **Profile, experience, skills:** `src/data/site.ts` (`site`, `experience`, `education`, `skills`)
- **Every UI string** (hero, section titles, CTAs, nav, footer, case-study labels, 404): `copy` in `src/data/site.ts`
- **Projects:** `src/data/projects.ts`. Each project has:
  - `approval`: `'approved'` ships to production; `'pending'` only appears in preview builds.
  - `caseStudy: true` + `sections` → gets its own page at `/projects/<slug>/`. Otherwise it shows as a compact card.
  - `role` is the short line on the homepage card and the case-study **Role** box; `sections.roleDetail` is the longer **My role** paragraph — keep them telling the same story.
  - `heroShot`: which screenshot appears in the homepage hero (default 0).
  - `displayShotOrder`: optional visual order for the card and case-study lead; the screenshot gallery keeps store order.
  - `screenshots`: put images in `public/images/projects/<slug>/` and add `src`, `alt`, `caption`.
  - `tabletScreenshots`: optional iPad listing images, shown in their own gallery and included in application metadata.
  - `screenshotsNote`: optional per-project source/status note when artwork is not yet public on the store.
- **CV download:** add the PDF to `public/cv/` and set `cvPath` in `site.ts` (keep it `null` until a public CV without the phone number is ready).

## Deploy (GitHub Pages)
1. Push this folder to a public GitHub repo. For the root URL `https://salahyasser.github.io/`, name the repo `SalahYasser.github.io`.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`.
4. If you use a different repo name or a custom domain, update `site` in `astro.config.mjs` (and add `base` for a project repo).

## Content status (updated 29 Nov 2026)
- Al-Burda, FLEXI, El Madrasah and Makkah College: live on the App Store and Google Play. FLEXI uses the approved six-image iPhone and six-image iPad App Store sets in separate galleries. El Madrasah uses its four public iPad App Store screenshots in a separate gallery; Makkah College uses its current App Store screenshots.
- Train&Sync: Salah's own product, live on the App Store for iPhone. Android is in closed testing. Its six English iPad listing images were supplied by Salah on 29 Nov 2026 after submission to Apple and remain under review; the separate iPad gallery does not imply an approved iPad release. The case study describes only verified released features.
- PersonaRise and RFMS: compact cards marked On TestFlight. RFMS is described as a team project because its employer attribution and Salah's detailed role have not been verified.
- BDC approval confirmed by Salah for El Madrasah.
- Phone number intentionally omitted. Run PageSpeed Insights on the live URL after deploying.

## Verification sources and display decisions (updated 29 Nov 2026)
- [El Madrasah on the App Store](https://apps.apple.com/eg/app/%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D8%A9-el-madrasah/id6755660500): four public iPad listing screenshots, verified on 29 Nov 2026. The iPad gallery keeps Apple's order: parent dashboard, add child, notifications, teacher notes. The existing phone gallery and lead images stay in place.
- [Makkah College on the App Store](https://apps.apple.com/eg/app/makkah-college/id6813632607): live iOS listing and six official listing screenshots. Its welcome screen leads the portfolio card, with courses on the right; the gallery keeps Apple's listing order.
- [FLEXI on the App Store](https://apps.apple.com/eg/app/id6805243501) and [Google Play](https://play.google.com/store/apps/details?id=com.flexi.hr): confirm the store links. Salah supplied the approved App Store iPhone and iPad listing artwork on 28 Nov 2026. The galleries follow each six-image listing order; the first two iPhone images lead the card and case study. `npm run images` builds responsive variants; `node scripts/flexi-share-images.mjs` builds the versioned English and Arabic posters from the approved phone and tablet artwork while preserving the existing poster typography.
- [Train&Sync on the App Store](https://apps.apple.com/eg/app/train-sync/id6834534014) and [its README](https://github.com/SalahYasser/training_sync): describe the released product and six iPhone listing screenshots. Salah supplied six iPad listing images in `Desktop/TrainSync iPad Screenshots - English - 2026-11-29/final/`, in Apple's submitted order: Today, recorded sets, workout comparison, routine builder, exercise library, training-day plan. The source PNGs were converted to lossless WebP, with responsive variants generated by the existing image pipeline. The same gallery component used by El Madrasah and FLEXI displays them without changing the homepage hero. The gallery note distinguishes the public iPhone listing from the iPad set awaiting Apple review. This follows the existing `srcset`/`sizes` approach documented by [Astro](https://docs.astro.build/en/guides/images/) and [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img). Android closed-testing status was supplied by Salah. Unreleased development features are excluded from the case study.
- [RFMS repository](https://github.com/Abdullah-mamdouh/rfms-mobile): app purpose and Flutter stack; its TestFlight status was supplied by Salah. The card uses neutral team-project attribution until an exact role or employer is verified.
- The homepage hero uses the approved App Store artwork for Al-Burda, Train&Sync and FLEXI, in that fixed order. Train&Sync's Today screen leads the center position, while FLEXI's employee overview shows its updated visual identity on the right. Three overlapping CSS layers keep the product screens visible; responsive image `sizes` follows their actual widths, and reduced-motion users see a static composition.
- Homepage social previews use versioned, 1200×630 PNG posters in English and Arabic, generated from the original App Store screenshots with `node scripts/home-share-images.mjs`. The Open Graph and Twitter image tags point to the new filenames; changing the image URL avoids stale image caches. LinkedIn may still cache the page URL itself, so refresh it with [Post Inspector](https://www.linkedin.com/help/linkedin/answer/a6269011) after publishing. Metadata follows the [Open Graph protocol](https://ogp.me/).
