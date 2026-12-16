# Broadway Beauty Clinic — concept website

Bilingual (English / Polish) demonstration website for Broadway Beauty Clinic, 37 Broadway, Peterborough.
Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Motion (Framer Motion) and Lucide icons.

```bash
pnpm install
pnpm dev        # http://localhost:3000 → redirects to /en or /pl
pnpm build && pnpm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying. Canonical URLs, hreflang, the sitemap and structured data all use it.

## Routes

`/en` and `/pl` prefix every page: home, `/services`, `/gallery`, `/about`, `/contact`, `/privacy`.
`proxy.ts` sends bare URLs to the visitor's saved language (`NEXT_LOCALE` cookie, set by the switcher) or to their browser language.

## Updating content

| What | Where |
| --- | --- |
| All wording, both languages | `lib/i18n/dictionaries/en.ts` and `pl.ts`. `pl.ts` is type-checked against `en.ts`, so a missing translation fails the build. |
| Address, email, Facebook, map coordinates | `lib/site.ts` |
| Phone, WhatsApp, opening hours | `lib/site.ts`. They are `null` until confirmed and are not shown or put in structured data while `null`. |
| Photos | `lib/images.ts`. Change a `src` and keep its key. |
| Seasonal offer | `offers` in the dictionaries. It is currently labelled **Sample offer**. |
| Team profiles | `components/sections/TeamPlaceholder.tsx` (placeholder cards for now) |

## Demo content: what is not verified

- **Photography:** illustrative Unsplash stock images. None of it shows the clinic, its work or its clients. The site says so in the gallery and the footer.
- **Offers:** samples only, clearly labelled. No real discounts are stated.
- **Reviews:** none are shown. The section invites visitors to follow the clinic and leave a review on Facebook.
- **Express pedicure:** the exact treatment is still to be confirmed, and the services page says so.
- **Prices and durations:** not published anywhere. The site says "Contact us for details".
- **Enquiry form:** validates the input, then opens the visitor's email app with a pre-filled message to the clinic. Nothing is stored. It can later be connected to a booking system or a form backend.
- **Privacy policy:** a draft for the clinic to review.
