# Himanshu Dadhich, portfolio

React, TypeScript, Vite and Tailwind. Netlify builds it with `npm run build`.

```bash
npm install && npm run dev
```

## Where to change things

| To change | Edit |
| --- | --- |
| WhatsApp number, email, Calendly and social links | `src/data/site.ts` |
| Videos and collections | `src/data/videos.ts` |
| The five offers, prices and FAQ | `src/data/offers.ts` |
| Creative Lab weeks, facts and application email | `src/data/lab.ts` |

A new video needs two stills named after its YouTube ID: `public/assets/videos/ID.webp`
(800 × 450) and `public/assets/strip/ID.webp` (160 × 90).

## Links you can send

- `/?video=YOUTUBE_ID` opens a video
- `/?series=brand#work` opens a collection
- `/offers/audit`, `/offers/sprint`, `/offers/starter`, `/offers/growth`, `/offers/creators`
- `/creative-lab` is the cohort page
