# Nikhil A Mathew Portfolio

Systems in Motion is a portfolio for Nikhil A Mathew, a software engineer focused on secure backend systems, healthcare workflows, medical imaging infrastructure, cloud platforms, and applied computer vision.

The site is built as a vertically scrolling editorial portfolio with selected systems, detailed case studies, a compact technology archive, and restrained interaction for desktop users. It remains readable with reduced motion, touch input, or JavaScript motion unavailable.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS with shared CSS token files
- Motion for route, reveal, and SVG path choreography
- Lenis for full-motion desktop smooth scrolling
- Resend for the contact API

## Local Development

```bash
npm install
npm run dev
```

The development server runs at:

```text
http://localhost:4028
```

## Environment

Create `.env.local` from `.env.example`.

```bash
RESEND_API_KEY=your_resend_api_key_here
RECIPIENT_EMAIL=you@example.com
NEXT_PUBLIC_SITE_URL=http://localhost:4028
```

For production, set `NEXT_PUBLIC_SITE_URL` to the deployed origin:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Do not commit real secrets.

## Commands

```bash
npm run type-check
npm run lint
npm run build
npm run start
```

## Routes

- `/`
- `/archive`
- `/work/[slug]`
- `/api/contact`
- `/sitemap.xml`
- `/robots.txt`

Legacy redirect routes:

- `/works` -> `/#work`
- `/skills` -> `/#capabilities`
- `/contact` -> `/#contact`

## Motion And Accessibility

The enhanced interaction layer is desktop-only and respects `prefers-reduced-motion`. Touch and reduced-motion users receive static content, native scrolling, and the same semantic information.

Motion is limited to:

- custom desktop cursor states
- masked headline reveals
- fluid grid attraction
- technology LogoLoop movement
- project-cover SVG path drawing
- restrained route transitions

## Contact Form

The contact form submits to `/api/contact` and uses Resend on the server. It validates content type, JSON payloads, required fields, length limits, email format, and a honeypot field. Configure `RESEND_API_KEY` and `RECIPIENT_EMAIL` before testing successful delivery.

## Repository Structure

```text
src/app/             App Router routes and API handlers
src/components/      Layout, homepage, work, motion, and UI components
src/data/            Typed portfolio content
src/hooks/           Motion, pointer, and active-section hooks
src/lib/             Shared utilities, motion config, SEO, and field math
src/styles/          Tokens, grid, typography, and motion CSS
public/assets/       Portfolio media used by the app
docs/deployment.md   Deployment and post-release checks
```

## Deployment

Vercel is the simplest target. Standard Node hosting is also supported with `npm run build` and `npm run start`.

Before release, verify:

- `/`, `/archive`, and every `/work/[slug]` route render.
- Invalid work routes return the designed 404.
- Legacy routes redirect to homepage anchors.
- `/sitemap.xml` and `/robots.txt` use the production domain.
- Contact form validation and delivery behave as expected.
- Keyboard navigation, focus states, mobile menu, and reduced motion work.

More detail lives in `docs/deployment.md`.
