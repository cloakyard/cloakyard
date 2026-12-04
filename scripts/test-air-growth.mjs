/** Check the production logo mobile and its real directory with a Playwright browser. */
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { productivityTools } from "../src/data/tools.ts";

const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [990, 600],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];

/** Sample the actual paint stack at the old desktop clipping edge. A bright
 * swatch travels in the exact layer used by the glass: opaque copy backplates
 * replace its pixels even when the glass element itself reports opacity 1. */
async function verifyUnmaskedGlass(page) {
  const samples = [];
  // At this scroll offset the old 1440px composition drew the PDF across the
  // empty right side of the hero copy. A corrected route can avoid it entirely.
  await page.evaluate(() => scrollTo({ top: 185, behavior: "instant" }));
  for (const [selector, x, y] of [
    [".hero-copy", 0.84, 0.76],
    [".tool-group-heading h2", 0.62, 0.08],
    [".tool-info", 0.94, 0.52],
  ]) {
    const obstacle = page.locator(selector).first();
    await obstacle.scrollIntoViewIfNeeded();
    // Hold the actual pre-wipe pose. Sampling mid-animation previously let
    // the result depend on whether the veil had already passed this pixel.
    if (selector === ".tool-info") {
      await page.waitForFunction(
        () => document.querySelector(".tool-info").dataset.airReveal === "",
      );
      await obstacle.evaluate((node) => {
        node.dataset.airReveal = "pending";
      });
    }
    await obstacle.evaluate(
      (node, [x, y]) => {
        const box = node.getBoundingClientRect();
        const layer = document.querySelector(".paper-transit-layer");
        const origin = layer.getBoundingClientRect();
        const sample = document.createElement("span");
        sample.dataset.glassPaintSample = "";
        Object.assign(sample.style, {
          position: "absolute",
          width: "12px",
          height: "4px",
          zIndex: 1,
          left: Math.round(box.left + box.width * x - origin.left - 6) + "px",
          top: Math.round(box.top + box.height * y - origin.top - 2) + "px",
          background: "rgb(240, 0, 220)",
        });
        layer.append(sample);
      },
      [x, y],
    );
    const sample = page.locator("[data-glass-paint-sample]");
    try {
      const png = await sample.screenshot({ scale: "css" });
      const visible = await page.evaluate(
        async (bytes) => {
          const image = await createImageBitmap(
            new Blob([new Uint8Array(bytes)], { type: "image/png" }),
          );
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(image, 0, 0);
          image.close();
          const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
          let surviving = 0;
          for (let i = 0; i < data.length; i += 4) {
            if (data[i] > 210 && data[i + 1] < 35 && data[i + 2] > 190) surviving++;
          }
          return surviving / (canvas.width * canvas.height);
        },
        [...png],
      );
      assert.ok(
        visible > 0.55,
        `${selector} masks the glass plane (${Math.round(visible * 100)}% visible)`,
      );
      samples.push({ selector, visible });
    } finally {
      await sample.evaluate((node) => node.remove());
      if (selector === ".tool-info")
        await obstacle.evaluate((node) => {
          node.dataset.airReveal = "";
        });
    }
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  return samples;
}

/** Scroll the actual painted objects past words, including the first platform
 * heading. Ink keeps its own bounds even while an editorial reveal is playing. */
async function verifyTextClearance(page, readers, pieces = "[data-paper-transit]") {
  await page.evaluate(
    async ({ readers, pieces }) => {
      scrollTo({ top: 0, behavior: "instant" });
      const obstacles = [];
      let end = 0;
      for (const block of document.querySelectorAll(readers)) {
        end = Math.max(end, block.getBoundingClientRect().bottom + scrollY);
        const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          for (const match of node.textContent.matchAll(/\S+/g)) {
            const range = document.createRange();
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);
            obstacles.push(range);
          }
        }
        obstacles.push(...block.querySelectorAll("a, button"));
      }
      const ornaments = [...document.querySelectorAll(pieces)];
      const front = document.querySelector('[data-paper-transit="pdf"]');
      const back = document.querySelector('[data-paper-transit="drop"]');
      const threeColumns =
        getComputedStyle(document.querySelector(".tool-list")).gridTemplateColumns.split(" ")
          .length === 3;
      let checked = false;
      for (let y = 0; y < end; y += 12) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        for (const piece of ornaments) {
          if (piece.hidden || Number(getComputedStyle(piece).opacity) < 0.5) continue;
          const a = piece.getBoundingClientRect();
          if (a.top >= innerHeight || a.bottom <= 0) continue;
          checked = true;
          for (const obstacle of obstacles) {
            const b = obstacle.getBoundingClientRect();
            const dx = Math.min(a.right, b.right, innerWidth) - Math.max(a.left, b.left, 0);
            const dy = Math.min(a.bottom, b.bottom, innerHeight) - Math.max(a.top, b.top, 0);
            if (dx > 2 && dy > 2)
              throw new Error(
                `${piece.dataset.paperTransit} crossed “${obstacle.textContent ?? obstacle}” at ${innerWidth}×${innerHeight}, scroll ${scrollY}`,
              );
          }
        }
        if (threeColumns && front && back && !front.hidden && !back.hidden) {
          const a = front.getBoundingClientRect();
          const b = back.getBoundingClientRect();
          const dx = a.x + a.width / 2 - b.x - b.width / 2;
          const dy = a.y + a.height / 2 - b.y - b.height / 2;
          if (Math.hypot(dx, dy) < Math.min(a.width, b.width) * 0.22)
            throw new Error(`First-column logos obscure one another at scroll ${scrollY}`);
        }
      }
      if (!obstacles.length || !checked)
        throw new Error("Clearance sweep must see both text and glass");
      scrollTo({ top: 0, behavior: "instant" });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    },
    { readers, pieces },
  );
}

