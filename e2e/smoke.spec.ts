import { test, expect } from "@playwright/test";

const ROUTES = ["/", "/books", "/works", "/books/hopeless-romantic", "/books/boys-raised-in-silence", "/books/my-father", "/books/poems-black-boy", "/speaking", "/podcast", "/sports", "/press", "/contact"];

// Every route shows a full-screen "First Edition" welcome overlay on a
// visitor's first-ever page view (see FirstEditionOverlay.tsx). Mark it
// as already-seen so tests exercise the actual page, same as a returning
// visitor would see, instead of racing the overlay's mount timing.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("kiminou-first-edition-seen", "1");
    sessionStorage.setItem("kiminou-green-room-entered", "1");
  });
});

for (const route of ROUTES) {
  test(`${route} loads without console errors and renders an H1`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("h1").first()).toBeVisible({ timeout: 10_000 });

    expect(errors, `console/page errors on ${route}:\n${errors.join("\n")}`).toEqual([]);
  });
}

test("skip link points at a real, focusable landmark", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: /skip to content/i });
  await expect(skipLink).toHaveAttribute("href", "#main-content");
  await expect(page.locator("#main-content")).toHaveCount(1);
});

test("primary nav links all resolve to a real page (no 404s)", async ({ page, request }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: /main navigation/i });
  await expect(nav).toBeVisible({ timeout: 10_000 });
  const hrefs = await nav.locator("a[href^='/']").evaluateAll((links) =>
    links.map((l) => (l as HTMLAnchorElement).getAttribute("href")).filter(Boolean),
  );

  expect(hrefs.length).toBeGreaterThan(0);

  for (const href of hrefs as string[]) {
    const response = await request.get(href!);
    expect(response.ok(), `${href} returned ${response.status()}`).toBeTruthy();
  }
});

test("footer links all resolve (internal routes only)", async ({ page, request }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer).toBeVisible({ timeout: 10_000 });
  const hrefs = await footer.locator("a[href^='/']").evaluateAll((links) =>
    links.map((l) => (l as HTMLAnchorElement).getAttribute("href")).filter(Boolean),
  );

  const unique = [...new Set(hrefs as string[])];
  expect(unique.length).toBeGreaterThan(0);

  for (const href of unique) {
    const response = await request.get(href);
    expect(response.ok(), `${href} returned ${response.status()}`).toBeTruthy();
  }
});

test("/podcast lists episodes from the build-time feed with playable audio", async ({ page }) => {
  await page.goto("/podcast");
  await expect(page.getByRole("heading", { level: 1, name: "KimYaps" })).toBeVisible({ timeout: 10_000 });
  // The list renders after /podcast-episodes.json loads; wait on its status line, not a fixed race.
  await expect(page.getByText(/\d+ episodes, newest first\./)).toBeVisible({ timeout: 30_000 });
  const episodes = page.locator("ol > li");
  expect(await episodes.count()).toBeGreaterThan(5);
  await expect(episodes.first().locator("audio source")).toHaveAttribute("src", /^https:\/\//);
});

test("every book cover image on /books resolves", async ({ page, request }) => {
  const response = await request.get("/books.json");
  const books = (await response.json()) as { id: string; cover: string }[];
  for (const book of books) {
    const cover = await request.get(book.cover);
    expect(cover.ok(), `${book.id} cover ${book.cover} returned ${cover.status()}`).toBeTruthy();
  }
});


test("home opens first, retired Work redirects, and Bio remains available", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("hero-section")).toBeVisible({ timeout: 10_000 });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav.locator("a").first()).toHaveAttribute("href", "/");
  await expect(page.locator('a[href="/work"]')).toHaveCount(0);
  await page.goto("/work");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId("hero-section")).toBeVisible({ timeout: 10_000 });
  await page.goto("/author");
  await expect(page).toHaveURL(/\/author$/);
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 10_000 });
});


test("official biography and maternal genealogy are consistent", async ({ page }) => {
  await page.goto("/author");
  await expect(page.getByTestId("official-biography")).toContainText("ten distinct published books");
  await expect(page.getByTestId("official-biography")).toContainText("Spirit Fire Review");
  const tree = page.getByTestId("maternal-family-tree");
  await expect(tree).toContainText("Rev. Elisha Bonaparte McNair");
  await expect(tree).toContainText("Ronald Knox");
  await expect(tree).toContainText("RaShida Knox");
  await page.goto("/about");
  await expect(page.getByTestId("official-biography")).toContainText("ten distinct published books");
});

test("publication status and current site updates", async ({page}) => {
  await page.goto("/press");
  await expect(page.getByRole("heading",{name:"Accepted & Forthcoming"})).toBeVisible();
  await expect(page.locator("#forthcoming")).toContainText("Spirit Fire Review");
  await page.goto("/author");
  await expect(page.getByTestId("family-archive-branches")).toContainText("McNair branch");
  await page.goto("/now");
  await expect(page.getByText("Last updated · December 13, 2026")).toBeVisible();
  await page.goto("/podcast");
  await expect(page.getByRole("searchbox")).toBeVisible();
});

 test("archive and catalog discovery controls", async ({page}) => {
  await page.goto("/press#literary-archive");
  await page.getByRole("searchbox",{name:"Search literary records"}).fill("Spirit Fire Review");
  await expect(page.locator("#forthcoming")).toContainText("Father in the Airport");
  await page.goto("/author#lineage");
  await page.getByRole("searchbox",{name:"Search relatives"}).fill("Ronald");
  await expect(page.getByRole("searchbox",{name:"Search relatives"})).toHaveValue("Ronald");
  await expect(page.getByText("Maternal grandfather",{exact:true})).toBeVisible();
  await page.goto("/books#browse-books");
  await page.getByRole("searchbox",{name:"Search books"}).fill("Solomon");
  await expect(page.locator("#browse-books")).toContainText("The Spirit of Solomon");
});

 test("global search returns family and literary results",async({page})=>{await page.goto("/search");const box=page.getByRole("searchbox");await box.fill("Faye McNair");await expect(page.getByRole("link",{name:"Dr. Faye McNair-Knox",exact:true})).toBeVisible();await box.fill("Father in the Airport");await expect(page.getByRole("link",{name:"Father in the Airport",exact:true})).toBeVisible();});
 test("print press kit preserves publication status",async({page})=>{await page.goto("/press/print");await expect(page.getByRole("heading",{name:"Accepted & Forthcoming"})).toBeVisible();await expect(page.getByRole("button",{name:"Print / Save as PDF"})).toBeVisible();});
 test("owner portal fails closed without credentials",async({request})=>{const response=await request.get("/api/owner-profile");expect([401,503]).toContain(response.status());});

 for(const route of ["/search","/press/print","/admin/owner"]){test("direct entry returns 200: "+route,async({page})=>{const response=await page.goto(route);expect(response?.status()).toBe(200);await expect(page.locator("main h1")).toBeVisible();});}
