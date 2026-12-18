## Goal

Rebuild Ken Reibman’s personal site at kenreibman.com with Kenstera’s editorial design system. Keep the live GitHub Pages site unchanged.

## Decisions

- Use Next.js 16 App Router with static rendering, Tailwind 4 and direct email and phone links. The www redirect and response headers require a Next.js-compatible host.
- Keep the portrait from the original About Me section and the KR monogram. The former site only identifies TheDavidImage and TheTickSuit as partners, so their cards make no claims about services or results.

## Done

The seven-section page, 404, profile metadata, JSON-LD, sitemap, robots, icons and project assets are on the local `nextjs-rebuild` branch. TypeScript, lint, production build, curl checks and the legacy-name scan passed. The local server is stopped.

## Not done yet

The branch has **not been pushed**. Master and GitHub Pages settings are unchanged. Replace these placeholders with the final artwork and update alt text in `app/page.tsx` and `lib/seo.ts` to match.

- `public/images/art/hero.webp` uses Kenstera’s hero. Replace with a golden-hour NYC studio desk, 1600 × 900.
- `public/images/art/motorcycle.webp` uses the street scene from injury.webp. Replace with a rider on a white, blue and red superbike at dusk, 1200 × 1500.
- `public/images/art/travel.webp` uses the same street scene. Replace with a travel illustration, 1200 × 1500.
- `public/og.jpg` is a navy type-only card, 1200 × 630.

The drawer, focus handling and reduced motion were reviewed in code only. Review the first-person copy and check the final art on mobile and desktop before launch.

## How to check it

Run `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build` and `npm run start`. Check `/`, `/robots.txt`, `/sitemap.xml` and a missing path at localhost:3000. Test menu keyboard navigation, Escape, theme changes on scroll and reduced motion. Stop with Ctrl+C.

## Last updated by

Codex, 2026-12-17
