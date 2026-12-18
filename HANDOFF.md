## Goal

Introduce Ken Reibman and explain why he founded Kenstera on one quiet, type-led page.

## Decisions

Follow [Baarro](https://baarro.com/en/) for the fluid grid, first-screen layout and blue dot. Use the requested intro type sizes and a fitted Plus Jakarta Sans wordmark. Keep the header height reserved during scroll. Every homepage link leads to Kenstera. Contact details remain in JSON-LD.

## Done

Rebuilt the homepage and 404, removed the old sections and their assets, refreshed dependencies and metadata, and generated a 1200 × 630 social card. TypeScript, lint, build, production HTML and responsive checks passed. The local production server is stopped.

## Not done yet

No push or deployment. Review the npm audit findings for Next.js, PostCSS and sharp before release. The requested Next.js 16.2 version is unchanged.

## How to check it

Run `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` and `npm run start`. At localhost:3000, check the wordmark at 390px and 1440px, the three Kenstera links and the desktop header with reduced motion on and off. Check `/og.jpg`, `/robots.txt`, `/sitemap.xml` and a missing path. Stop with Ctrl+C.

## Last updated by

Codex, 2026-12-18
