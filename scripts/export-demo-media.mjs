import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";

const source = process.argv[2] ?? "discord";
const format = process.argv[3] ?? "mp4";

const sourcePatterns = {
  discord: "storefront-discord",
  storefront: "storefront-show-and-tell",
};

if (!sourcePatterns[source]) {
  console.error(`Unknown source "${source}". Use "discord" or "storefront".`);
  process.exit(1);
}

if (!["mp4", "gif"].includes(format)) {
  console.error(`Unknown format "${format}". Use "mp4" or "gif".`);
  process.exit(1);
}

const root = process.cwd();
const resultsDir = path.join(root, "playwright-results");
const exportsDir = path.join(root, "show-and-tell", "exports");
const trimStartSeconds = process.env.DEMO_TRIM_START_SECONDS ?? "0.35";

await ensureFfmpeg();
const input = await findLatestVideo(resultsDir, sourcePatterns[source]);

if (!input) {
  console.error(
    `Could not find a Playwright video for "${source}". Run the matching demo first.`,
  );
  process.exit(1);
}

await fs.mkdir(exportsDir, { recursive: true });
const outputPath = path.join(exportsDir, `${source}.${format}`);

if (format === "mp4") {
  await runCommand("ffmpeg", [
    "-y",
    "-ss",
    trimStartSeconds,
    "-i",
    input,
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    outputPath,
  ]);
} else {
  const palettePath = path.join(os.tmpdir(), `fagt-${source}-palette.png`);
  await runCommand("ffmpeg", [
    "-y",
    "-ss",
    trimStartSeconds,
    "-i",
    input,
    "-vf",
    "fps=10,scale=1200:-1:flags=lanczos,palettegen",
    palettePath,
  ]);
  await runCommand("ffmpeg", [
    "-y",
    "-ss",
    trimStartSeconds,
    "-i",
    input,
    "-i",
    palettePath,
    "-lavfi",
    "fps=10,scale=1200:-1:flags=lanczos[x];[x][1:v]paletteuse",
    outputPath,
  ]);
  await fs.rm(palettePath, { force: true });
}

console.log(`Exported ${format.toUpperCase()} to ${outputPath}`);

async function ensureFfmpeg() {
  try {
    await runCommand("ffmpeg", ["-version"], { quiet: true });
  } catch {
    console.error("ffmpeg is not installed.");
    console.error("Install it with Homebrew: brew install ffmpeg");
    process.exit(1);
  }
}

async function findLatestVideo(directory, pattern) {
  const candidates = [];
  await walk(directory, async (entryPath) => {
    if (entryPath.endsWith(".webm") && entryPath.includes(pattern)) {
      const stats = await fs.stat(entryPath);
      candidates.push({ entryPath, mtimeMs: stats.mtimeMs });
    }
  });

  candidates.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return candidates[0]?.entryPath ?? null;
}

async function walk(directory, visit) {
  let entries = [];
  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(entryPath, visit);
      continue;
    }
    await visit(entryPath);
  }
}

function runCommand(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: options.quiet ? "ignore" : "inherit",
    });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${command} exited with code ${code}`));
    });
  });
}
