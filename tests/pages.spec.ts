import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /AI Course in Narowal/ },
  { path: "/services/", heading: "Software development services" },
  {
    path: "/services/website-development/",
    heading: "Website Development Services",
  },
  {
    path: "/services/vibe-code-fixing/",
    heading: "Vibe Coded App and Website Error Fixing",
  },
  { path: "/courses/", heading: "IT courses in Narowal" },
  {
    path: "/courses/python/",
    heading: "Python Course in Narowal for Beginners",
  },
  {
    path: "/courses/seo-wordpress/",
    heading: "SEO Course in Narowal with WordPress",
  },
  { path: "/about/", heading: /About Pakistan Artificial/ },
  { path: "/faqs/", heading: /Questions about our courses and services/ },
  { path: "/news/", heading: "News from the lab" },
  { path: "/contact/", heading: "Contact the lab" },
  {
    path: "/news/python-to-machine-learning/",
    heading: /From Python to Machine Learning/,
  },
  { path: "/privacy-policy/", heading: "Privacy Policy" },
  { path: "/terms-and-conditions/", heading: "Terms and Conditions" },
];

test.use({ contextOptions: { reducedMotion: "reduce" } });

// The tests check our own pages, not Google's.
test.beforeEach(async ({ page }) => {
  await page.route(/google/, (route) => route.abort());
});

for (const { path, heading } of pages) {
  test(`${path} is complete and accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto(path);

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(heading);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.pakailab.pk${path}`,
    );

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    const { violations } = await new AxeBuilder({ page })
      .exclude("iframe")
      .analyze();
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("every internal link and picture works", async ({ page, request }) => {
  const targets = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    const found = await page.evaluate(() => [
      ...[...document.querySelectorAll<HTMLAnchorElement>("a[href]")].map(
        (link) => link.href,
      ),
      ...[...document.images].flatMap((image) =>
        image.srcset.split(", ").map((item) => {
          return new URL(item.split(" ")[0], location.href).href;
        }),
      ),
    ]);
    found
      .filter((url) => new URL(url).hostname === "localhost")
      .forEach((url) => targets.add(url));
  }

  for (const url of targets) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
    const { hash } = new URL(url);
    if (hash) {
      expect(await response.text(), url).toContain(`id="${hash.slice(1)}"`);
    }
  }
});

test("every page has its own title and description", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>https:[/][/][^/]+([^<]*)/g)].map(
    (match) => match[1],
  );
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    const html = await (await request.get(path)).text();
    titles.add(html.match(/<title>([^<]*)/)![1]);
    descriptions.add(html.match(/name="description" content="([^"]*)/)![1]);
  }
  expect(paths.length).toBeGreaterThan(25);
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
});
