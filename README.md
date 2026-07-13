# Norex Media — Website

Built with Next.js 16 (App Router) + Tailwind CSS v4, following the Norex Media Master Brand Brief.

## Pages
- `/` — Home
- `/divisions` — Agency & Media, Tech & AI, Academy
- `/about` — Vision, mission, values, voice, audiences
- `/contact` — Contact form (UI only — wire `handleSubmit` in `app/contact/page.tsx` to a real backend like Formspree, Resend, or a Next.js API route)

## Run locally
```
npm install
npm run dev
```
Visit http://localhost:3000

## Deploy (fastest: Vercel)
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → import the repo
3. Deploy — no config needed, it's a standard Next.js app

## Brand tokens
All colors and fonts live in `app/globals.css`:
- Plum-Black `#14101A`, Norex Plum `#4B1C46`, Plum Accent `#6E2C64`,
  Gold `#B8893B`, Champagne `#E4C878`, Ivory `#F5EFE6`, Ink `#2C2630`
- Display font: Clash Display (Fontshare) · Body font: General Sans (Fontshare)
- Loaded via `<link>` in `app/layout.tsx` — swap for your final licensed fonts once
  the brand developer locks the type pairing.

## Logo
`app/components/KeyMark.tsx` is a placeholder geometric "key" mark (angular linework,
per the brief's iconography direction) plus a text wordmark. Swap in the real logo files
once designed — same component, same call sites.

## Next steps once real assets land
- Replace `KeyMark`/`Wordmark` with final logo files (svg/png, + favicon)
- Wire the contact form to a backend
- Add real case-study content/images where placeholders exist
