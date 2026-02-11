import { expect, test } from "@playwright/test";

test.describe("Analysis page smoke", () => {
  test("loads analysis page and fetches analysis endpoints", async ({
    page,
  }) => {
    const projectId = "demo-001";
    // watch for API responses
    const structureResp = page.waitForResponse(
      (r) =>
        r.url().endsWith(`/api/analysis/${projectId}/structure`) &&
        r.request().method() === "GET",
    );
    const heatmapResp = page.waitForResponse(
      (r) =>
        r.url().endsWith(`/api/analysis/${projectId}/heatmap`) &&
        r.request().method() === "GET",
    );
    const depsResp = page.waitForResponse(
      (r) =>
        r.url().endsWith(`/api/analysis/${projectId}/dependencies`) &&
        r.request().method() === "GET",
    );

    await page.goto(`/project/${projectId}/analysis`);

    // basic UI presence
    await expect(page.locator("text=خريطة حرارة المجلدات")).toBeVisible({
      timeout: 5000,
    });

    const s = await structureResp;
    const h = await heatmapResp;
    const d = await depsResp;

    expect(s.status()).toBe(200);
    expect(h.status()).toBe(200);
    expect(d.status()).toBe(200);

    const sBody = await s.json();
    expect(sBody.success).toBe(true);
    const dBody = await d.json();
    expect(dBody.success).toBe(true);
  });
});
