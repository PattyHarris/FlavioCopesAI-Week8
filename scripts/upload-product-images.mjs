import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif",
  ".svg",
]);

const CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

function parseArgs(argv) {
  const options = {
    dir: "",
    bucket: process.env.SUPABASE_STORAGE_BUCKET ?? "",
    prefix: "",
    public: false,
    upsert: false,
    out: "",
    manifest: "",
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--dir") {
      options.dir = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--bucket") {
      options.bucket = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--prefix") {
      options.prefix = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--out") {
      options.out = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--manifest") {
      options.manifest = argv[index + 1] ?? "";
      index += 1;
      continue;
    }

    if (arg === "--public") {
      options.public = true;
      continue;
    }

    if (arg === "--upsert") {
      options.upsert = true;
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
Upload local product images to a Supabase Storage bucket.

Required:
  --dir <path>       Local folder containing image files

Optional:
  --bucket <name>    Supabase Storage bucket name
  --prefix <path>    Folder prefix inside the bucket, e.g. products/clocks
  --manifest <path>  JSON manifest for clean filenames and metadata
  --public           Return public URLs in the output
  --upsert           Replace existing files with the same path
  --out <path>       Write the JSON results to a file

Environment:
  SUPABASE_URL
  SUPABASE_SERVICE_ROLE_KEY
  SUPABASE_STORAGE_BUCKET   Optional default for --bucket

Example:
  npm run upload:images -- --dir ./product-images --bucket storefront --prefix products --manifest ./scripts/product-image-manifest.example.json --public --out ./uploads/clocks.json
`.trim());
}

function ensureEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

async function collectImageFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectImageFiles(fullPath)));
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();

    if (IMAGE_EXTENSIONS.has(extension)) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

async function loadManifest(manifestPath) {
  if (!manifestPath) {
    return new Map();
  }

  const absolutePath = path.resolve(manifestPath);
  const raw = await readFile(absolutePath, "utf8");
  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error("Manifest must be a JSON array.");
  }

  const entries = new Map();

  for (const [index, entry] of parsed.entries()) {
    if (!entry || typeof entry !== "object") {
      throw new Error(`Manifest entry ${index} must be an object.`);
    }

    if (typeof entry.source !== "string" || !entry.source.trim()) {
      throw new Error(`Manifest entry ${index} is missing a valid "source" value.`);
    }

    const normalizedSource = normalizeRelativePath(entry.source);

    entries.set(normalizedSource, {
      source: normalizedSource,
      productSlug:
        typeof entry.productSlug === "string" && entry.productSlug.trim()
          ? entry.productSlug.trim()
          : null,
      target:
        typeof entry.target === "string" && entry.target.trim()
          ? entry.target.trim()
          : null,
      altText:
        typeof entry.altText === "string" && entry.altText.trim()
          ? entry.altText.trim()
          : null,
      isPrimary: entry.isPrimary === true,
      position: Number.isInteger(entry.position) ? entry.position : null,
    });
  }

  return entries;
}

function normalizeRelativePath(value) {
  return value.split(/[\\/]+/).filter(Boolean).join("/");
}

function slugifyFileName(fileName) {
  const extension = path.extname(fileName).toLowerCase();
  const basename = path.basename(fileName, extension);

  const slug = basename
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

  return `${slug || "image"}${extension}`;
}

function buildObjectPath(relativePath, prefix) {
  const directory = path.dirname(relativePath);
  const fileName = slugifyFileName(path.basename(relativePath));
  const cleanPrefix = prefix
    .split("/")
    .filter(Boolean)
    .join("/");

  const parts = [
    cleanPrefix,
    directory === "." ? "" : directory.split(path.sep).join("/"),
    fileName,
  ].filter(Boolean);

  return parts.join("/");
}

function buildManifestObjectPath(relativePath, prefix, manifestEntry) {
  if (manifestEntry?.target) {
    const cleanPrefix = prefix
      .split("/")
      .filter(Boolean)
      .join("/");
    const cleanTarget = normalizeRelativePath(manifestEntry.target);

    if (cleanPrefix && cleanTarget.startsWith(`${cleanPrefix}/`)) {
      return cleanTarget;
    }

    return [cleanPrefix, cleanTarget].filter(Boolean).join("/");
  }

  if (manifestEntry?.productSlug) {
    const extension = path.extname(relativePath).toLowerCase();
    const sourceDir = path.dirname(relativePath);
    const sourceFile = path.basename(relativePath, extension);
    const trailingNumber = sourceFile.match(/(?:_|-)(\d+)$/)?.[1];
    const sequence = trailingNumber ? String(Number(trailingNumber) + 1).padStart(2, "0") : null;
    const targetName = sequence
      ? `${manifestEntry.productSlug}-${sequence}${extension}`
      : `${manifestEntry.productSlug}${extension}`;
    const cleanPrefix = prefix
      .split("/")
      .filter(Boolean)
      .join("/");

    return [cleanPrefix, sourceDir === "." ? "" : normalizeRelativePath(sourceDir), targetName]
      .filter(Boolean)
      .join("/");
  }

  return buildObjectPath(relativePath, prefix);
}

function inferContentType(filePath) {
  return CONTENT_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
}

function sha1(buffer) {
  return createHash("sha1").update(buffer).digest("hex");
}

async function uploadFile({
  absoluteFilePath,
  relativeFilePath,
  bucket,
  prefix,
  supabaseUrl,
  serviceRoleKey,
  shouldReturnPublicUrl,
  upsert,
  manifestEntry,
}) {
  const fileBuffer = await readFile(absoluteFilePath);
  const objectPath = buildManifestObjectPath(relativeFilePath, prefix, manifestEntry);
  const contentType = inferContentType(absoluteFilePath);
  const uploadUrl = new URL(
    `/storage/v1/object/${encodeURIComponent(bucket)}/${objectPath
      .split("/")
      .map(encodeURIComponent)
      .join("/")}`,
    supabaseUrl,
  );

  const response = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      apikey: serviceRoleKey,
      "Content-Type": contentType,
      "x-upsert": upsert ? "true" : "false",
    },
    body: fileBuffer,
  });

  const rawText = await response.text();
  const payload = rawText ? safeJsonParse(rawText) : null;

  if (!response.ok) {
    const errorMessage =
      payload?.message ??
      payload?.error ??
      `Upload failed for ${relativeFilePath} with status ${response.status}`;

    throw new Error(errorMessage);
  }

  const publicUrl = shouldReturnPublicUrl
    ? new URL(
        `/storage/v1/object/public/${encodeURIComponent(bucket)}/${objectPath
          .split("/")
          .map(encodeURIComponent)
          .join("/")}`,
        supabaseUrl,
      ).toString()
    : null;

  return {
    sourceFile: relativeFilePath.split(path.sep).join("/"),
    productSlug: manifestEntry?.productSlug ?? null,
    bucket,
    objectPath,
    contentType,
    size: fileBuffer.byteLength,
    sha1: sha1(fileBuffer),
    publicUrl,
    altText: manifestEntry?.altText ?? null,
    isPrimary: manifestEntry?.isPrimary ?? false,
    position: manifestEntry?.position ?? null,
  };
}

function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const supabaseUrl = ensureEnv("SUPABASE_URL");
  const serviceRoleKey = ensureEnv("SUPABASE_SERVICE_ROLE_KEY");

  if (!options.dir) {
    throw new Error("Missing required argument: --dir");
  }

  if (!options.bucket) {
    throw new Error(
      "Missing bucket. Pass --bucket <name> or set SUPABASE_STORAGE_BUCKET in .env.",
    );
  }

  const sourceDir = path.resolve(options.dir);
  const imageFiles = await collectImageFiles(sourceDir);
  const manifestEntries = await loadManifest(options.manifest);

  if (imageFiles.length === 0) {
    throw new Error(`No image files found in ${sourceDir}`);
  }

  for (const manifestSource of manifestEntries.keys()) {
    const absoluteManifestSource = path.resolve(sourceDir, manifestSource);
    const exists = imageFiles.includes(absoluteManifestSource);

    if (!exists) {
      throw new Error(`Manifest source not found in --dir: ${manifestSource}`);
    }
  }

  const results = [];

  for (const absoluteFilePath of imageFiles) {
    const relativeFilePath = path.relative(sourceDir, absoluteFilePath);
    const normalizedRelativePath = normalizeRelativePath(relativeFilePath);
    const manifestEntry = manifestEntries.get(normalizedRelativePath) ?? null;
    const uploaded = await uploadFile({
      absoluteFilePath,
      relativeFilePath: normalizedRelativePath,
      bucket: options.bucket,
      prefix: options.prefix,
      supabaseUrl,
      serviceRoleKey,
      shouldReturnPublicUrl: options.public,
      upsert: options.upsert,
      manifestEntry,
    });

    results.push(uploaded);
    console.log(`Uploaded ${uploaded.sourceFile} -> ${uploaded.objectPath}`);
  }

  const output = {
    uploadedAt: new Date().toISOString(),
    sourceDir,
    bucket: options.bucket,
    prefix: options.prefix,
    manifest: options.manifest ? path.resolve(options.manifest) : null,
    count: results.length,
    files: results,
  };

  const json = `${JSON.stringify(output, null, 2)}\n`;

  if (options.out) {
    const outPath = path.resolve(options.out);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, json, "utf8");
    console.log(`Wrote upload manifest to ${outPath}`);
  } else {
    console.log(json);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
