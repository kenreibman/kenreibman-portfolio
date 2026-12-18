# Ken Reibman

A one-page portfolio for [kenreibman.com](https://kenreibman.com). Built with the Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. The page, custom 404, sitemap and robots file are generated at build time. Email and phone links open the visitor’s own apps.

## Development

Use Node.js 22 or newer and npm. Run `npm ci`, then `npm run dev` for Turbopack development at http://localhost:3000. No environment variables are required. The production build fetches Geist, Geist Mono and Source Serif 4 through `next/font/google`.

## Verification

Run `npx tsc --noEmit`, `npm run lint`, `npm run build`, then `npm run start`. Use a Next.js-compatible host for the www redirect, response headers and image optimization.

## Editing

- Edit the sections in `app/page.tsx` and the projects in `components/SelectedWork.tsx`.
- Keep contact details and profile links in `lib/profile.ts`. Site metadata and structured data live in `app/layout.tsx`, `lib/seo.ts` and `lib/schema.ts`.
- See [HANDOFF.md](./HANDOFF.md) for the illustration slots and social preview. Keep image dimensions and alt text in sync when replacing them.
