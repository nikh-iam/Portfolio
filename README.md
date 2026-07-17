# Nikhil A Mathew Portfolio

Systems in Motion is a Next.js portfolio for Nikhil A Mathew, focused on systems engineering, secure data movement, backend workflows, and technical case studies.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Motion for restrained route and section interaction
- Resend for the contact API

## Prerequisites

- Node.js 22 recommended
- npm
- A Resend API key for contact form delivery

## Environment

Create `.env.local` from `.env.example`.

```bash
RESEND_API_KEY=your_resend_api_key_here
RECIPIENT_EMAIL=you@example.com
NEXT_PUBLIC_SITE_URL=http://localhost:4028
```

For production, set `NEXT_PUBLIC_SITE_URL` to the deployed origin, for example:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Do not commit real secrets.

## Development

```bash
npm install
npm run dev
```

The development server runs on:

```text
http://localhost:4028
```

## Validation

```bash
npm run type-check
npm run lint
npm run build
```

## Production Start

Build first, then start the production server:

```bash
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

## Deployment

Vercel is the simplest target for this app. Standard Node hosting is also supported with `npm run build` and `npm run start`.

Required production variables:

- `RESEND_API_KEY`
- `RECIPIENT_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

After deployment, verify:

- Homepage renders without console errors.
- `/archive` lists all systems.
- Every `/work/[slug]` route loads.
- Invalid project routes return the designed 404 page.
- `/sitemap.xml` uses the production domain.
- `/robots.txt` points to the production sitemap.
- Contact form rejects invalid input and sends with valid Resend configuration.
- Canonical metadata uses the production domain.

More detail lives in `docs/deployment.md`.
