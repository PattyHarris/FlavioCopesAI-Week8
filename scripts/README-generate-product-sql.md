# Generate Storefront SQL from Uploads

After `upload:images` completes, you can generate SQL for:

- `products`
- `product_images`

from the upload manifest JSON.

## Command

```bash
npm run generate:product-sql -- --input ./uploads/product-images.json
```

## Output

This writes:

- `supabase/003_seed_products_from_uploads.sql`
- `supabase/004_seed_product_images_from_uploads.sql`

## Recommended order

1. Run `supabase/001_storefront_schema.sql`
2. Run the image upload command
3. Run `npm run generate:product-sql -- --input ./uploads/product-images.json`
4. Review the generated product names, descriptions, prices, SKUs, and inventory defaults in `003_seed_products_from_uploads.sql`
5. Run `003_seed_products_from_uploads.sql`
6. Run `004_seed_product_images_from_uploads.sql`

## Notes

- Product rows are generated from unique `productSlug` values in the upload manifest
- Generated products default to `status = 'draft'`, `price_cents = 0`, and `inventory_count = 0`
- You should review and edit the generated product SQL before using it in production