/** Build a real second branch without changing the checkout or the preview
 * under test. The original first six shelves must enter locally after selection. */
export async function verifySeventhAppClearance(browser) {
  const { build, preview } = await import("vite");
  const outDir = await mkdtemp(resolve(tmpdir(), "yard-seventh-shelf-"));
  const root = fileURLToPath(new URL("../", import.meta.url));
  const context = await browser.newContext();
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
  });
  let server;
  try {
    const config = { root, logLevel: "error", build: { outDir, emptyOutDir: true } };
    await build({
      ...config,
      plugins: [
        {
          name: "seven-shelf-fixture",
          enforce: "pre",
          transform(code, id) {
            if (id !== resolve(root, "src/data/tools.ts")) return;
            return (
              code +
              `
productivityTools.splice(6, Infinity, {
          ...productivityTools[0], slug: "seventh-shelf", name: "Seventh shelf", platformType: "macos"
        });`
            );
          },
        },
      ],
    });
    server = await preview({ ...config, preview: { host: "127.0.0.1", port: 0 } });
    const page = await context.newPage();
    for (const [width, height] of [
      [390, 844],
      [990, 600],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(server.resolvedUrls.local[0]);
      await page.locator(".paper-transit-layer").waitFor();
      await page.getByRole("button", { name: "Next branch" }).click();
      await page.locator('[data-paper-piece="seventh-shelf"]').waitFor();
      assert.equal(await page.locator("[data-paper-piece]").count(), 1);
      assert.equal(await page.locator("[data-paper-slot]").count(), 7);
      const expected = new URL(productivityTools[0].logo, page.url()).href;
      await page.waitForFunction((expected) => {
        const stage = document.querySelector('[data-paper-piece="seventh-shelf"]');
        const shelf = document.querySelector('[data-paper-slot="seventh-shelf"] img');
        return [stage, shelf].every((img) => img.complete && img.currentSrc === expected);
      }, expected);
      await verifyTextClearance(
        page,
        ".tool-group:first-child :is(.tool-info, .tool-group-heading)",
        '[data-paper-transit]:not([data-paper-transit="seventh-shelf"])',
      );
    }
  } finally {
    await context.close();
    if (server) await server.close();
    await rm(outDir, { recursive: true, force: true });
  }
}

