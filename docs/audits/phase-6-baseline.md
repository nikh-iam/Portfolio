# Phase 6 Baseline Audit

Date: 2026-07-17
Branch at baseline: feat/final-polish-deployment
Baseline commit: 9d4d58c feat: build engineering case study system

## Build And Bundle Baseline

Measured with `npm run build` on Windows PowerShell in the local workspace.

- Production build duration: 23.99 seconds
- Homepage first-load JS: 179 kB
- Archive first-load JS: 110 kB
- Representative project route first-load JS: 166 kB
- Shared first-load JS: 106 kB
- Largest shared chunks:
  - `chunks/4bd1b696-d083bc6f74f2228a.js`: 53 kB
  - `chunks/517-d91e64bfcbaacb93.js`: 50.6 kB
  - Other shared chunks: 2.07 kB

## Baseline Route List

From the build output:

- `/`
- `/_not-found`
- `/api/contact`
- `/archive`
- `/contact`
- `/robots.txt`
- `/sitemap.xml`
- `/skills`
- `/work/[slug]`
  - `/work/medical-imaging-infrastructure-blueprint`
  - `/work/automation-workflow-console`
  - `/work/secure-threat-detection-workflow`
  - `/work/computer-vision-detection-pipeline`
  - `/work/resource-operations-dashboard`
  - `/work/healthcare-operations-platform`
- `/works`

## Current Metadata And Canonical Behavior

- `src/app/layout.tsx` uses `process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'` for `metadataBase`.
- Project pages define relative canonical URLs such as `/work/[slug]`.
- `sitemap.ts` currently uses `NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'`.
- `robots.ts` currently uses `NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'`.
- Local Phase 5 browser checks saw project canonical URLs resolving to the local configured metadata base.

## Current Client Component Boundaries

Files marked with `"use client"` at baseline:

- `src/app/not-found.tsx`
- `src/components/layout/MobileMenu.tsx`
- `src/app/contact/components/ContactForm.tsx`
- `src/components/layout/ActiveHeaderNav.tsx`
- `src/components/ui/AppIcon.tsx`
- `src/components/ui/AppImage.tsx`
- `src/components/work/ArchitectureDiagram.tsx`
- `src/components/motion/ParallaxMedia.tsx`
- `src/components/motion/Reveal.tsx`
- `src/components/home/CapabilityMatrixClient.tsx`
- `src/components/home/SystemMapDiagram.tsx`

## Current Image Assets

Largest public raster assets:

- `public/assets/images/nikhil.png`: 752,394 bytes
- `public/assets/images/nikhil_2.jpeg`: 306,766 bytes
- `public/assets/images/app_logo.png`: 235,382 bytes
- `public/assets/images/no_image.png`: 20,735 bytes

## Current Accessibility Findings

Repository-level findings before modification:

- `not-found.tsx` is a client component only to call router/back actions.
- No visible skip link was present in the root layout.
- Contact form has labels and an `aria-live` status area, but server validation is minimal and there is no honeypot field.
- Phase 5 browser checks confirmed one `h1`, no horizontal overflow, no console errors, and reduced-motion architecture output for the representative project page.

## Lighthouse Baseline

Not available at this point. Lighthouse is not installed as a project dependency, and no current report exists in the repository.
