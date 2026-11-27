# Dr Y Nazeer General Practitioner — Website (Version 1)

Public website for **Dr Y Nazeer, MBBS, Dip PEC (SA)** — General Practitioner, 32 Haven Side, Durban.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. There is **no database** and no patient-management backend in Version 1.

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, welcome, services, why choose us, meet the doctor, approach, booking, medical aids, map, CTA |
| `/about` | About Dr Nazeer (photo, qualifications, approach, values, editable biography) |
| `/services` | The five services from the practice signage, each with Book / Enquire / Call |
| `/blog`, `/blog/[slug]` | Health education: featured article, categories, search, reading time, share links, related articles |
| `/contact` | Details, hours, contact form, Google Map, Get Directions |
| `/book-now` | Navitas patient portal launcher + interactive **DEMO ONLY** booking walkthrough |
| `/privacy-policy`, `/terms` | POPIA privacy notice and terms |

Also: floating WhatsApp button, `sitemap.xml`, `robots.txt`, MedicalClinic + Physician JSON-LD, Open Graph image, security headers.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node.js 18.18+ (20+ recommended).

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Live URL, e.g. `https://www.drynazeer.co.za` — used for canonical URLs, sitemap and OG tags |
| `NEXT_PUBLIC_NAVITAS_PORTAL_URL` | For online booking | Official Navitas booking URL for the practice |
| `NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME` | No (default `false`) | `true` only if Navitas confirms the portal may be embedded |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | No | Google Maps Embed API key. Without it a keyless embed is used |
| `RESEND_API_KEY` | For contact form | Resend API key (server-side only) |
| `CONTACT_TO_EMAIL` | For contact form | Inbox that receives enquiries (comma-separate several) |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender, e.g. `Dr Y Nazeer Website <website@drynazeer.co.za>` |

Never commit `.env.local`. Only `NEXT_PUBLIC_*` values reach the browser.

## Navitas integration

1. Ask the practice / Navitas for the **official patient booking portal URL**.
2. Set `NEXT_PUBLIC_NAVITAS_PORTAL_URL` in Vercel and redeploy. The **Launch Patient Portal** button opens it securely in a new tab.
3. Only if Navitas confirms embedding is supported, set `NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME=true` to show it inside the page as well.
4. Until the URL is set, the page shows WhatsApp and phone booking instead (no dead buttons).

The demo on `/book-now` (`src/components/BookingDemo.tsx`) is separate from the real integration, uses fictional data, and never stores or sends anything. No Navitas API endpoints or credentials are assumed.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which validates input, applies a honeypot and simple rate limit, and sends an email through [Resend](https://resend.com):

1. Create a Resend account and verify the practice domain.
2. Create an API key and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
3. Redeploy. If not configured, the form shows a friendly error pointing users to the phone number.

The form asks users not to send medical information, and requires POPIA consent.

## Google Maps

The map and directions work with no key (keyless embed + `google.com/maps/dir` link). For the official Embed API: enable **Maps Embed API** in Google Cloud, create a key restricted to your domain, and set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY`. To adjust the pin, edit `site.address.full` in `src/lib/site.ts`.

## Editing content

- **Practice details** (phone, hours, address, WhatsApp message): `src/lib/site.ts`
- **Doctor photo**: save as `public/images/dr-nazeer.jpg` and set `doctorPhoto = "/images/dr-nazeer.jpg"` in `src/lib/site.ts`. Until then a branded placeholder shows.
- **Biography**: `additionalBiography` in `src/app/about/page.tsx` (add only confirmed facts)
- **Services**: `src/lib/services.ts` (only services confirmed by the practice)
- **Blog**: `src/content/posts.ts` — add an object to `posts`. Sample articles are marked `reviewed: false` and **must be reviewed by Dr Nazeer before publication** (HPCSA guidelines).
- **Weekend hours**: currently “Open — please call to confirm hours” until confirmed.
- **Logo**: `public/logo-mark.svg` and `src/components/Logo.tsx` are a vector redraw of the signage logo. Replace with the original artwork file if available.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** `regconline/drynazeer` (framework auto-detected as Next.js).
3. Add the environment variables above (Production + Preview).
4. Deploy, then add the custom domain under **Settings → Domains**. HTTPS is automatic.

## Compliance notes

- Information is taken only from the practice signage; no testimonials, outcomes or unverified credentials.
- Educational content carries a “not medical advice” notice and emergency numbers (10177 / 112).
- No ranking guarantees are made for SEO.
