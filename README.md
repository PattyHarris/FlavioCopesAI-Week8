# For a Good Time

Vite + React storefront for a premium handcrafted clock and watch shop.

## Local Development

Install dependencies:

```bash
npm install
```

Start the app:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Playwright Show And Tell

This project includes a lightweight Playwright walkthrough that captures a shareable storefront story for Discord.

What it does:

- opens the homepage
- visits collections
- opens a product
- adds it to cart
- captures the cart and checkout screens
- visits the account page
- saves full-page screenshots into `show-and-tell/`
- records a browser video into `playwright-results/`
- waits for lazy-loaded images before each screenshot so full-page captures are more complete
- adds small pauses between steps so the recorded video feels more like a walkthrough

Install Playwright browsers:

```bash
npx playwright install chromium
```

Run against the live site:

```bash
npm run demo:storefront
```

Run the shorter Discord-friendly walkthrough:

```bash
npm run demo:discord
```

Export the latest Discord walkthrough video to MP4:

```bash
npm run export:discord:mp4
```

Export the latest Discord walkthrough video to GIF:

```bash
npm run export:discord:gif
```

Run against localhost instead:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:5173 npm run demo:storefront
```

Run headed if you want to watch it happen:

```bash
npm run demo:storefront:headed
```

If you want the export commands to work, install `ffmpeg` first:

```bash
brew install ffmpeg
```

Suggested Discord workflow:

1. Run `npm run demo:discord`
2. Review the captured video in `playwright-results/`
3. Export it with `npm run export:discord:mp4`
4. If Discord needs something lighter, also try `npm run export:discord:gif`
5. Find the converted file in `show-and-tell/exports/`

There are matching export commands for the longer walkthrough too:

```bash
npm run export:storefront:mp4
npm run export:storefront:gif
```

If the opening of the exported video still feels too blank, you can trim a little more from the front:

```bash
DEMO_TRIM_START_SECONDS=0.6 npm run export:discord:mp4
```

If you want the walkthrough itself to feel slower, rerun the Playwright demo after these updated scripts. The generated screenshots and recorded video will use the slower pacing automatically.

The main walkthrough spec lives at:

- [tests/storefront-show-and-tell.spec.ts](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/tests/storefront-show-and-tell.spec.ts)
- [tests/storefront-discord.spec.ts](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/tests/storefront-discord.spec.ts)

## What This Project Now Includes

- Vite + React storefront backed by Supabase products, collections, and product images
- OTP-based Supabase account sign-in on `/account`
- Admin flag and basic admin dashboard backed by `profiles`
- Stripe Checkout session creation through a separate Node API service
- Stripe webhook fulfillment that updates `orders` from `pending` to `paid`
- Resend-based order confirmation emails triggered from the webhook
- Render Blueprint deployment for both the static frontend and API service

## Frontend Environment Variables

Add these to your local `.env` and to your Render static site:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_ADMIN_EMAIL=you@example.com
VITE_API_BASE_URL=http://localhost:8787
```

Do not expose server-only secrets like `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` in the frontend.

## Backend Environment Variables

Add these to your local `.env` and to your Render API service:

```bash
FRONTEND_URL=https://for-a-good-time-frontend.onrender.com
ALLOWED_ORIGINS=http://localhost:5173,https://for-a-good-time-frontend.onrender.com
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...
STRIPE_CURRENCY=usd
RESEND_API_KEY=...
RESEND_FROM_EMAIL=For a Good Time <orders@yourdomain.com>
RESEND_REPLY_TO=hello@yourdomain.com
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

## Render Deployment

This project now deploys as two Render services:

- a static frontend for the Vite app
- a Node web service for Stripe checkout and webhooks

### Why

The app still builds to static assets in `dist/`, but Stripe Checkout and webhook fulfillment require a trusted server with Stripe and Supabase service-role secrets.

### Using `render.yaml`

This repo includes:

- [render.yaml](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/render.yaml)

Render uses this file through the Blueprint flow:

1. Push `render.yaml` to your Git branch
2. In Render, click `New` -> `Blueprint`
3. Connect this repository
4. Leave the Blueprint path as `render.yaml` unless you move the file
5. Review the static site settings
6. Enter values for:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_ADMIN_EMAIL`
   - `VITE_API_BASE_URL`
   - `FRONTEND_URL`
   - `ALLOWED_ORIGINS`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
