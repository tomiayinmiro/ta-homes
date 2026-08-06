# TA Homes

Marketing site for TA Homes (RC 1501943) — Next.js App Router, TypeScript, Tailwind CSS v4. Built from the v1.0 project brief.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's real vs. placeholder

Everything in the spec is built and clickable, but the site currently runs on **local demo data**, not live content:

- **Content** lives in [`lib/content/data/`](lib/content/data/) (5 demo properties, neighbourhood copy, settings, FAQs, 2 journal posts, legal boilerplate). It's shaped exactly like the Sanity schemas in [`sanity/schemas/`](sanity/schemas/), so swapping to live CMS data later doesn't touch any page or component.
- **Photography** is a styled placeholder (`components/placeholder-tile.tsx`) everywhere a real photo would go — galleries, floor plans, journal covers, the Instagram grid, the hero. No AI-generated photos were used (the image-generation account only had budget for 1–3 images, nowhere near the ~28 the site needs — see the conversation for the credit-check details). Swap-in is straightforward: each `ImageAsset` already carries the intended file path in `.src`, so replacing a `<PlaceholderTile />` with `<Image src={image.src} alt={image.alt} fill />` once a real file exists at that path is a one-line change per spot.
- **Testimonials** are intentionally empty — the "hide section if empty" behavior from the spec is real and tested, not stubbed out.
- **Contact form** posts to `app/api/contact/route.ts`, which validates and `console.log`s the enquiry. It does not send anywhere yet.

## Next steps before real launch

1. **Sanity.** Run `npx sanity init` (needs a free sanity.io account), point it at `sanity/schemas/`, and set `NEXT_PUBLIC_SANITY_PROJECT_ID` / `SANITY_DATASET` in `.env.local`. Then follow the comments at the top of `lib/content/index.ts` — each function has a GROQ query commented directly beneath it.
2. **Real photography.** 8–15 photos per property, 1 floor plan, optional video walkthroughs (unlisted YouTube). Upload through Sanity once it's connected; `Property.videoUrl` is already wired to render an embed the moment it's set — no video URL exists today, so that section stays hidden rather than showing a fake one.
3. **Deploy.** Push this repo to GitHub, import into Vercel (zero-config for Next.js), connect the custom domain.
4. **Formspree or similar.** Swap `app/api/contact/route.ts` for a real send (Formspree or a Sanity-backed submission) — see the comment at the top of that file.
5. **Fill in real business content:** current FX rate, FAQ answers, legal copy (privacy/terms are standard templates pending legal review), Instagram posts.
6. **Analytics.** `@vercel/analytics` is wired into `app/layout.tsx` — it activates automatically once deployed to Vercel.
7. **Lighthouse pass.** Not run in this environment (no Lighthouse CLI available) — run a real audit against the Vercel preview once deployed. Images are already served through `next/image` conventions (placeholder tiles today, real `<Image>` once photos land), semantic HTML and alt text are in place by construction.

## Project structure

- `app/` — routes, one folder per page in the sitemap
- `components/` — shared UI (Nav, Footer, PropertyCard, Gallery, FaqAccordion, InquiryForm, etc.)
- `lib/content/` — typed content layer + seed data (the CMS stand-in)
- `lib/` — `whatsapp.ts`, `currency.ts`, `youtube.ts` helpers
- `sanity/schemas/` — real Sanity schema definitions, not yet wired to a live project
