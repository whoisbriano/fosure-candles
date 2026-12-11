import { test, expect } from "@playwright/test";

test.describe("Home", () => {
  test("rendert Hero-Überschrift", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Claude-Code-First/i })
    ).toBeVisible();
  });

  test("Links zum Repo und Studio sind sichtbar", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("link", { name: /Repo öffnen/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Sanity Studio/i })
    ).toBeVisible();
  });

  test("Metadata Robots ist noindex (Template-Default)", async ({ page }) => {
    const response = await page.goto("/");
    const html = await response?.text();
    expect(html).toContain('name="robots"');
    expect(html).toContain("noindex");
  });
});
