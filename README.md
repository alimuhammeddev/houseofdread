# House of Needles / House of Dreads

Website redesign proposal for a body piercing, small tattoo and dreadlock studio on the 2nd floor of Broadway Beauty Clinic, 37 Broadway, Peterborough.

Built with Next.js (App Router, Cache Components), TypeScript, Tailwind CSS v4, Motion and Lucide icons. Every page is prerendered as static HTML.

## Running it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm start
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain before deploying, so canonical URLs, the sitemap and structured data are correct.

## Where things live

| What | File |
| --- | --- |
| Business facts: phone, address, opening hours, social links | `lib/site.ts` |
| Prices, services, studio standards, FAQs, testimonial | `lib/content.ts` |
| Photo manifest (sizes and alt text) | `lib/images.ts` |
| Photographs (large and `sm/` 720px copies) | `public/images/` |

All content and photographs come from the studio's original website. Prices were transcribed from its price-list graphic. One portfolio photo could not be retrieved, because Wix returns "forbidden" for it.

## Proposal notes

Content that needs the owner's confirmation before launch is marked on the page with a dashed **Proposal note** box:

- the daith VNS session,
- the reworded piercing aftercare and age-policy answers,
- the dreadlock hair-damage answer,
- the privacy policy wording.

Once these are reviewed, set `showProposalNotes: false` in `lib/site.ts` to hide every note.

## Appointment enquiries

There is no booking system or mail server. The enquiry form checks the visitor's details and composes a message. The visitor then sends it by WhatsApp or text message, copies it, or calls. Nothing is submitted automatically.
