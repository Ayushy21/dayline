// Run with Playwright installed against the local server or a deployed URL.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.argv[2] || "http://127.0.0.1:8063/";

async function check(browser, width, height) {
  const page = await browser.newPage({
    viewport: { width, height }, hasTouch: width < 800,
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", r => { if (r.status() >= 400) errors.push(r.url()) });
  const click = sel => page.locator(sel).first().click();
  const count = async (sel, n) => assert.equal(await page.locator(sel).count(), n, sel);
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), "horizontal overflow on " + page.url());
  const message = async () => {
    const box = await page.locator("blockquote").boundingBox();
    assert.ok(box.y >= 0 && box.y + box.height <= height, "message outside first screen");
  };
  const nav = async route => {
    if (width <= 930) await click("[data-menu]");
    await click(`#rail a[href="#${route}"]`);
    await page.waitForURL("**/#" + route);
    await fits();
  };
  const shot = async name => {
    if (process.env.PREVIEWS && width === 1440) {
      await page.screenshot({ path: process.env.PREVIEWS + "/" + name + ".png" });
    }
  };

  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForSelector("blockquote");
  await fits();
  await message();
  await count(".queue .row", 10);
  await shot("home");
  await click('[data-tab="us"]');
  await count(".queue .row", 6);
  await click('[data-tab="client"]');
  await count(".queue .row", 4);
  await page.selectOption("#filter", "finance");
  await count(".queue .row", 2);
  await click(".call a");
  await page.waitForSelector("#progress");
  await message();
  await fits();
  await count(".queue .row", 5);
  await shot("brief");
  await click("[data-topic]");
  assert.equal(await page.innerText("#progress"), "1 of 5");
  await click("[data-copy]");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  assert.match(copied, /Nina Patel/);
  for (const group of ["Projects", "Clients", "Finance", "Hiring", "Sales"]) assert.ok(copied.includes(group));
  await click('[data-item="cut"]');
  await click("[data-toggle]");
  await count(".queue > .row", 4);
  await nav("home");
  await count(".queue > .row", 9);
  await click("summary");
  await click('.resolved [data-item="cut"]');
  await click("[data-toggle]");
  await count(".queue > .row", 10);
  for (const app of ["projects", "clients", "finance", "hiring", "sales"]) {
    await nav(app);
    await count(".queue > .row", 3);
  }
  await page.selectOption("#role", "editor");
  await page.waitForSelector("blockquote");
  await count(".queue > .row", 5);
  await count("#rail .app-icon", 2);
  await count(".event", 3);
  await page.waitForSelector("#notice:empty", { state: "attached" });
  await shot("editor");
  await click("[data-search]");
  await page.fill("#query", "invoice");
  await count("#matches .row", 0);
  await page.fill("#query", "revised");
  await click("#matches .row");
  await click(".actions a");
  await count(".queue > .row", 2);
  assert.equal(await page.innerText("#progress"), "1 of 2");
  await click("[data-copy]");
  assert.doesNotMatch(await page.evaluate(() => navigator.clipboard.readText()), /Finance|Hiring|Sales/);
  await page.goto(base + "?role=editor#finance");
  await page.waitForSelector("blockquote");
  assert.match(await page.innerText("h1"), /Leo/);
  await page.selectOption("#role", "lead");
  await nav("clients");
  for (const id of ["bloom", "north", "kilo"]) {
    await nav("clients/" + id);
    await message();
    await count(".queue .row", 5);
  }
  await nav("system");
  await count(".samples:last-child .spec", 8);
  await click('[data-tab="later"]');
  await page.fill("#example", "card");
  await count(".samples:last-child .spec:visible", 3);
  await fits();
  assert.deepEqual(errors, []);
  console.log("Passed at", width, height);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    await Promise.all([[1440, 900], [1280, 800], [390, 844], [320, 568]]
      .map(([width, height]) => check(browser, width, height)));
  } finally { await browser.close() }
})();