7. Deploy the Blueprint

### What the Blueprint Configures

- Static frontend runtime
- Frontend build command: `npm install && npm run build`
- Frontend publish directory: `dist`
- SPA rewrite: `/*` -> `/index.html`
- API web service runtime
- API start command: `npm run server:start`

That rewrite is required for React Router routes like `/products/:handle`.

### Stripe Setup Flow

1. Add your Stripe test keys to the API service
2. Deploy the API service
3. Set `VITE_API_BASE_URL` on the frontend to the API service URL
4. In Stripe, create a webhook endpoint pointing to:
   - `https://YOUR_API_SERVICE.onrender.com/api/stripe/webhook`
5. Subscribe that webhook to `checkout.session.completed`
6. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`
7. Add your Resend values:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - optional `RESEND_REPLY_TO`
8. Run `010_order_confirmation_email_tracking.sql`
9. Redeploy the API service

### Stripe Notes

- Use `STRIPE_SECRET_KEY` from Stripe test mode for the API service
- `STRIPE_WEBHOOK_SECRET` is the `whsec_...` signing secret from the specific webhook endpoint, not the API secret key
- The webhook event needed for this project is `checkout.session.completed`
- If orders stay `pending`, check the Stripe webhook delivery response and the Render API logs first

### Resend Notes

- `RESEND_FROM_EMAIL` must use a domain verified in Resend
- A personal mailbox like Gmail or Hotmail usually will not work as the sender
- Example:

```bash
RESEND_FROM_EMAIL="For a Good Time <orders@verified-domain.com>"
RESEND_REPLY_TO="you@example.com"
```

- Confirmation emails are sent only after the webhook marks the order `paid`
- Email send tracking is stored on `orders.confirmation_email_sent_at` and `orders.confirmation_email_id`

### Local Development

Run the frontend:

```bash
npm run dev
```

Run the Stripe/Supabase API:

```bash
npm run server:dev
```

## Supabase Auth Notes

This project uses OTP code entry rather than redirect-style magic links.

- The `/account` page requests a one-time code with Supabase Auth
- The email template in Supabase should use `{{ .Token }}` instead of `{{ .ConfirmationURL }}`
- This avoids the browser handoff issue where email links may open in Safari while the app is open in Chrome

## Supabase SQL Order

Current recommended order:

1. `001_storefront_schema.sql`
2. `003_seed_products_from_uploads.sql`
3. `004_seed_product_images_from_uploads.sql`
4. `005_set_product_pricing_and_status.sql`
5. `006_set_hero_products.sql`
6. `007_auth_and_orders_schema.sql`
7. Sign in once through `/account`
8. `008_make_admin.sql`
9. `009_refresh_product_copy.sql`
10. `010_order_confirmation_email_tracking.sql`

## Troubleshooting

### Orders remain `pending`

Check these first:

- Stripe webhook endpoint URL points to the API service, not the frontend
- `STRIPE_WEBHOOK_SECRET` exists on the Render API service and is spelled correctly
- The API service has been redeployed after env var changes
- Stripe deliveries for `checkout.session.completed` return `200`

Helpful query:

```sql
select
  order_number,
  status,
  confirmation_email_sent_at,
  confirmation_email_id,
  created_at
from public.orders
order by created_at desc
limit 5;
```

### Confirmation email does not send

If orders become `paid` but email is still missing, check:

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- verified Resend sending domain
- Render API logs for Resend errors

### Generated files accidentally tracked in git

The repo should ignore generated folders and caches:

- `node_modules/`
- `dist/`
- `.vite/`
- `*.tsbuildinfo`

If they were committed before the ignore rules were added, untrack them once with:

```bash
git rm -r --cached node_modules dist
git add .gitignore
git commit -m "Stop tracking generated files"
```

This removes them from git tracking without deleting your local files.

## Secret Safety

If you are using an IDE chat integration, be careful with `.env` files:

- the active file and selected text may be shared as chat context automatically
- do not leave `.env` open as the active tab when sending messages
- avoid highlighting secret values
- switch to a safe tab like `Notes.md` before chatting

If a secret is exposed in chat context, rotate it and update both local `.env` and Render secrets.
