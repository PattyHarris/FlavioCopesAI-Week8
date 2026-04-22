import { expect, test } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import { captureShowcase } from "./demo-helpers";

const artifactDir = path.join(process.cwd(), "show-and-tell", "discord");

test("discord storefront walkthrough", async ({ page }) => {
  await fs.mkdir(artifactDir, { recursive: true });

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Seconds made meaningful." })).toBeVisible();
  await captureShowcase(page, artifactDir, "01-home", { pauseBeforeMs: 1400, pauseAfterMs: 900 });

  await page.goto("/collections/all", { waitUntil: "domcontentloaded" });
  const productHref = await page.locator('a[href^="/products/"]').first().getAttribute("href");
  test.skip(!productHref, "No product link was available for the walkthrough.");

  await page.goto(productHref!, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeVisible();
  await captureShowcase(page, artifactDir, "02-product", { pauseBeforeMs: 1000, pauseAfterMs: 800 });

  await page.getByRole("button", { name: "Add to cart" }).click();
  await page.goto("/cart", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Complete your order" })).toBeVisible();
  await captureShowcase(page, artifactDir, "03-cart", { pauseBeforeMs: 950, pauseAfterMs: 800 });

  await page.goto("/checkout", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Final details" })).toBeVisible();
  await captureShowcase(page, artifactDir, "04-checkout", { pauseBeforeMs: 1000, pauseAfterMs: 1000 });
});
