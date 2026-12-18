# Ken Reibman

[kenreibman.com](https://kenreibman.com) is a one-page introduction to Ken and why he founded [Kenstera](https://kenstera.com). All three homepage links lead to Kenstera. Contact details and social profiles appear only in the structured data.

## Development

Use Node.js 22 or newer and npm. Run `npm ci` and `npm run dev`, then open http://localhost:3000. No environment variables are required. The build fetches Plus Jakarta Sans via `next/font/google` and serves it locally.

The site uses the Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. Next.js prerenders the homepage, 404, sitemap and robots file. Use a Next.js-compatible host for the www redirect and security headers.

## Editing

- Edit the introduction, SVG wordmark, founding story and footer in `app/page.tsx`. The wordmark dimensions fit the letters in Ken’s name at weight 800.
- The sticky header lives in `components/Header.tsx`. Shared typography, spacing and the 992px breakpoint live in `app/globals.css`.
- The name and destination URL live in `lib/profile.ts`. Update metadata and structured data in `app/layout.tsx`, `lib/seo.ts` and `lib/schema.ts`. The social card is `public/og.jpg` (1200 × 630).

## Verification

Run `npx tsc --noEmit`, `npm run lint`, `npm run build` and `npm run start`. See [HANDOFF.md](./HANDOFF.md) for the visual and routing checks.