/** Exercise the rendered boundaries; do not copy the animation's scroll timings. */
async function verifyPaperHandoffs(page) {
  return page.evaluate(async () => {
    const nextFrame = () => new Promise(requestAnimationFrame);
    async function seek(y) {
      scrollTo({ top: Math.round(y), behavior: "instant" });
      await nextFrame();
      await nextFrame();
    }
    function opacity(node) {
      if (!node.getClientRects().length) return 0;
      let amount = 1;
      for (let ancestor = node; ancestor; ancestor = ancestor.parentElement) {
        const style = getComputedStyle(ancestor);
        if (style.visibility !== "visible") return 0;
        amount *= Number(style.opacity);
      }
      return amount;
    }
    // First whole scroll pixel at which the ownership condition is true.
    async function boundary(high, condition) {
      let low = 0;
      while (high - low > 1) {
        const middle = Math.floor((low + high) / 2);
        await seek(middle);
        if (condition()) high = middle;
        else low = middle;
      }
      return high;
    }
    function sameBounds(first, second) {
      return ["left", "top", "width", "height"].every(
        (key) => Math.abs(first[key] - second[key]) < 2,
      );
    }
    const hero = document.querySelector("[data-paper-hero]");
    const wires = hero.querySelector(".paper-wires");
    const sources = hero.querySelectorAll("img[data-paper-piece]");
    const singleBranch = sources.length === document.querySelectorAll("[data-paper-slot]").length;
    const compact =
      getComputedStyle(document.querySelector(".tool-list")).gridTemplateColumns.split(" ")
        .length === 1;
    const records = [];
    for (const source of sources) {
      const slug = source.dataset.paperPiece;
      const shell = document.querySelector(`[data-paper-slot="${slug}"]`);
      const shelf = shell.querySelector("img");
      const flyer = document.querySelector(`[data-paper-transit="${slug}"]`);
      const grip = hero.querySelector(`[data-paper-grip="${slug}"]`);
      function check(test, message) {
        if (!test) throw new Error(`${innerWidth}px ${slug} at scroll ${scrollY}: ${message}`);
      }
      await seek(0);
      const resting = source.getBoundingClientRect();
      const slot = shelf.getBoundingClientRect();
      // Bring the shelf into the upper quarter of the viewport, where the object
      // must be available for its real directory interaction.
      const inShelf = Math.max(0, Math.round(slot.top + slot.height / 2 - innerHeight * 0.2));
      await seek(inShelf);
      check(opacity(shelf) > 0.98, "visible resting paper is missing from its shelf");
      const lifts = await boundary(inShelf, () => source.hasAttribute("data-paper-travelling"));
      const lands = await boundary(inShelf, () => !shelf.hasAttribute("data-paper-travelling"));
      check(lands > lifts + 4, "no scroll interval between hero and shelf");
      const stops = [
        { y: 0, owner: source },
        { y: lifts - 1, owner: source },
        { y: lifts, owner: flyer, matches: source },
        ...[0.15, 0.3, 0.5, 0.7, 0.85].map((t) => ({
          y: Math.round(lifts + (lands - lifts) * t),
          owner: flyer,
        })),
        { y: lands - 1, owner: flyer, matches: shelf },
        { y: lands, owner: shelf },
        { y: inShelf, owner: shelf },
      ];
      const forwardFade = [];
      for (const reverse of [false, true]) {
        const stopsInOrder = reverse ? [...stops].reverse() : stops;
        for (const [index, stop] of stopsInOrder.entries()) {
          await seek(stop.y);
          const others = [source, flyer, shelf].filter((node) => node !== stop.owner);
          // A later branch can push a destination far outside the viewport.
          // Offscreen clones may be culled between the two visible handoffs.
          const distantFlight =
            !singleBranch && !stop.matches && stop.owner === flyer && flyer.hidden;
          check(
            distantFlight || opacity(stop.owner) > 0.98,
            `expected visible ${stop.owner.className || "hero paper"}`,
          );
          check(
            others.every((node) => opacity(node) < 0.02),
            "duplicate paper owners",
          );
          if (singleBranch && stop.owner === flyer) {
            const box = flyer.getBoundingClientRect();
            check(
              box.right > 0 &&
                box.left < innerWidth &&
                box.bottom > 0 &&
                (box.top < innerHeight || (compact && stop.matches !== source)),
              "travelling paper left the viewport before reaching its shelf",
            );
          }
          check(
            grip.disabled === (stop.owner !== source),
            "grip is out of sync with its own paper",
          );
          if (stop.matches)
            check(
              sameBounds(flyer.getBoundingClientRect(), stop.matches.getBoundingClientRect()),
              "paper jumps in position or size at handoff",
            );
          const alpha = opacity(wires);
          if (reverse) {
            check(
              Math.abs(forwardFade[stops.length - 1 - index] - alpha) < 0.02,
              "wire fade changes on reverse scroll",
            );
          } else {
            forwardFade.push(alpha);
          }
        }
      }
      check(
        sameBounds(source.getBoundingClientRect(), resting),
        "return did not restore the original resting pose",
      );
      if (!records.length) {
        check(
          forwardFade[0] > 0.98 && forwardFade.at(-1) < 0.02,
          "wire opacity never reaches both endpoints",
        );
        const intermediate = forwardFade.filter((a) => a > 0.02 && a < 0.98);
        check(
          new Set(intermediate.map((a) => Math.round(a * 100))).size >= 2,
          "wires disappear without an intermediate fade",
        );
        check(
          forwardFade.every((a, i) => i === 0 || a <= forwardFade[i - 1] + 0.01),
          "wire opacity increases during departure",
        );
      }
      records.push({ slug, lifts, lands });
    }
    if (compact && singleBranch && innerWidth === 390) {
      // At the native directory anchor, pockets farther down the page must not
      // queue against the entries the reader can see in the Web section.
      const directory = document.querySelector("#tools");
      directory.scrollIntoView({ block: "start", behavior: "instant" });
      await nextFrame();
      await nextFrame();
      const anchor = scrollY;
      const web = document.querySelector("#web-title").closest(".tool-group");
      const mac = document.querySelector("#macos-title").closest(".tool-group");
      const first = web.querySelector("[data-paper-slot]");
      if (first.hasAttribute("data-paper-away"))
        throw new Error("First Web shelf is empty at #tools");
      for (const slot of mac.querySelectorAll("[data-paper-slot]")) {
        const flyer = document.querySelector(`[data-paper-transit="${slot.dataset.paperSlot}"]`);
        if (
          !flyer.hidden &&
          flyer.getBoundingClientRect().top <
            Math.min(innerHeight, web.getBoundingClientRect().bottom)
        )
          throw new Error(
            `${slot.dataset.paperSlot} queued against the visible Web entries at #tools`,
          );
      }
      for (const { slug } of records) {
        const slot = document.querySelector(`[data-paper-slot="${slug}"]`);
        const box = slot.getBoundingClientRect();
        const midpoint = scrollY + (box.top + box.bottom - innerHeight) / 2;
        if (midpoint < anchor) continue;
        await seek(midpoint);
        if (slot.hasAttribute("data-paper-away") || opacity(slot.querySelector("img")) < 0.98)
          throw new Error(`${slug} still travelling at its own viewport midpoint`);
      }
    }
    // Revisit the reported macOS frame and every section below it in both
    // directions. A piece that already landed belongs to its interactive shelf.
    const landmarks = ["#macos-title", ".curiosity-inner", "#principles", "[data-paper-close]"];
    const depths = landmarks.map((selector) => {
      const box = document.querySelector(selector).getBoundingClientRect();
      return box.top + scrollY - 10;
    });
    depths.push(document.documentElement.scrollHeight - innerHeight);
    for (const depth of [...depths, ...depths.toReversed()]) {
      await seek(depth);
      for (const { slug, lands } of records) {
        if (scrollY < lands) continue;
        const slot = document.querySelector(`[data-paper-slot="${slug}"]`);
        const clone = document.querySelector(`[data-paper-transit="${slug}"]`);
        if (
          !clone.hidden ||
          slot.hasAttribute("data-paper-away") ||
          opacity(slot.querySelector("img")) < 0.98 ||
          getComputedStyle(slot.querySelector("button")).visibility !== "visible"
        ) {
          throw new Error(
            `${innerWidth}px ${slug} left its shelf at scroll ${scrollY} after docking at ${lands}`,
          );
        }
      }
    }
    await seek(0);
    return records;
  });
}

