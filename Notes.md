# Build an Online Store

Build a complete e-commerce storefront where customers can browse products, organize them by collections, add items to a cart, and check out with real payments. This is the week where you build something that could actually sell real products to real people.

## Working with Stitch

You're building a complete e-commerce storefront. A real online shop with a product catalog, collections, a shopping cart, checkout with payment processing, order confirmation emails, customer accounts with order history, and an admin dashboard for managing everything.

Color Palette:
Background: Wheatfield Beige (#F5DEB3) or Creamy Pastel (#FFFDD0).
Text & UI: Amber Walnut or Mocha Mousse (#A38068), which is a major trend for 2025/2026 home decor.
Accent (CTA): Pistachio or Sage Green (#8E977D) to evoke nature and tranquility.

Adding to Claude:

This should work, but doesn't fully:

    claude mcp add stitch --transport http https://stitch.googleapis.com/mcp \
      --header "X-Goog-Api-Key: YOUR_STITCH_API_KEY -s user

This seems to be the one that works - but the stitch server is only available via the CLI:

      claude mcp add stitch --transport http https://stitch.googleapis.com/mcp \
      --header "X-Goog-Api-Key:YOUR-API-KEY" \
      --header "Accept: application/json" -s user

Working with the CLI:
To list projects - which also tests whether everything is connected:
@stitch list_projects

To use a given stitch project:
Use @stitch get_project with id "projects/293059371454469530", list its screens, then convert each screen to a React component with CSS and HTML.

## Initial Setups

1. Supabase has been setup as in Week7 using the same Resend settings, but for "For a Good Time" instead of the "Pantry Chef".
   1. Create a Resend account.
   2. Add and verify a sending domain in Resend.
   3. Create a Resend API key.
   4. In Supabase, go to `Authentication > Email > SMTP Settings`.
   5. Enable custom SMTP and use:
      - Host: `smtp.resend.com`
      - Port: `465`
      - Username: `resend`
      - Password: `YOUR_RESEND_API_KEY`
      - Sender email: an address on the verified domain, for example `no-reply@auth.yourdomain.com`
      - Sender name: `For a Good Time`

2. A new API key was generated in Resend.
3. Render is setup for this project, but at this point does not build (of course).

## Supabase Image Upload and Bucket

How to create it in the Supabase dashboard:

- Open your Supabase project.
- Go to Storage.
- Click Create bucket.
- Give it a name like product-images.
- Choose access:
  - Public if product images should load directly on your storefront
  - Private if you want signed URLs or stricter access control

- Optionally set restrictions like image-only MIME types and max file size.
- Create the bucket.

For your use case, I’d recommend:

- Bucket name: product-images
- Access: Public
- Allowed MIME types: image/\*

Then add to .env
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_STORAGE_BUCKET=product-images

Upload command:
npm run upload:images -- \
 --dir "/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/WeeklyProjectImages/Week8/makeImages/storage" \
 --prefix products \
 --public \
 --upsert \
 --out ./uploads/product-images.json

## Active vs Draft Items

To make more products appear, update their status to active. For example:
update public.products
set status = 'active'
where collection_id is not null;

To activate all items in all collections:
update public.products
set status = 'active'
where status = 'draft';

To activate by collection:
update public.products
set status = 'active'
where slug in (
'straight-edge-mantel-clock',
'crescent-walnut-mantel-clock',
'birch-halo-wall-clock',
'cedar-halo-wall-clock',
'argent-round-desk-clock',
'walnut-base-desk-clock',
'aurelia-watch',
'ivory-dial-watch'
);

## Setting up the Supabase Database

I ran the queries for Supabase. But to setup the admin account, I needed to run 007, sign-in as my admin email account to receive a magic link (which later will be changed to using OTP's), and then run 008.

## Email Setup

As a reminder, when using OTP's, you need to setup the Supabase magic links, and replace the confirmation token plug with their token plug into the HTML for the template.

## Stripe Setup

I added a small backend at server/index.mjs that:

- creates Stripe Checkout Sessions at POST /api/checkout/session
  saves a pending order in Supabase before redirect
- handles checkout.session.completed at POST /api/stripe/webhook
  updates the matching order to paid
- exposes GET /api/checkout/session/:sessionId so the success page can show order details

On the frontend, src/pages/CheckoutPage.tsx now starts real checkout, src/pages/CheckoutSuccessPage.tsx reads the created order back, and src/lib/api.ts plus src/vite-env.d.ts handle the API base URL. I also updated render.yaml, package.json, and README.md so Render can run both the static frontend and the Stripe API service.

What you need to do next:

1. In Stripe, create test keys and add to the API service:
   - STRIPE_SECRET_KEY
   - STRIPE_WEBHOOK_SECRET

2. In Render, deploy the new API service from the updated blueprint.
3. Set frontend env:
   - VITE_API_BASE_URL=https://YOUR-API-SERVICE.onrender.com
4. Set API env:
   - FRONTEND_URL=https://for-a-good-time-frontend.onrender.com
   - ALLOWED_ORIGINS=http://localhost:5173,https://for-a-good-time-frontend.onrender.com
   - SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY
5. In Stripe, create a webhook endpoint pointing to:
   - https://YOUR-API-SERVICE.onrender.com/api/stripe/webhook
   - subscribe to checkout.session.completed

It's tricky finding the Webhooks panel in Stripe - it's under Developer and at this point, I'm not sure how I even go it up. But in essence, it's a special dashboard of sorts.

Once you find that panel, you can then fill out the rest of the data.
