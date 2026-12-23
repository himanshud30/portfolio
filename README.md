# Himanshu Dadhich, portfolio

React, TypeScript, Vite and Tailwind. Netlify builds it with `npm run build`.

```bash
yarn && yarn dev
```

## Where to change things

| To change | Edit |
| --- | --- |
| WhatsApp number, email, call times, booking link, skills, clients | `src/data/site.ts` |
| The five offers, prices and FAQ | `src/data/offers.ts` |
| Case studies | `src/data/work.ts` |
| A case study's cover drawing | `src/components/Cover.tsx` |
| The clips and captions in the hero | the `shots` list in `src/components/Edit.tsx` |

Set `booking.externalUrl` in `src/data/site.ts` to a Cal.com, Calendly or Google
appointment link and it replaces the built-in slot picker.

## Links you can send

- `/offers/audit`, `/offers/sprint`, `/offers/starter`, `/offers/growth`, `/offers/creators`
- `/?offer=audit#book` opens the booking form with that offer chosen
- `/book` goes straight to booking
