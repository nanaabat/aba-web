# Aba Web

Corporate website for Aba HQ, Inc. — **A good creation should enable other creations.**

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

Logo files are in `public/brand/`: `aba-logo-original.png` (Nana's original horizon image, untouched), `aba-mark-*.webp` / `aba-mark-256.png` / `aba-mark-512.png` (centered crops of it used as the mark), and `wordmark.svg`. Favicons, `apple-touch-icon.png`, `icon-192/512.png` and `og.png` in `public/` are crops of the same image.


## Structure

Aba is a single page centered on its thesis (`app/page.tsx`): founding belief, mission, what we believe, principle, and a contact form. `/research`, `/work`, `/about` and `/careers` redirect to `/` with 308 (`next.config.mjs`). Messages go to the private `/admin` page.