/** Isolate the pixels painted by one layer in the real stacked composition. */
async function paintedShare(page, frame, layer) {
  const capture = () => frame.screenshot({ scale: "css" });
  const before = await capture();
  const original = await layer.evaluate((el) => {
    const original = el.style.visibility;
    el.style.visibility = "hidden";
    return original;
  });
  let after;
  try {
    after = await capture();
  } finally {
    await layer.evaluate((el, value) => {
      el.style.visibility = value;
    }, original);
  }
  return page.evaluate(
    async (buffers) => {
      const [on, off] = await Promise.all(
        buffers.map(async (data) => {
          const image = await createImageBitmap(
            new Blob([new Uint8Array(data)], { type: "image/png" }),
          );
          const canvas = document.createElement("canvas");
          canvas.width = image.width;
          canvas.height = image.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(image, 0, 0);
          image.close();
          return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        }),
      );
      let count = 0;
      for (let i = 0; i < on.length; i += 4) {
        if (
          Math.max(
            Math.abs(on[i] - off[i]),
            Math.abs(on[i + 1] - off[i + 1]),
            Math.abs(on[i + 2] - off[i + 2]),
          ) >= 10
        )
          count++;
      }
      return (4 * count) / on.length;
    },
    [[...before], [...after]],
  );
}

async function verifyFolioLeaves(page) {
  const book = page.locator(".principle-portfolio");
  const frame = book.locator(".portfolio-scene");
  await frame.scrollIntoViewIfNeeded();
  for (const pose of [0, 1, 2]) {
    const choice = book.locator(".principle-choice").nth(pose);
    const plate = book.locator(`[data-folio-principle="${pose}"]`);
    assert.equal(await plate.locator("text").textContent(), await choice.textContent());
    await choice.evaluate((button) => button.click());
    await page.waitForFunction((pose) => {
      const book = document.querySelector(".principle-portfolio");
      return (
        Number(book.dataset.portfolio) === pose &&
        !book
          .querySelector(".portfolio-book")
          .getAnimations({ subtree: true })
          .some((a) => a.playState === "running")
      );
    }, pose);
    const ink = await paintedShare(page, frame, plate);
    assert.ok(
      ink > 0.001,
      `Principle ${pose + 1} must visibly print its own illustration and title (share ${ink})`,
    );
    if (pose === 0) {
      const coating = await paintedShare(page, frame, book.locator(".portfolio-cover"));
      assert.ok(
        coating > 0.018,
        "The closed translucent cover must add visible material while the paper remains readable",
      );
    }
  }
}

