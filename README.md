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
```

Do not expose server-only secrets like `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` in the frontend.

## Render Deployment

This project should be deployed to Render as a static site, not a web service.

### Why

The app builds to static assets in `dist/` and does not currently run a backend server process in this repo.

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
7. Deploy the Blueprint

### What the Blueprint Configures

- Static site runtime
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- SPA rewrite: `/*` -> `/index.html`

That rewrite is required for React Router routes like `/products/:handle`.

### Existing Web Service

Yes, once the static site is working correctly, it is reasonable to remove the existing Render web service.

Recommended order:

1. Deploy the static site with the Blueprint
2. Confirm the site loads correctly
3. Confirm client-side routes work after refresh
4. Confirm Supabase env vars are set and the catalog loads
5. Confirm `/account` and `/admin` behave as expected
6. Remove the old Render web service if it is no longer needed

Keep the old web service only if you still need it for something separate, such as a future backend API or Stripe webhook handler.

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
