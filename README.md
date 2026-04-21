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

### Local Development

Run the frontend:

```bash
npm run dev
```

Run the Stripe/Supabase API:

```bash
npm run server:dev
```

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
