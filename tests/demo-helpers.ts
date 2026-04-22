import path from "node:path";
import type { Page } from "@playwright/test";

const DEFAULT_STEP_PAUSE_MS = 900;
const DEFAULT_POST_CAPTURE_PAUSE_MS = 650;

export async function settleShowcasePage(page: Page, pauseMs = DEFAULT_STEP_PAUSE_MS) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle").catch(() => {});
  await warmLazyImages(page);
  await waitForImages(page);
  await page.waitForTimeout(pauseMs);
}

export async function captureShowcase(
  page: Page,
  outputDir: string,
  name: string,
  options?: { pauseBeforeMs?: number; pauseAfterMs?: number },
) {
  await settleShowcasePage(page, options?.pauseBeforeMs ?? DEFAULT_STEP_PAUSE_MS);
  await page.screenshot({
    path: path.join(outputDir, `${name}.png`),
    fullPage: true,
  });
  await page.waitForTimeout(options?.pauseAfterMs ?? DEFAULT_POST_CAPTURE_PAUSE_MS);
}

async function waitForImages(page: Page) {
  await page
    .waitForFunction(() => {
      const images = Array.from(document.images);
      if (images.length === 0) {
        return true;
      }

      return images.every((image) => image.complete && image.naturalWidth > 0);
    })
    .catch(() => {});
}

async function warmLazyImages(page: Page) {
  await page.evaluate(async () => {
    const pause = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
    const height = window.innerHeight;
    const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);

    for (let top = 0; top < maxScroll; top += Math.max(320, Math.floor(height * 0.8))) {
      window.scrollTo(0, top);
      await pause(120);
    }

    window.scrollTo(0, 0);
    await pause(120);
  });
}