/** The disk follows the native view timeline in either scroll direction. */
async function verifyKerrPassage(page, reduced = false) {
  const result = await page.locator(".curiosity").evaluate(async (section) => {
    const disk = section.querySelector(".kerr-disk");
    const top = scrollY + section.getBoundingClientRect().top;
    const transforms = [];
    for (const height of [0.82, 0.18, 0.82]) {
      scrollTo({ top: top - height * innerHeight, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      transforms.push(getComputedStyle(disk).transform);
    }
    return {
      transforms,
      supported:
        CSS.supports("animation-timeline: view()") && CSS.supports("animation-range: 0% 100%"),
    };
  });
  const [early, later, reverse] = result.transforms;
  assert.equal(reverse, early, "Reverse scrolling must recover the same disk inclination");
  if (reduced || !result.supported) assert.equal(early, later, "The static disk must remain still");
  else assert.notEqual(early, later, "Scrolling the KERR chapter must open its disk");
}

/** Check the hinge and both page turns, including the journey between poses. */
async function verifyBook(page) {
  const book = page.locator(".principle-portfolio");
  await book.evaluate(async (el) => {
    const choices = el.querySelectorAll(".principle-choice");
    const binding = el.querySelector(".portfolio-binding");
    const leaf = el.querySelector(".portfolio-sheet-front");
    const cover = el.querySelector(".portfolio-cover");
    const middle = (node) => {
      const r = node.getBoundingClientRect();
      return r.x + r.width / 2;
    };
    const frame = () => new Promise(requestAnimationFrame);
    scrollTo({ top: 0, behavior: "instant" });
    await frame();
    await frame();
    choices[0].click();
    await frame();
    // Click on the same frame as the reading-line update, before React can
    // commit its automatic selection of the middle row.
    await new Promise((done) => {
      window.addEventListener(
        "scroll",
        () =>
          requestAnimationFrame(() => {
            choices[0].click();
            done();
          }),
        { once: true },
      );
      choices[1].closest(".principle").scrollIntoView({ block: "center", behavior: "instant" });
    });
    await frame();
    await frame();
    if (choices[0].getAttribute("aria-pressed") !== "true")
      throw new Error("A pending scroll selection replaced the reader's book choice");
    const spine = middle(binding);
    for (const pose of [0, 1, 2, 0]) {
      choices[pose].click();
      await frame();
      do {
        await frame();
        if (Math.abs(middle(binding) - spine) > 2)
          throw new Error("The bound spine slides while its cover or page is turning");
      } while (
        el
          .querySelector(".portfolio-book")
          .getAnimations({ subtree: true })
          .some((effect) => effect.playState === "running")
      );
      const coverOnLeft = middle(cover) < spine;
      const pageOnLeft = middle(leaf) < spine;
      if (coverOnLeft !== pose > 0 || pageOnLeft !== (pose === 2))
        throw new Error(`Cover or illustrated page landed on the wrong side in book pose ${pose}`);
    }
  });
  for (const pose of [2, 0, 1, 2, 1, 0]) {
    await book.evaluate((el, index) => {
      const second = el.querySelectorAll(".principle")[1].getBoundingClientRect();
      const positions = [
        0,
        scrollY + second.top - innerHeight / 2 + 8,
        document.documentElement.scrollHeight,
      ];
      scrollTo({ top: positions[index], behavior: "instant" });
    }, pose);
    await page.waitForFunction(
      (index) => Number(document.querySelector(".principle-portfolio").dataset.portfolio) === index,
      pose,
    );
  }
}

/** Browser Back should return to the passage the reader left, even when its
 * current URL still names an earlier section of the story. */
async function verifyReadingHistory(page, url, width, height) {
  await page.goto(new URL("#principles", url).href);
  await page.waitForFunction(() => document.activeElement?.id === "principles");
  const product = page.locator(".tool-name").nth(1);
  const saved = await product.evaluate((link) => {
    link.scrollIntoView({ block: "center", behavior: "instant" });
    link.focus({ preventScroll: true });
    return { y: scrollY, href: link.href };
  });
  await page.route(saved.href, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<title>Product destination</title><link rel="icon" href="data:,">',
    }),
  );
  await product.press("Enter");
  await page.waitForURL(saved.href);
  await page.unroute(saved.href);
  await page.goBack();
  await page.waitForFunction(
    ({ y, href }) => Math.abs(scrollY - y) <= 1 && document.activeElement?.href === href,
    saved,
  );

  const privacy = page.locator('footer a[href="/privacy/"]');
  await privacy.evaluate((link) => {
    scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    link.focus({ preventScroll: true });
  });
  const mark = page.locator("[data-paper-close]");
  await mark.locator('.air-artwork-replay[aria-disabled="false"]').waitFor();
  await privacy.press("Enter");
  await page.waitForURL(new URL("/privacy/", url).href);
  await page.setViewportSize({ width: height, height: width });
  await page.goBack();
  await page.waitForFunction(
    () =>
      document.documentElement.scrollHeight - innerHeight - scrollY <= 1 &&
      document.activeElement?.matches('footer a[href="/privacy/"]'),
  );
  await mark.scrollIntoViewIfNeeded();
  await page.waitForSelector("[data-paper-close][data-art-state]");
  assert.equal(
    await mark.getAttribute("data-art-state"),
    "complete",
    "Back replayed the settled cube",
  );
  await page.setViewportSize({ width, height });
}

/** Require a visible, staged assembly on entry and on explicit replay. */
async function verifyCubeAssembly(page, url, direct) {
  await page.goto("about:blank");
  await page.goto(direct ? new URL("#invitation", url).href : url);
  const mark = page.locator("[data-paper-close]");
  if (!direct) {
    await mark.evaluate(async (el) => {
      const box = el.getBoundingClientRect();
      scrollTo({ top: scrollY + box.top - innerHeight + box.height * 0.55, behavior: "instant" });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const painted = [...el.querySelectorAll("[data-paper-cell]")].some(
        (cell) => Number(getComputedStyle(cell).opacity) > 0,
      );
      if (painted) throw new Error("The assembled mark flashed before the first cube arrived");
    });
    await mark.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  }
  const markSource = await page.evaluate(() =>
    matchMedia("(prefers-color-scheme: dark)").matches
      ? "/cloakyard-mark-dark.svg"
      : "/cloakyard-mark.svg",
  );
  assert.deepEqual(
    await mark
      .locator("[data-paper-cell] image")
      .evaluateAll((images) => images.map((image) => image.getAttribute("href")).sort()),
    ["0", "1", "2", "3", "4", "5", "open"].map((cell) => markSource + "?assembly#solo-" + cell),
    "Assembly must use the original geometry of all seven canonical cells",
  );
  const replay = mark.getByRole("button", { name: /Replay Cloakyard/i });
  for (const action of ["arrival", "replay"]) {
    if (action === "replay") await replay.press("Enter");
    await page.waitForFunction(
      () => {
        const cells = [...document.querySelectorAll("[data-paper-cell]")];
        const styles = cells.map((cell) => getComputedStyle(cell));
        const moving = styles.some((style) => {
          const { e, f } = new DOMMatrixReadOnly(
            style.transform === "none" ? undefined : style.transform,
          );
          return Number(style.opacity) > 0.1 && Math.hypot(e, f) > 2;
        });
        return moving && styles.some((style) => Number(style.opacity) < 0.1);
      },
      undefined,
      { timeout: 6000 },
    );
    const sequence = await mark.evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .filter((animation) => animation.effect.target.hasAttribute("data-paper-cell"))
        .map(({ effect }) => [effect.target.dataset.paperCell, effect.getTiming().delay])
        .sort((a, b) => a[1] - b[1]),
    );
    assert.equal(sequence.length, 7);
    assert.equal(sequence.at(-1)[0], "open", "The hollow cell lands last");
    assert.equal(new Set(sequence.map(([, delay]) => delay)).size, 7, "Each cube enters in turn");
    await mark.locator('button[aria-disabled="false"]').waitFor();
    assert.ok(
      await mark
        .locator("[data-paper-cell]")
        .evaluateAll(
          (cells) =>
            cells.length === 7 && cells.every((cell) => getComputedStyle(cell).opacity === "1"),
        ),
    );
  }
}

