import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

function parseArgs(argv) {
  const options = {
    input: "",
    outProducts: "supabase/003_seed_products_from_uploads.sql",
    outImages: "supabase/004_seed_product_images_from_uploads.sql",
    normalizationMap: "",
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--input") {
      options.input = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--out-products") {
      options.outProducts = argv[index + 1] ?? options.outProducts;
      index += 1;
      continue;
    }

    if (arg === "--out-images") {
      options.outImages = argv[index + 1] ?? options.outImages;
      index += 1;
      continue;
    }

    if (arg === "--normalization-map") {
      options.normalizationMap = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    }

    throw new Error(`Unknown argument: ${arg}`);
  }

  return options;
}

function printHelp() {
  console.log(`
Generate Supabase SQL seed files from an upload manifest.

Required:
  --input <path>            Upload manifest JSON produced by upload-product-images

Optional:
  --out-products <path>     SQL file for products seed output
  --out-images <path>       SQL file for product_images seed output
  --normalization-map <path> JSON map for cleaner product slugs and names

Example:
  npm run generate:product-sql -- --input ./uploads/product-images.json --normalization-map ./scripts/product-normalization-map.json
`.trim());
}

function sqlString(value) {
  if (value === null || value === undefined) {
    return "null";
  }

  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlInteger(value) {
  if (value === null || value === undefined) {
    return "null::integer";
  }

  return String(value);
}

function titleCaseSlug(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function normalizeSlug(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function loadNormalizationMap(mapPath) {
  if (!mapPath) {
    return new Map();
  }

  const absolutePath = path.resolve(mapPath);
  const raw = await readFile(absolutePath, "utf8");
  const parsed = JSON.parse(raw);

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Normalization map must be a JSON object keyed by original slug.");
  }

  const map = new Map();

  for (const [rawKey, rawValue] of Object.entries(parsed)) {
    const key = normalizeSlug(rawKey);

    if (!key) {
      continue;
    }

    if (!rawValue || typeof rawValue !== "object") {
      throw new Error(`Normalization map entry for "${rawKey}" must be an object.`);
    }

    const slug = normalizeSlug(String(rawValue.slug ?? ""));
    const name =
      typeof rawValue.name === "string" && rawValue.name.trim()
        ? rawValue.name.trim()
        : titleCaseSlug(slug || key);

    map.set(key, {
      slug: slug || key,
      name,
    });
  }

  return map;
}

function inferCollectionSlug(file) {
  const firstSegment = file.sourceFile.split("/")[0] ?? "";
  return normalizeSlug(firstSegment);
}

function inferCategory(collectionSlug) {
  const categories = {
    mantel: "Mantel Clock",
    wall: "Wall Clock",
    desk: "Desk Clock",
    watch: "Watch",
  };

  return categories[collectionSlug] ?? "Product";
}

function inferMaterial(collectionSlug) {
  const materials = {
    mantel: "Wood and metal",
    wall: "Wood and metal",
    desk: "Metal and wood",
    watch: "Metal and leather",
  };

  return materials[collectionSlug] ?? null;
}

function buildProducts(files, normalizationMap) {
  const bySlug = new Map();

  for (const file of files) {
    const rawSlug = typeof file.productSlug === "string" ? file.productSlug : "";
    const sourceSlug = normalizeSlug(rawSlug);
    const normalized = normalizationMap.get(sourceSlug) ?? null;
    const slug = normalized?.slug ?? sourceSlug;

    if (!slug) {
      continue;
    }

    if (!bySlug.has(slug)) {
      const collectionSlug = inferCollectionSlug(file);
      const name = normalized?.name ?? titleCaseSlug(slug);

      bySlug.set(slug, {
        collectionSlug,
        slug,
        name,
        shortDescription: `Draft product created from uploaded images for ${name}.`,
        description: `Draft product seeded from the upload manifest. Update this copy, price, SKU, and inventory before launch.`,
        costCents: null,
        priceCents: 0,
        sku: slug.toUpperCase().replace(/-/g, "_"),
        inventoryCount: 0,
        category: inferCategory(collectionSlug),
        material: inferMaterial(collectionSlug),
        status: "draft",
        featured: false,
      });
    }
  }

  return Array.from(bySlug.values()).sort((a, b) => a.slug.localeCompare(b.slug));
}

function buildProductsSql(products) {
  const values = products
    .map(
      (product) => `    (
      ${sqlString(product.collectionSlug)},
      ${sqlString(product.slug)},
      ${sqlString(product.name)},
      ${sqlString(product.shortDescription)},
      ${sqlString(product.description)},
      ${sqlInteger(product.costCents)},
      ${product.priceCents},
      ${sqlString(product.sku)},
      ${product.inventoryCount},
      ${sqlString(product.category)},
      ${sqlString(product.material)},
      ${sqlString(product.status)},
      ${product.featured ? "true" : "false"}
    )`,
    )
    .join(",\n");

  return `insert into public.products (
  collection_id,
  slug,
  name,
  short_description,
  description,
  cost_cents,
  price_cents,
  currency,
  sku,
  inventory_count,
  category,
  material,
  status,
  featured
)
select
  c.id,
  seed.slug,
  seed.name,
  seed.short_description,
  seed.description,
  seed.cost_cents,
  seed.price_cents,
  'USD',
  seed.sku,
  seed.inventory_count,
  seed.category,
  seed.material,
  seed.status,
  seed.featured
from (
  values
${values}
) as seed (
  collection_slug,
  slug,
  name,
  short_description,
  description,
  cost_cents,
  price_cents,
  sku,
  inventory_count,
  category,
  material,
  status,
  featured
)
join public.collections c
  on c.slug = seed.collection_slug
on conflict (slug) do update
set
  collection_id = excluded.collection_id,
  name = excluded.name,
  short_description = excluded.short_description,
  description = excluded.description,
  cost_cents = excluded.cost_cents,
  price_cents = excluded.price_cents,
  currency = excluded.currency,
  sku = excluded.sku,
  inventory_count = excluded.inventory_count,
  category = excluded.category,
  material = excluded.material,
  status = excluded.status,
  featured = excluded.featured;
`;
}

function buildImagesSql(files, normalizationMap) {
  const statements = files
    .map((file) => {
      const sourceSlug = normalizeSlug(file.productSlug ?? "");
      const normalized = normalizationMap.get(sourceSlug) ?? null;
      const slug = normalized?.slug ?? sourceSlug;

      if (!slug) {
        return null;
      }

      return `insert into public.product_images (
  product_id,
  storage_bucket,
  storage_path,
  public_url,
  alt_text,
  position,
  is_primary
)
select
  p.id,
  ${sqlString(file.bucket)},
  ${sqlString(file.objectPath)},
  ${sqlString(file.publicUrl ?? null)},
  ${sqlString(file.altText ?? null)},
  ${Number.isInteger(file.position) ? file.position : 0},
  ${file.isPrimary ? "true" : "false"}
from public.products p
where p.slug = ${sqlString(slug)}
on conflict (product_id, storage_path) do update
set
  public_url = excluded.public_url,
  alt_text = excluded.alt_text,
  position = excluded.position,
  is_primary = excluded.is_primary;`;
    })
    .filter(Boolean)
    .join("\n\n");

  return `${statements}\n`;
}

async function writeTextFile(targetPath, contents) {
  const absolutePath = path.resolve(targetPath);
  await mkdir(path.dirname(absolutePath), { recursive: true });
  await writeFile(absolutePath, contents, "utf8");
  return absolutePath;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));

  if (!options.input) {
    throw new Error("Missing required argument: --input");
  }

  const inputPath = path.resolve(options.input);
  const raw = await readFile(inputPath, "utf8");
  const manifest = JSON.parse(raw);
  const normalizationMap = await loadNormalizationMap(options.normalizationMap);

  if (!manifest || !Array.isArray(manifest.files)) {
    throw new Error("Input file must be an upload manifest with a top-level \"files\" array.");
  }

  const products = buildProducts(manifest.files, normalizationMap);
  const productsSql = buildProductsSql(products);
  const imagesSql = buildImagesSql(manifest.files, normalizationMap);

  const productsPath = await writeTextFile(options.outProducts, productsSql);
  const imagesPath = await writeTextFile(options.outImages, imagesSql);

  console.log(`Wrote products SQL to ${productsPath}`);
  console.log(`Wrote product_images SQL to ${imagesPath}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
