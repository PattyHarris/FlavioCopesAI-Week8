# Supabase Storefront Setup

This folder contains the first-pass schema for the storefront.

## Apply the schema

Open the SQL editor in your Supabase project and run:

- [001_storefront_schema.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/001_storefront_schema.sql)

This creates:

- `collections`
- `products`
- `product_images`

It also adds simple read policies so public storefront pages can read active collections, active products, and the images attached to active products.

## `cost_cents` vs `price_cents`

For this project:

- `price_cents` is the selling price the customer sees
- `cost_cents` is your internal cost to acquire or make the item

Both are stored in cents, not decimal dollars, to avoid rounding problems.

Examples:

- `$420.00` becomes `42000`
- `$180.00` becomes `18000`

For a class project, it is completely fine to leave `cost_cents` as `null` or use rough placeholder values. In a real storefront, `cost_cents` becomes useful for margin reporting, profitability, and planning.

## Recommended order

1. Create the Supabase Storage bucket, for example `product-images`
2. Run the SQL schema in `supabase/001_storefront_schema.sql`
3. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `SUPABASE_STORAGE_BUCKET` to `.env`
4. Run the image uploader script to push files into Storage
5. Insert product rows into `products`
6. Insert matching image rows into `product_images`
7. Update pricing, cost, inventory, and status
8. Optionally mark a curated hero set as featured and active
9. Add auth/order tables and admin policies
10. Sign in once through `/account`, then mark your profile as admin

## Why upload before inserting image rows?

The upload script gives you the final `storage_path` and optional `public_url` for each image. Those are the values you want to store in `product_images`.

## Pricing Helper

After running the product and image seed SQL, you can use:

- [005_set_product_pricing_and_status.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/005_set_product_pricing_and_status.sql)

This is an editable helper file for:

- `cost_cents`
- `price_cents`
- `inventory_count`
- `status`
- `featured`

## Hero Helper

If you want a quick homepage-ready hero set, you can run:

- [006_set_hero_products.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/006_set_hero_products.sql)

This resets existing `featured` flags and then marks a small curated set as both `featured = true` and `status = 'active'`.

## Auth And Orders

To support `/account` and `/admin`, run:

- [007_auth_and_orders_schema.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/007_auth_and_orders_schema.sql)

This adds:

- `profiles`
- `orders`
- `order_items`
- RLS policies for customer order history
- admin-aware read policies for products, collections, and product images

## Make Yourself Admin

After you sign in once through `/account`, your profile row will be created automatically.
The account page now uses an in-app email OTP flow instead of redirect-based magic links, which helps avoid the Safari/Chrome handoff issue.

Then edit and run:

- [008_make_admin.sql](/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/Week8/supabase/008_make_admin.sql)

Replace the placeholder email with the email address you use for magic-link sign-in.

## Frontend Env

For the real storefront frontend:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
VITE_ADMIN_EMAIL=you@example.com
```

`VITE_ADMIN_EMAIL` is optional, but it helps the admin page recognize the intended curator account on the client side while you are bootstrapping the project.

## Example product_images row

```sql
insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
values (
  'PRODUCT_UUID_HERE',
  'product-images',
  'products/mantel/image_1776546362622.png',
  'https://YOUR_PROJECT.supabase.co/storage/v1/object/public/product-images/products/mantel/image_1776546362622.png',
  'Walnut mantel clock in warm window light',
  0,
  true
);
```