export async function verifyPaperMobile(browser, url, out, matrix = sizes) {
  const result = { layouts: [], handoffs: [], fallbacks: [], errors: [] };
  if (out) await mkdir(out, { recursive: true });
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ colorScheme });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
      Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => result.errors.push(error.message));
    for (const [width, height] of matrix) {
      await page.setViewportSize({ width, height });
      await page.goto(url);
      const hero = page.locator("[data-paper-hero]");
      await page.locator('[data-paper-motion="interactive"]').waitFor();
      await page.waitForSelector(".paper-transit-layer", { state: "attached" });
      const images = hero.locator("[data-paper-piece]");
      assert.equal(await images.count(), Math.min(productivityTools.length, 6));
      assert.deepEqual(
        await page
          .locator(".tool-name")
          .evaluateAll((nodes) => nodes.map((a) => [a.textContent.trim(), a.href])),
        ["web", "macos"].flatMap((platform) =>
          productivityTools
            .filter((tool) => tool.platformType === platform)
            .map((tool) => [tool.name, new URL(tool.href).href]),
        ),
      );
      assert.equal(
        await page.locator(".tool-entry img").count(),
        productivityTools.length,
        "Each directory row has exactly one mark, owned by its shelf",
      );
      const header = page.locator(".site-header .air-page-mark");
      assert.equal(
        await header.evaluate((img) => img.currentSrc.replace(location.origin, "")),
        colorScheme === "dark" ? "/cloakyard-mark-dark.svg" : "/cloakyard-mark.svg",
      );
      assert.equal(await page.locator("[data-paper-slot]").count(), productivityTools.length);
      await page.evaluate(() =>
        Promise.all(
          [...document.images]
            .filter((i) => i.currentSrc && i.loading !== "lazy")
            .map((i) => i.decode()),
        ),
      );
      await page.waitForFunction(() =>
        [...document.querySelectorAll("[data-paper-slot] img")].every(
          (image) => getComputedStyle(image).opacity === "0",
        ),
      );
      assert.equal(
        await page
          .locator("[data-paper-slot] img")
          .first()
          .evaluate((i) => i.currentSrc.endsWith("-dark.svg")),
        colorScheme === "dark",
      );
      for (const font of [16, 32]) {
        await page.evaluate(
          (font) => (document.documentElement.style.fontSize = font + "px"),
          font,
        );
        const geometry = await hero.evaluate((el) => {
          const box = el.getBoundingClientRect();
          const papersFit = [...document.querySelectorAll("[data-paper-slot]")].every((slot) => {
            const frame = slot.getBoundingClientRect();
            const image = slot.querySelector("img").getBoundingClientRect();
            return (
              image.left >= frame.left - 1 &&
              image.right <= frame.right + 1 &&
              image.top >= frame.top - 1 &&
              image.bottom <= frame.bottom + 1
            );
          });
          return {
            overflow: document.documentElement.scrollWidth > innerWidth,
            contained: box.left >= -1 && box.right <= innerWidth + 1,
            papersFit,
          };
        });
        assert.ok(
          geometry.contained && geometry.papersFit && !geometry.overflow,
          JSON.stringify({ width, height, colorScheme, font, geometry }),
        );
      }
      if (width === 320 || width === 390) {
        const { positions, captions } = await hero.evaluate(async (stage) => {
          const directory = document.querySelector("#tools");
          const status = document.querySelector(".paper-caption [role=status]");
          const top = () => directory.getBoundingClientRect().top + scrollY;
          const positions = [top()];
          const captions = {};
          for (const grip of stage.querySelectorAll("[data-paper-grip]")) {
            grip.focus({ preventScroll: true });
            await new Promise(requestAnimationFrame);
            positions.push(top());
            captions[grip.dataset.paperGrip] = status.textContent;
          }
          document.activeElement.blur();
          return { positions, captions };
        });
        for (const tool of productivityTools.filter((entry) => entry.slug in captions)) {
          const platform = ["drop", "roll", "tools"].includes(tool.slug)
            ? "Native Swift app for macOS 27"
            : (tool.hangerCaption ?? tool.platform);
          assert.equal(captions[tool.slug], `${tool.name} · ${platform}`);
        }
        assert.ok(
          Math.max(...positions) - Math.min(...positions) < 1,
          "Focusing each app at 200% text must keep the directory in place",
        );
      }
      await page.evaluate(() => document.documentElement.style.removeProperty("font-size"));
      if (width === 768 || width === 1280 || (width === 990 && height === 600))
        await verifyTextClearance(page, ".hero-copy, .tool-group:first-child .tool-group-heading");
      if (width === 390 || width === 1440) {
        const paintSamples = width === 1440 ? await verifyUnmaskedGlass(page) : [];
        const papers = await verifyPaperHandoffs(page);
        result.handoffs.push({ width, height, colorScheme, papers, paintSamples });
        // Bandwidth updates with the same Save-Data setting must preserve the
        // current layer, including any handoff or shelf nudge in progress.
        assert.ok(
          await page.evaluate(async () => {
            const layer = document.querySelector(".paper-transit-layer");
            navigator.connection?.dispatchEvent(new Event("change"));
            await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
            return layer === document.querySelector(".paper-transit-layer");
          }),
        );
      }
      if (out && [320, 768, 1280, 1440].includes(width)) {
        await page.screenshot({
          path: resolve(out, `home-${width}-${colorScheme}.jpg`),
          quality: 82,
        });
      }
      if (width === 320 || width === 768 || width === 1440 || matrix.length === 1) {
        const piece = images.first();
        const grip = hero.getByRole("button", { name: /Nudge / }).first();
        await grip.focus();
        const before = await piece.boundingBox();
        await grip.press("Enter");
        await page.waitForFunction(
          ({ slug, x, y }) => {
            const box = document
              .querySelector('[data-paper-piece="' + slug + '"]')
              .getBoundingClientRect();
            return Math.hypot(box.x - x, box.y - y) > 0.5;
          },
          { slug: await piece.getAttribute("data-paper-piece"), x: before.x, y: before.y },
        );
        const slug = await piece.getAttribute("data-paper-piece");
        const tool = productivityTools.find((item) => item.slug === slug);
        const logo = tool.compactLogo ?? tool.logo;
        const captionSrc = colorScheme === "dark" ? logo.replace(/\.svg$/, "-dark.svg") : logo;
        await page.waitForFunction(
          ({ name, src }) => {
            const caption = document.querySelector(".paper-caption");
            const image = caption.querySelector("img");
            return (
              image?.complete &&
              image.currentSrc === new URL(src, location.href).href &&
              caption.textContent.includes(name)
            );
          },
          { name: tool.name, src: captionSrc },
        );
        await page.locator(".hero-actions a").first().click();
        assert.equal(new URL(page.url()).hash, "#tools");
        // The hash changes at the start of native smooth scrolling. Wait for
        // the actual landing before asking the driver to scroll a button into view.
        await page.waitForFunction(() => {
          const target = document.getElementById("tools");
          return (
            target === document.activeElement &&
            Math.abs(
              target.getBoundingClientRect().top -
                parseFloat(getComputedStyle(target).scrollMarginTop),
            ) < 1
          );
        });
        // A locator click can scroll a fully visible shelf back into its flight path.
        // Hit the shelf where a reader sees it after the native anchor settles.
        const point = await page
          .locator(".tool-nudge")
          .first()
          .evaluate((button) => {
            const bounds = button.getBoundingClientRect();
            const x = bounds.left + bounds.width / 2;
            const y = bounds.top + bounds.height / 2;
            return document.elementFromPoint(x, y) === button ? { x, y } : null;
          });
        assert.ok(point, "The settled logo must accept a pointer on its visible shelf");
        await page.mouse.click(point.x, point.y);
        assert.equal(
          await page
            .locator(".tool-paper")
            .first()
            .evaluate((image) => getComputedStyle(image).opacity),
          "1",
        );
        const principle = page.locator(".principle button").nth(1);
        await principle.click();
        assert.equal(await principle.getAttribute("aria-pressed"), "true");
        if (width === 1440) {
          await page
            .locator(".principle")
            .nth(1)
            .evaluate((row) => row.scrollIntoView({ block: "center", behavior: "instant" }));
          const other = page.locator(".principle button").first();
          await other.evaluate((button) => button.focus({ preventScroll: true }));
          await page.keyboard.press("Space");
          await page.setViewportSize({ width: width - 2, height });
          await page.evaluate(
            () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
          );
          assert.equal(await other.getAttribute("aria-pressed"), "true");
          await page.setViewportSize({ width, height });
        }
        await page.evaluate(() =>
          scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
        );
        await page.waitForFunction(() => {
          const cells = [...document.querySelectorAll("[data-paper-cell]")];
          return (
            cells.length === 7 &&
            cells.every(
              (cell) =>
                cell.closest("[data-paper-close]") &&
                getComputedStyle(cell).opacity === "1" &&
                getComputedStyle(cell).transform === "none",
            )
          );
        });
        if (out)
          await page.screenshot({
            path: resolve(out, `invitation-${width}-${colorScheme}.jpg`),
            quality: 82,
          });
      }
      result.layouts.push({ width, height, colorScheme });
      if (width === 390 || width === 1440) {
        await verifyBook(page);
        if (width === 390) await verifyFolioLeaves(page);
        if (width === 1440) await verifyKerrPassage(page);
        await verifyCubeAssembly(page, url, width === 390);
        await verifyReadingHistory(page, url, width, height);
      }
    }
    await context.close();
  }
  const modes = ["reduced", "constrained", "save-data", "unsupported", "live-reduced"];
  if (browser.browserType().name() === "chromium") modes.push("forced");
  for (const mode of modes) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
      forcedColors: mode === "forced" ? "active" : "none",
    });
    await context.addInitScript((mode) => {
      Object.defineProperty(navigator, "deviceMemory", {
        value: mode === "constrained" ? 4 : undefined,
      });
      if (mode === "save-data")
        Object.defineProperty(navigator, "connection", {
          value: { saveData: true, addEventListener() {}, removeEventListener() {} },
        });
      if (mode === "unsupported") window.PointerEvent = undefined;
    }, mode);
    const page = await context.newPage();
    page.on("pageerror", (error) => result.errors.push(error.message));
    const requests = [];
    page.on("request", (r) => requests.push(r.url()));
    await page.goto(url);
    if (mode === "live-reduced") {
      await page.waitForSelector(".paper-transit-layer", { state: "attached" });
      await page.emulateMedia({ reducedMotion: "reduce" });
    }
    await page
      .locator(`[data-paper-motion="${mode === "live-reduced" ? "reduced" : mode}"]`)
      .waitFor();
    await page.waitForSelector(".paper-transit-layer", { state: "detached" });
    assert.equal(await page.getByRole("button", { name: /^Nudge / }).count(), 0);
    assert.equal(await page.locator(".tool-name").count(), productivityTools.length);
    await page.locator("[data-paper-close]").evaluate(async (el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    });
    assert.equal(await page.locator("[data-paper-close] [data-paper-cell]").count(), 7);
    const expected = productivityTools.map((tool) => [tool.slug, tool.logo]);
    assert.ok(
      await page.evaluate(
        (expected) =>
          expected.every(([slug, path]) =>
            [
              document.querySelector(`[data-paper-piece="${slug}"]`),
              document.querySelector(`[data-paper-slot="${slug}"] img`),
            ].every(
              (image) =>
                image?.complete &&
                image.naturalWidth > 0 &&
                new URL(image.currentSrc).pathname === path &&
                getComputedStyle(image).opacity === "1",
            ),
          ),
        expected,
      ),
      `${mode}: static hanger and shelf must retain the registered marks`,
    );
    assert.equal(await page.getByRole("button", { name: /Replay Cloakyard/i }).count(), 0);
    assert.ok(
      await page
        .locator("[data-paper-close] [data-paper-cell]")
        .evaluateAll((cells) =>
          cells.every(
            (cell) =>
              getComputedStyle(cell).opacity === "1" && getComputedStyle(cell).transform === "none",
          ),
        ),
    );
    if (mode === "reduced") {
      await verifyKerrPassage(page, true);
      await verifyFolioLeaves(page);
      const mark = page.locator("[data-paper-close]");
      assert.ok(
        (await paintedShare(page, mark, mark.locator("svg"))) > 0.26,
        "The static invitation must present a complete, visible mark",
      );
      const cells = mark.locator("[data-paper-cell]");
      // The first foundation cube is almost entirely behind the other six
      // once assembled. Isolating each cell distinguishes valid occlusion
      // from a broken fragment or a browser painting seven full badges.
      for (const cell of await cells.all()) {
        const id = await cell.getAttribute("data-paper-cell");
        await cells.evaluateAll((nodes, id) => {
          for (const node of nodes)
            node.style.visibility = node.dataset.paperCell === id ? "" : "hidden";
        }, id);
        const share = await paintedShare(page, mark, cell);
        assert.ok(share > 0.045 && share < 0.15, `Static cube ${id} painted ${share} of the frame`);
      }
      await cells.evaluateAll((nodes) => {
        for (const node of nodes) node.style.removeProperty("visibility");
      });
    }
    if (mode !== "live-reduced")
      assert.ok(!requests.some((u) => /\/paper-transit[^/]*\.js/.test(u)));
    assert.ok(
      !requests.some((u) => u.startsWith("http") && new URL(u).origin !== new URL(url).origin),
    );
    result.fallbacks.push(mode);
    await context.close();
  }
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(url);
  for (const tool of productivityTools)
    assert.equal(await staticPage.locator(`noscript a[href="${tool.href}"]`).count(), 1);
  await staticContext.close();
  await verifySeventhAppClearance(browser);
  assert.deepEqual(result.errors, []);
  if (out) await writeFile(resolve(out, "growth.json"), JSON.stringify(result, null, 2));
  return result;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
  const engine = process.env.AIR_BROWSER || "chromium";
  const browser = await driver[engine].launch();
  try {
    const result = await verifyPaperMobile(
      browser,
      process.env.SITE_URL || "http://127.0.0.1:8350/",
      process.env.AIR_EVIDENCE_DIR,
    );
    console.log(
      `${engine}: ${result.layouts.length} layouts, ${result.fallbacks.length} motion preferences, directory actions and no-JS links passed.`,
    );
  } finally {
    await browser.close();
  }
}
