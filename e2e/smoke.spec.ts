import { expect, login, test } from "./support/fixtures";

test("shows the public landing page and links to login and signup", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /یک جای آرام برای فکرهای شلوغ/ }),
  ).toBeVisible();
  const navigation = page.getByRole("navigation", { name: "ناوبری اصلی" });
  await expect(navigation.getByRole("link", { name: "شروع در نوتاوا" })).toHaveAttribute(
    "href",
    "/signup",
  );
  await navigation.getByRole("link", { name: "ورود", exact: true }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test("serves the landing page favicon and crawler rules publicly", async ({ page }) => {
  await page.goto("/");

  const icon = page.locator('head link[rel="icon"]');
  await expect(icon).toHaveAttribute("href", "/brand/notava-icon-192.png");
  await expect(icon).toHaveAttribute("sizes", "192x192");

  const favicon = await page.request.get("/brand/notava-icon-192.png", { maxRedirects: 0 });
  expect(favicon.status()).toBe(200);
  expect(favicon.headers()["content-type"]).toMatch(/^image\/png/);

  const robots = await page.request.get("/robots.txt", { maxRedirects: 0 });
  expect(robots.status()).toBe(200);
  expect(robots.headers()["content-type"]).toMatch(/^text\/plain/);
  expect(await robots.text()).toContain("Allow: /");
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
