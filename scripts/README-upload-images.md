# Upload Product Images to Supabase

This workspace now includes a small uploader script for pushing local image files into a Supabase Storage bucket.

## Required `.env` variables

Add these to `.env`:

```bash
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
SUPABASE_STORAGE_BUCKET=...
```

Use the service role key for uploads from this script. Do not expose that key in browser code.

## Usage

```bash
npm run upload:images -- --dir ./product-images --bucket storefront --prefix clocks --public
```

## Better file names with a manifest

You can provide a JSON manifest to rename uploaded files into clean, product-based paths and attach metadata like alt text.

Example:

```bash
npm run upload:images -- \
  --dir "/Users/pattyharris/Documents/FlavioCopesBootcamp/AIBootcamp/WeeklyProjectImages/Week8/makeImages/storage" \
  --bucket product-images \
  --prefix products \
  --manifest ./scripts/product-image-manifest.example.json \
  --public \
  --upsert \
  --out ./uploads/product-images.json
```

Example manifest entry:

```json
{
  "source": "mantel/image_1776546362622.png",
  "productSlug": "solstice-mantel",
  "target": "products/mantel/solstice-mantel-01.png",
  "altText": "Walnut mantel clock in warm window light",
  "isPrimary": true,
  "position": 0
}
```

Notes:

- `source` is relative to the folder passed to `--dir`
- `target` is the final uploaded path inside the bucket
- if you omit `target` but keep `productSlug`, the script will still generate a cleaner name
- `altText`, `isPrimary`, and `position` are included in the upload manifest output so they can later populate `product_images`

## Useful flags

- `--dir` local folder to scan recursively for images
- `--bucket` storage bucket name
- `--prefix` folder path inside the bucket
- `--public` include public URLs in the output manifest
- `--upsert` overwrite files if the object path already exists
- `--out` write the results to a JSON file

## Example

```bash
npm run upload:images -- \
  --dir ./product-images \
  --bucket storefront \
  --prefix products \
  --manifest ./scripts/product-image-manifest.example.json \
  --public \
  --upsert \
  --out ./uploads/clocks.json
```

The script prints a manifest with each uploaded file, its object path, content type, size, hash, and optional public URL.
