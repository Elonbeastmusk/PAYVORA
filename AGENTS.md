# PAYVORA

Mobile-first fintech SPA (React 18, TypeScript, Vite, Tailwind CSS 4 with `tailwind.config.ts`, React Router 6). Frontend only; deployed to Vercel (`vercel.json`). Use pnpm.

The supplied light and dark designs are the specification. Do not redesign screens.

## Structure

```
client/
  App.tsx          routes and entry
  global.css       theme tokens (light on :root, dark on .dark) and aurora backgrounds
  components/      layout (frame, status bar, nav, headers), ui primitives, icons, QR artwork
  context/         theme, toast and notification state
  pages/           one file per screen group
  data/mock.ts     demo data
  services/api.ts  backend integration points; money movement rejects until implemented
  hooks/, lib/     view state, formatting, validation, tests
```

## Commands

`pnpm dev`, `pnpm typecheck`, `pnpm test`, `pnpm build` (output in `dist/spa`).

## Review helpers

`/?hold` pins the splash; `?state=loading` or `?state=empty` on `/home` and `/wallet`; `/onboarding?slide=2`.
