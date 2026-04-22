import { expect, test } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import { captureShowcase, settleShowcasePage } from "./demo-helpers";

const artifactDir = path.join(process.cwd(), "show-and-tell");

test("storefront show and tell", async ({ page }, testInfo) => {
  await fs.mkdir(artifactDir, { recursive: true });
  const header = page.getByRole("banner");

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Seconds made meaningful." })).toBeVisible();
  await captureShowcase(page, artifactDir, "01-home", { pauseBeforeMs: 1200, pauseAfterMs: 900 });

  await header.getByRole("link", { name: "Collections", exact: true }).click();
  await expect(page.getByRole("heading", { name: "The Art of Patient Observation" })).toBeVisible();
  await captureShowcase(page, artifactDir, "02-collections");

  const collectionHref = await page
    .locator('a[href^="/collections/"]')
    .filter({ hasNot: page.locator('a[href="/collections/all"]') })
    .first()
    .getAttribute("href");
  test.skip(!collectionHref, "No collection link was available for the walkthrough.");
  await page.goto(collectionHref!, { waitUntil: "domcontentloaded" });
  await captureShowcase(page, artifactDir, "03-collection");

  const productHref = await page
    .locator('a[href^="/products/"]')
    .first()
    .getAttribute("href");
  test.skip(!productHref, "No product link was available for the walkthrough.");
  await page.goto(productHref!, { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("button", { name: "Add to cart" })).toBeVisible();
  await captureShowcase(page, artifactDir, "04-product");

  await page.getByRole("button", { name: "Add to cart" }).click();
  await header.getByRole("button", { name: /Cart/ }).click();
  await expect(page.getByRole("heading", { name: "Your selection" })).toBeVisible();
  await settleShowcasePage(page, 900);
  await captureShowcase(page, artifactDir, "05-cart-drawer", { pauseBeforeMs: 250, pauseAfterMs: 800 });

  await page.goto("/cart", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Complete your order" })).toBeVisible();
  await captureShowcase(page, artifactDir, "06-cart");

  await page.goto("/checkout", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Final details" })).toBeVisible();
  await captureShowcase(page, artifactDir, "07-checkout");

  await page.goto("/account", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  await captureShowcase(page, artifactDir, "08-account");

  if (testInfo.project.name === "chromium" && page.video()) {
    testInfo.attachments.push({
      name: "show-and-tell-video-note",
      body: Buffer.from(
        "The recorded browser video is stored in Playwright's output folder after the test completes.",
      ),
      contentType: "text/plain",
    });
  }
});
