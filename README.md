# Aba Web

Corporate website for Aba HQ, Inc.: **A good creation should enable other creations.**

## Local development

```bash
npm install
npm run dev
```

## Deployment

Connect this repository to a Vercel project. Set `abaxvi.com` as the production domain after verifying DNS and deployment.

Built with Next.js App Router, TypeScript and CSS. Content and product links can be updated in `app/`.

## Contact form and admin

The homepage contact form posts to `/api/contact`. Messages are stored in Redis (Upstash REST API) and shown at `/admin`, which is password protected and excluded from search engines.

Environment variables (see `.env.example`):

- `KV_REST_API_URL`, `KV_REST_API_TOKEN`: set automatically by the Vercel Marketplace "Upstash for Redis" integration.
- `ADMIN_PASSWORD`: 10+ characters, used to sign in at `/admin`.

Without them the form shows a friendly "not accepting messages" notice and `/admin` explains what is missing. Spam protection: honeypot field, a minimum fill time, and a per-IP rate limit (5 messages per hour). Admin sign-in is rate limited to 10 attempts per 15 minutes.

## Brand

Logo files are in `public/brand/`: `aba-logo-original.png` is Nana's glow image, untouched, and it is the logo: the whole square composition (dark field, sphere, light breaking over its edge, halo). On the site it sits on the light page as a contained rounded tile, like an app icon: `aba-tile-*.png` are a square crop of her image with no pixel changes (radius 22.5%). `wordmark-*.svg` is the lowercase aba wordmark (after Nana's reference: heavy and tight, b ascender at a normal letter height; Inter Black outlines condensed and reworked); `lockup-*.svg` is the tile beside the wordmark. Favicons and app icons are the same crop of her image. Earlier cutout glow masks (`aba-glow-*`) are kept for reference. Full exports, including a white-background light-world version, live outside the repo in brand-output.


## Structure

Aba is a single page centered on its thesis (`app/page.tsx`): founding belief, mission, what we believe, principle, and a contact form. `/research`, `/work`, `/about` and `/careers` redirect to `/` with 308 (`next.config.mjs`). Messages go to the private `/admin` page.
