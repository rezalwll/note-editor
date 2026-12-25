import { expect, login, test } from "./support/fixtures";

test("shows the public landing page and links to login and signup", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /نوتاوا، دفتر یادداشت فارسی/ }),
  ).toBeVisible();
  const navigation = page.getByRole("navigation", { name: "ناوبری اصلی" });
  await expect(navigation.getByRole("link", { name: "شروع در نوتاوا" })).toHaveAttribute(
    "href",
    "/signup",
  );
  await navigation.getByRole("link", { name: "ورود", exact: true }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test("exposes the site identity, sitemap, and public SEO pages", async ({ page }) => {
  await page.goto("/");

  const icon = page.locator('head link[rel="icon"]');
  await expect(icon).toHaveAttribute("href", "/brand/notava-icon-192.png");
  await expect(icon).toHaveAttribute("sizes", "192x192");
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
    "href",
    /^https:\/\/notavanote\.ir\/?$/,
  );
  const siteData = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(siteData!)).toMatchObject({
    "@type": "WebSite",
    name: "نوتاوا",
    alternateName: "Notava",
    url: "https://notavanote.ir/",
  });

  const favicon = await page.request.get("/brand/notava-icon-192.png", { maxRedirects: 0 });
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["content-type"]).toMatch(/^image\/png/);

  const robots = await page.request.get("/robots.txt", { maxRedirects: 0 });
  expect(robots.status()).toBe(200);
  expect(robots.headers()["content-type"]).toMatch(/^text\/plain/);
  expect(await robots.text()).toContain("Sitemap: https://notavanote.ir/sitemap.xml");

  const sitemap = await page.request.get("/sitemap.xml", { maxRedirects: 0 });
  expect(sitemap.status()).toBe(200);
  expect((await sitemap.text()).match(/<loc>[^<]+<\/loc>/g)).toEqual([
    "<loc>https://notavanote.ir/</loc>",
    "<loc>https://notavanote.ir/about</loc>",
    "<loc>https://notavanote.ir/guide/first-note</loc>",
  ]);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("link", { name: "دربارهٔ نوتاوا", exact: true }).click();
  await expect(page.getByRole("heading", { name: "نوتاوا، دفتر یادداشت شخصی فارسی" })).toBeVisible();
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://notavanote.ir/about",
  );
  await page.getByRole("link", { name: "ساخت اولین یادداشت", exact: true }).click();
  await expect(page.getByRole("heading", { name: /چطور اولین یادداشتت را/ })).toBeVisible();

  await page.goto("/login");
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", "noindex");
});

test("authenticates a real user through the login form", async ({
  page,
  account,
}) => {
  await login(page, account);

  await expect(page).toHaveURL(/\/workspace$/);
  await expect(page.getByTestId("create-group")).toBeVisible();
});

test("reports database and storage health", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBe(true);
  await expect(response.json()).resolves.toMatchObject({ status: "ok" });
});
