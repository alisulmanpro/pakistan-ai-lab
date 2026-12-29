import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route(/google/, (route) => route.abort());
  await page.goto("/");
});

test("all eight courses are listed and open their details", async ({
  page,
}) => {
  await expect(page.getByTestId(/^course-card-/)).toHaveCount(8);

  await page.getByRole("link", { name: "Read more about Python" }).click();
  await expect(page).toHaveURL(/\/courses\/python\/$/);
  await expect(
    page.getByRole("heading", { level: 1, name: /Python Course/ }),
  ).toBeInViewport();
});

test("a card's WhatsApp link names the course", async ({ page }) => {
  const link = page.getByRole("link", {
    name: "Ask on WhatsApp about SEO + WordPress",
  });
  const url = new URL((await link.getAttribute("href"))!);
  expect(url.searchParams.get("text")).toBe(
    "Assalam o alaikum, I want details of the SEO + WordPress course.",
  );
});

test("the contact form writes a WhatsApp message", async ({ page }) => {
  await page.route("https://wa.me/**", (route) =>
    route.fulfill({ body: "WhatsApp" }),
  );
  await page.getByLabel("Your name").fill("Ayesha");
  await page.getByLabel("Course or service").selectOption("Python");
  await page.getByRole("button", { name: "Send on WhatsApp" }).click();
  await page.waitForURL("https://wa.me/**");
  expect(new URL(page.url()).searchParams.get("text")).toBe(
    "Assalam o alaikum, my name is Ayesha. I want details of the Python course.",
  );
});

test("the carousel arrows and dots change the picture", async ({ page }) => {
  const carousel = page.getByTestId("lab-carousel");
  const dot = (number: number) =>
    carousel.getByRole("button", { name: `Show picture ${number} of 3` });

  await dot(3).click();
  await expect(dot(3)).toHaveAttribute("aria-current", "true");
  await carousel.getByRole("button", { name: "Next picture" }).click();
  await expect(dot(1)).toHaveAttribute("aria-current", "true");
  await carousel.getByRole("button", { name: "Previous picture" }).click();
  await expect(dot(3)).toHaveAttribute("aria-current", "true");
  await expect(
    carousel.getByRole("button", { name: "Play pictures" }),
  ).toBeVisible();
});

test("the Google reviews carousel moves and can be paused", async ({
  page,
}) => {
  const carousel = page.getByTestId("review-carousel");
  const row = carousel.getByRole("list", { name: "Reviews" });
  const position = () => row.evaluate((element) => element.scrollLeft);
  await carousel.scrollIntoViewIfNeeded();
  await carousel.getByRole("button", { name: "Next review" }).click();
  await expect.poll(position).toBeGreaterThan(100);
  await expect(
    carousel.getByRole("button", { name: "Play reviews" }),
  ).toBeVisible();
  await carousel.getByRole("button", { name: "Previous review" }).click();
  await expect.poll(position).toBeLessThan(5);
});

test("the review button opens Google's review form", async ({ page }) => {
  await expect(
    page.getByRole("link", { name: "Add a review" }),
  ).toHaveAttribute("href", "https://g.page/r/CXJrcf5kpEZNEAI/review");
});

test("the hero network runs and the numbers count up", async ({ page }) => {
  await expect(page.locator(".hero-network")).toHaveAttribute(
    "data-running",
    "true",
  );
  const stats = page.getByRole("region", { name: "The lab in numbers" });
  await stats.scrollIntoViewIfNeeded();
  await expect(stats.locator("[data-count]")).toHaveText([
    "8",
    "4.8",
    "23",
    "2",
  ]);
});

test("the moving strip can be paused", async ({ page }) => {
  await page.getByRole("button", { name: "Pause moving text" }).click();
  await expect(page.locator(".marquee-track")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
});

test("sections appear when they are scrolled to", async ({ page }) => {
  const heading = page.getByRole("heading", {
    name: "Which artificial intelligence course should you choose?",
  });
  const block = page.locator("[data-reveal]", { has: heading });
  await expect(block).toHaveClass(/before-reveal/);
  await heading.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  await expect(block).not.toHaveClass(/before-reveal/);
  await expect(block).toHaveCSS("opacity", "1");
});

test("the map loads only when the visitor reaches it", async ({ page }) => {
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.getByTestId("google-map").scrollIntoViewIfNeeded();
  await expect(page.locator("iframe")).toHaveAttribute("title", /Google Maps/);
});

test("the phone menu opens a drawer, closes and navigates", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The menu button is for small screens");
  const button = page.getByRole("button", { name: "Open menu" });
  const drawer = page.getByRole("dialog", { name: "Menu" });

  await button.click();
  await expect(drawer).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(button).toBeFocused();

  await button.click();
  await drawer.getByRole("button", { name: "Close menu" }).click();
  await expect(drawer).toBeHidden();

  // A tap on the dimmed area beside the drawer closes it too.
  await button.click();
  await expect(drawer).toBeInViewport({ ratio: 1 });
  await page.mouse.click(20, 300);
  await expect(drawer).toBeHidden();

  await button.click();
  await drawer.getByRole("link", { name: "FAQs" }).click();
  await expect(page).toHaveURL(/\/faqs\/$/);
  await expect(drawer).toBeHidden();
});

test("the ring follows the mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones have no mouse");
  const ring = page.locator(".mouse-ring");
  await expect(async () => {
    await page.mouse.move(300, 300);
    await page.mouse.move(320, 320);
    await expect(ring).toHaveAttribute("data-shown", "true", { timeout: 200 });
  }).toPass();
  await page.getByRole("link", { name: "See all courses" }).hover();
  await expect(ring).toHaveAttribute("data-active", "true");
});

test("the Courses menu opens a course page", async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones use the drawer");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Courses", exact: true }).hover();
  await nav.getByRole("link", { name: "Machine Learning" }).click();
  await expect(page).toHaveURL(/\/courses\/machine-learning\/$/);
});

test("the form can ask about a service", async ({ page }) => {
  await page.route("https://wa.me/**", (route) =>
    route.fulfill({ body: "WhatsApp" }),
  );
  await page.getByLabel("Course or service").selectOption("SEO Services");
  await page.getByRole("button", { name: "Send on WhatsApp" }).click();
  await page.waitForURL("https://wa.me/**");
  expect(new URL(page.url()).searchParams.get("text")).toContain(
    "SEO Services",
  );
});
