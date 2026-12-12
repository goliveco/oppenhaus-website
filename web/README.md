# oppenhaus.com

The Oppenhaus website. Astro (static), content in Sanity, hosted on Vercel.

## Where things live

| What | Where |
|---|---|
| Edit spaces, Magazine stories, phone numbers, hero text | https://oppenhaus.sanity.studio (Sanity project `8qtwgpk4`, dataset `production`) |
| Bookings and availability | https://oppenhaus-stays.vercel.app (separate app) |
| This code | `src/` |

## Addresses

- Each space has its own one-word address: `oppenhaus.com/altura`. Set it in the Studio's **Web address** field.
  These words are reserved and can't be used for a space: stays, magazine, corporate, rates, our-story, partners.
- Categories: `/stays/<setting>` (city, lakes-countryside, beach, safari, mountain) and `/stays/<experience>`.
- Stories: `/magazine/<slug>`.

## Running it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs dist/
```

If Sanity can't be reached, the build uses the bundled copy in `src/data/fallback.ts`.
Set `SANITY_OFFLINE=1` to force that.

## Environment variables (Vercel)

| Name | Value |
|---|---|
| `PUBLIC_SANITY_PROJECT_ID` | `8qtwgpk4` |
| `PUBLIC_SANITY_DATASET` | `production` |
| `PUBLIC_BOOKING_URL` | `https://oppenhaus-stays.vercel.app` |

The dataset is public (website content only), so no Sanity token is needed. Never commit tokens.

## Publishing changes from the Studio

The site is static, so it rebuilds to show Studio edits. Add a Vercel Deploy Hook and point a
Sanity webhook (on create/update/delete of `property`, `magazinePost`, `siteSettings`) at it.

## To do before launch

- Replace placeholder photo blocks with Altura photos (upload in the Studio: Main photo + Gallery).
- `public/hero.mp4` is stock footage: confirm its licence or replace with Oppenhaus footage.
- Point oppenhaus.com DNS at Vercel.

## Guest accounts and partner bookings

- Every booking click (`data-book` links) asks the guest to sign in first: Google or an email link (Supabase Auth). The click is logged in `leads`, then the guest goes on to book.
- **Owned spaces** (Altura): guests go to the Oppenhaus booking site.
- **Partner spaces**: set "Who takes the booking" to Partner in the Studio and add the partner's booking link. Guests go to that link with `?utm_source=oppenhaus&ref=oppenhaus`; the partner responds and closes. Guest details are not sent to partners.
- Accounts switch on when `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` are set in Vercel. Until then, booking links work without sign-in.
- Database setup: run `supabase/migrations/20261212_guest_accounts_and_leads.sql` once.
- In Supabase Auth: enable Google (client ID + secret from Google Cloud), set Site URL to `https://oppenhaus.com` and add redirect URLs `https://oppenhaus.com/account` and `https://www.oppenhaus.com/account`.
