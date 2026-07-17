# Deployment Guide

## 1. Install

```bash
npm install
```

Use Node.js 22 when possible.

## 2. Configure Environment

Create `.env.local` for local work and configure the same variables in the production platform.

```bash
RESEND_API_KEY=your_resend_api_key_here
RECIPIENT_EMAIL=you@example.com
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

`RECIPIENT_EMAIL` is server-only and should replace the older `NEXT_PUBLIC_RECIPIENT_EMAIL` setting. The contact route still tolerates the older name as a migration fallback, but new deployments should use `RECIPIENT_EMAIL`.

## 3. Run Locally

```bash
npm run dev
```

Open `http://localhost:4028`.

## 4. Validate

```bash
npm run type-check
npm run lint
npm run build
```

## 5. Production Start

```bash
npm run build
npm run start
```

The production server starts on port `4028` by default.

## 6. Resend Setup

1. Create a Resend API key.
2. Add it as `RESEND_API_KEY`.
3. Add the destination mailbox as `RECIPIENT_EMAIL`.
4. Verify the sending domain in Resend before replacing the default `onboarding@resend.dev` sender.
5. Submit a test message after deployment.

The API validates JSON content type, trims values, validates email format, applies length limits, escapes HTML, and includes a honeypot field. Persistent rate limiting is not implemented because no KV or platform-native limiter is configured in this repository.

## 7. Domain And Canonical URLs

Set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

This value drives:

- `metadataBase`
- canonical URLs
- Open Graph URLs
- sitemap URLs
- robots sitemap location
- structured data URLs

Do not leave the production deployment on the local fallback URL.

## 8. Image Hosts

Remote image hosts are configured in `image-hosts.config.mjs` and consumed by `next.config.mjs`.

Review this list before adding new remote media. Prefer local sanitized assets or deterministic system covers for private project work.

## 9. Security Headers

Global headers are configured in `next.config.mjs`:

- Content-Security-Policy
- Referrer-Policy
- X-Content-Type-Options
- Permissions-Policy
- Strict-Transport-Security in production

Allowed external origins are intentionally minimal. The CSP allows inline scripts/styles required by Next.js and local rendering.

## 10. Post-Deployment Checks

- Visit `/`, `/archive`, and every `/work/[slug]` route.
- Check `/work/not-a-real-project` returns the designed 404.
- Verify `/works`, `/skills`, and `/contact` redirect to homepage anchors.
- Inspect `/sitemap.xml` and `/robots.txt`.
- Confirm canonical tags use the public domain.
- Submit invalid contact form values and confirm clear errors.
- Submit a valid contact form message only after Resend is configured.
- Test keyboard navigation and the mobile menu.
- Test `prefers-reduced-motion`.

## 11. Rollback

Use the deployment platform rollback for the last known-good build, or redeploy the previous Git commit.

Before rollback, note:

- failing route
- deployment URL
- commit hash
- relevant server logs
- whether contact delivery or rendering failed
