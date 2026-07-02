# Oppenhaus — Auth & Payments Setup

The app now has real authentication (Supabase) and payments (Paystack).
It runs fine with none of this configured (accounts/payments just show a
"not configured" message), and lights up feature-by-feature as you add keys.

## 1. Supabase (accounts + database)

1. Create a project at supabase.com (name: `oppenhaus`).
2. **Run the schema**: Dashboard → SQL Editor → New query → paste the contents
   of `supabase/schema.sql` → Run. This creates `profiles`, `subscriptions`,
   `expert_applications` and `introduction_requests` with row-level security.
3. **Auth settings**: Dashboard → Authentication → URL Configuration →
   - Site URL: `https://oppenhaus.com`
   - Redirect URLs: add `https://oppenhaus.com/auth/callback`
     (and `http://localhost:3000/auth/callback` for local dev).
4. *(Optional — Google sign-in)*: Authentication → Providers → Google →
   follow Supabase's instructions to create Google OAuth credentials and
   enable the provider. Email/password works without this.

## 2. Paystack (subscriptions)

1. Create an account at paystack.com — Test Mode works immediately.
2. *(Recommended)* Create two Plans: Dashboard → Products/Plans →
   - "Premium Access" — $9.99 (or KES equivalent) monthly
   - "Expert Listing" — $23.99 (or KES equivalent) monthly
   Copy each plan code (`PLN_…`). With plan codes set, charges are recurring
   subscriptions; without them the checkout falls back to a one-off charge.
3. **Webhook**: Settings → API Keys & Webhooks → Webhook URL:
   `https://oppenhaus.com/api/paystack/webhook`

## 3. Vercel environment variables

Project → Settings → Environment Variables (tick Production + Preview):

| Key | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service_role key (secret) |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key (`pk_test_…` / `pk_live_…`) |
| `PAYSTACK_SECRET_KEY` | Paystack secret key (`sk_test_…` / `sk_live_…`) |
| `PAYSTACK_PLAN_SEEKER` | *(optional)* Paystack plan code for $9.99 plan |
| `PAYSTACK_PLAN_EXPERT` | *(optional)* Paystack plan code for $23.99 plan |

Redeploy after saving the variables.

## 4. Test it (Paystack test mode)

1. Sign up at `/for-you` (email + password, or Google if configured).
2. Go to `/directory` — you see 5 experts, then the paywall (enforced by the
   server via `/api/experts`, not just the UI).
3. Click Subscribe → Paystack hosted checkout → test card
   `4084 0840 8408 4081`, any future expiry, CVV `408`, PIN `0000`, OTP `123456`.
4. You're redirected back, the payment is verified, your `subscriptions` row
   is created, and the directory unlocks.
5. Expert applications (`/be-an-expert`) and introduction requests
   (`/request` and profile pages) are saved to the database — view them in
   Supabase → Table Editor.

## Going live

Complete Paystack business verification, switch the two Paystack env vars to
the live keys, recreate the plans in live mode (update the plan codes), and
update the webhook URL in live mode settings. Everything else stays the same.
