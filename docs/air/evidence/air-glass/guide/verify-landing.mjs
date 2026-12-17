import assert from "node:assert/strict";
import { productivityTools, experiments } from "../../../../../src/data/tools.ts";
import { controlScale, reviewSizes } from "../layout.mjs";
import { read, air } from "./source.mjs";

async function inspect(root, { zoom, expected, apps, kerr }) {
  root.style.fontSize = zoom + "%";
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const box = (node) => node.getBoundingClientRect();
  const check = (ok, label) => {
    if (!ok) throw Error([innerWidth, innerHeight, zoom, label].join(" · "));
  };
  check(root.scrollWidth <= innerWidth && !window.resizeWarning, "document fit");
  const menu = $("#menu");
  const first = box(menu.offsetWidth ? $("summary") : $("header nav"));
  check(box($(".air-page-brand")).right <= first.left, "brand and navigation");
  const [web, mac] = all(".air-hero-actions a");
  check(box(web).width === box(mac).width && box(web).height === box(mac).height, "equal routes");
  if (zoom === 100) {
    const face = parseFloat(getComputedStyle(web, "::before").height);
    check(face === expected, "action face " + face + " expected " + expected);
  }
  const targets = all(".hangers input").map(box);
  for (const [i, a] of targets.entries()) {
    check(a.width >= 44 && a.height >= 44, "touch target");
    check(
      targets
        .slice(i + 1)
        .every(
          (b) => a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom,
        ),
      "independent targets",
    );
  }
  check(targets.length === apps.length, "every app available");
  for (const group of all(".directory")) {
    const articles = [...group.querySelectorAll("article")];
    if (box(articles[0]).top === box(articles[1]).top) {
      for (const row of ["p", ".platform", ".byline"]) {
        const lines = articles.map((article) => box(article.querySelector(row)).top);
        check(Math.max(...lines) - Math.min(...lines) < 1, "aligned " + row);
      }
    }
  }
  const caption = box($(".caption"));
  for (const app of apps) {
    const input = $('.hangers input[value="' + app.slug + '"]');
    input.click();
    const active = $(".caption a:not([aria-hidden])");
    check(input.checked && active.dataset.app === app.slug, "current preview");
    check(
      active.getAttribute("href") === app.href && active.textContent.includes(app.name),
      "preview link",
    );
    if (app.platformType === "macos")
      check(active.innerText.includes(app.platform), "minimum version");
    const { width, height, top } = box(active);
    check(
      width === caption.width && height === caption.height && top === caption.top,
      "stable caption",
    );
    const row = $("#app-" + app.slug).closest("article");
    const [link, source] = row.querySelectorAll("a");
    check(
      link.getAttribute("href") === app.href && source.getAttribute("href") === app.repo,
      "app and source links",
    );
    check(row.querySelector(".platform").textContent === app.platform, "platform");
    check(app.status === "Live" || row.textContent.includes(app.status), "release");
  }
  check(
    $("#experiments h3 a").getAttribute("href") === kerr.href &&
      $("#experiments p + a").getAttribute("href") === kerr.repo,
    "experiment links",
  );
  for (const link of all("a")) {
    const href = link.getAttribute("href");
    if (href.startsWith("#")) check(document.getElementById(href.slice(1)), "missing " + href);
    else
      check(
        link.protocol === "https:" &&
          link.target === "_blank" &&
          link.relList.contains("noopener") &&
          link.relList.contains("noreferrer"),
        "isolated link",
      );
  }
  check(all("footer nav a").length === 5, "footer routes");
  for (const node of all(
    "h1, h2, h3, p, .caption a, summary, .face, .air-page-nav a, footer nav a",
  ))
    check(
      !node.clientWidth || node.scrollWidth <= node.clientWidth + 1,
      "line fit " + node.innerText,
    );
}

async function journey(page, study) {
  const item = (selector) => study.locator(selector);
  await item("#menu summary").tap();
  await item("#menu a").first().focus();
  await page.keyboard.press("Escape");
  await item("#menu:not([open]) summary:focus").waitFor();
  await item("#menu summary").tap();
  await item('#menu [href="#tools"]').tap();
  await item("#tools:focus").waitFor();
  await item('.group-heading [href="#macos-title"]').tap();
  await item("#macos-title:focus").waitFor();
  await item('.group-heading [href="#web-title"]').tap();
  await item("#web-title:focus").waitFor();
  await item(".face:last-child").tap();
  await item("#macos-title:focus").waitFor();
  for (const shelf of await item(".shelf").all()) {
    await shelf.scrollIntoViewIfNeeded();
    assert(
      await shelf.evaluate((node) => {
        const { left, top, width, height } = node.getBoundingClientRect();
        return (
          document.elementFromPoint(left + width / 2, top + height / 2)?.closest("a") ===
          node.parentNode.querySelector("h3 a")
        );
      }),
      "one destination for artwork and name",
    );
  }
  await item('[value="drop"]').tap();
  await page.keyboard.press("ArrowRight");
  await item('[value="roll"]:checked').waitFor();
  await page.keyboard.press("Tab");
  await item('.caption [data-app="roll"]:focus').waitFor();
  for (const id of ["privacy", "open-code", "care"]) {
    const summary = item("#" + id + " summary");
    await summary.evaluate((s) => s.scrollIntoView({ block: "center" }));
    const before = await summary.boundingBox();
    await summary.press("Enter");
    assert(
      await item("#" + id + " .more").evaluate((row) =>
        [...row.querySelectorAll("svg")].every((icon) => getComputedStyle(icon).rotate === "none"),
      ),
      "only the disclosure chevron turns",
    );
    await item("#" + id + " button").click();
    await item("#" + id + ":not([open]) summary:focus").waitFor();
    assert(Math.abs(before.y - (await summary.boundingBox()).y) < 1, "retain reading line");
  }
  await item("#privacy summary").press("Enter");
  await page.keyboard.press("Escape");
  await item("#privacy:not([open]) summary:focus").waitFor();
  await page.keyboard.press("Escape");
  await page.waitForSelector("#launch:focus");
  assert.equal(await page.evaluate(() => location.hash), "#reading/1");
}

export async function verifyLanding(open) {
  const sizes = [...reviewSizes(read(air + "contract.md")), [740, 360], [820, 1180], [320, 320]];
  let count = 0;
  for (const theme of ["light", "dark"]) {
    const page = await open(390, 844, theme);
    await page.evaluate(() => document.querySelector('#index [href="#reading/1"]').click());
    await page.click("#launch");
    const study = page.frameLocator("#demo iframe");
    const root = study.locator("html");
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const frame = await root.evaluate(() => [
        innerWidth,
        innerHeight,
        matchMedia("(any-pointer: coarse)").matches,
      ]);
      const expected = controlScale(...frame).actionFace;
      for (const zoom of [100, 200]) {
        await root.evaluate(inspect, {
          zoom,
          expected,
          apps: productivityTools,
          kerr: experiments[0],
        });
        count++;
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await root.evaluate((el) => el.style.removeProperty("font-size"));
    if (theme === "dark") await page.emulateMedia({ forcedColors: "active" });
    await journey(page, study);
    await page.close();
  }
  console.log(
    "Verified",
    count,
    "landing layouts, registry links, platform jumps and reading return.",
  );
}
