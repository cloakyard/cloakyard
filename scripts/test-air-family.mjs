/** Compare built public surfaces against Air, not against one another's drift.
 * Uses disposable Chrome/Firefox profiles. No external destinations are followed.
 * AIR_FAMILY_URLS is a comma-separated yard,PDF,Drop,Resume,Roll,IMG,Tools list; PUPPETEER_MODULE may
 * point to existing external test tooling. AIR_REPORT_ONLY records initial drift. */
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const engine = process.env.AIR_BROWSER || "chrome";
const themes = engine === "firefox" ? [process.env.AIR_THEME || "light"] : ["light", "dark"];
const out = resolve(process.env.AIR_EVIDENCE_DIR || `/tmp/air-family-${engine}`);
await mkdir(out, { recursive: true });
const urls = (
  process.env.AIR_FAMILY_URLS ||
  "http://127.0.0.1:8180,http://127.0.0.1:8181,http://127.0.0.1:8182,http://127.0.0.1:8184,http://127.0.0.1:8186,http://127.0.0.1:8187,http://127.0.0.1:8188"
).split(",");
const products = [
  {
    name: "cloakyard",
    frame: ".site-header",
    brand: ".brand",
    sections: ".principles h2",
    menu: ".mobile-navigation",
    source: ".desktop-source",
  },
  {
    name: "cloakpdf",
    frame: ".pdf-header",
    brand: ".pdf-brand",
    sections: ".pdf-home h2",
    menu: ".pdf-mobile-nav",
    source: ".pdf-desktop-nav a:last-child, .pdf-header > .air-page-nav a:last-child",
  },
  {
    name: "cloakdrop",
    frame: ".site-header",
    brand: ".brand",
    sections: ".section h2",
    menu: ".mobile-nav",
    source: ".desktop-source",
  },
  {
    name: "cloakresume",
    frame: ".resume-header",
    brand: ".resume-brand",
    sections: ".resume-site main > section h2",
    menu: ".resume-menu",
    source: ".resume-nav a:last-child",
  },
];
products.push({
  name: "cloakroll",
  frame: ".site-header",
  brand: ".brand",
  sections: ".section h2",
  menu: ".mobile-nav",
  source: ".desktop-source",
});
products.push({
  name: "cloakimg",
  frame: ".img-header",
  brand: ".img-brand",
  sections: ".img-section h2",
  menu: ".img-mobile-navigation",
  source: ".img-navigation a:last-child",
});
products.push({
  name: "cloaktools",
  frame: ".site-header",
  brand: ".brand",
  sections: ".section h2",
  menu: ".mobile-nav",
  source: ".desktop-source",
});
for (const p of products) {
  p.repo = `https://github.com/cloakyard/${p.name}`;
  if (["cloakpdf", "cloakresume", "cloakimg"].includes(p.name))
    p.version = JSON.parse(
      await readFile(new URL(`../../${p.name}/package.json`, import.meta.url), "utf8"),
    ).version;
}
const sizes = [
  [863, 800],
  [864, 800],
  [865, 800],
  [767, 800],
  [769, 800],
  [1023, 800],
  [1025, 800],
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [536, 320],
  [568, 320],
  [667, 375],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [639, 800],
  [640, 800],
  [641, 800],
  [959, 800],
  [960, 800],
  [961, 800],
  [703, 800],
  [704, 800],
  [705, 800],
];
function inspectShell(p) {
  const visible = (n) => n.getClientRects().length && getComputedStyle(n).visibility !== "hidden";
  const style = (n) => {
    const s = getComputedStyle(n),
      r = n.getBoundingClientRect();
    return {
      text: n.textContent.trim(),
      size: parseFloat(s.fontSize),
      weight: s.fontWeight,
      line: parseFloat(s.lineHeight),
      tracking: parseFloat(s.letterSpacing) || 0,
      width: r.width,
      height: r.height,
    };
  };
  const frame = document.querySelector(p.frame),
    brand = document.querySelector(p.brand);
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize),
    issues = [];
  const near = (a, b) => Math.abs(a - b) < 0.12;
  const check = (pass, message) => {
    if (!pass) issues.push(message);
  };
  const mark = brand.querySelector("img"),
    word = brand.querySelector("span");
  const icon = mark.getBoundingClientRect(),
    target = brand.getBoundingClientRect(),
    header = frame.getBoundingClientRect();
  check(near(icon.width, 36) && near(icon.height, 36), "canonical 36px mark");
  check(
    near(icon.left, header.left + parseFloat(getComputedStyle(frame).paddingLeft)) &&
      near(icon.left, target.left),
    "brand mark starts at the public content gutter",
  );
  check(
    near(icon.top + icon.height / 2, target.top + target.height / 2),
    "brand mark centred vertically",
  );
  const trigger = frame.querySelector("details summary");
  const compact = trigger && visible(trigger);
  if (compact) {
    const button = trigger.getBoundingClientRect();
    const iconBox = trigger.querySelector("svg").getBoundingClientRect();
    const face = getComputedStyle(trigger, "::before");
    check(near(button.width, 44) && near(button.height, 44), "compact menu target");
    check(near(iconBox.width, 20) && near(iconBox.height, 20), "compact menu symbol");
    check(
      near(button.right - 4, header.right - parseFloat(getComputedStyle(frame).paddingRight)),
      "menu face follows trailing gutter",
    );
    check(near(icon.top + 18, button.top + 22), "compact controls share one axis");
    check(near(header.height, 64), "single compact header row");
    check(
      near(parseFloat(face.width), 36) && near(parseFloat(face.height), 36),
      "compact menu face",
    );
    check(trigger.getAttribute("aria-label") === "Menu", "native menu name");
    check(Boolean(visible(word)) === innerWidth >= 17 * root, "wordmark reflow");
  }
  if (visible(word)) {
    const label = word.getBoundingClientRect();
    check(near(label.left - icon.right, compact ? 8 : 12), "rendered mark-to-wordmark gap");
    check(near(target.right, label.right), "brand target fits the wordmark");
    const w = style(word);
    check(
      near(w.size, (compact ? 1.0625 : 1.125) * root) &&
        w.weight === "500" &&
        near(w.tracking, -0.03 * w.size),
      "wordmark typography",
    );
  } else check(near(target.width, 44), "compact icon-only brand target width");
  const footer = document.querySelector("footer"),
    fs = getComputedStyle(footer);
  // Firefox serializes the WebKit alias as its native "grayscale" keyword.
  const smoothing = CSS.supports("-moz-osx-font-smoothing", "grayscale")
    ? ["-moz-osx-font-smoothing", "grayscale"]
    : ["-webkit-font-smoothing", "antialiased"];
  if (CSS.supports(...smoothing))
    check(
      getComputedStyle(frame).getPropertyValue(smoothing[0]) === smoothing[1] &&
        fs.getPropertyValue(smoothing[0]) === smoothing[1],
      "public chrome font rendering",
    );
  const fr = footer.getBoundingClientRect(),
    hr = frame.getBoundingClientRect();
  if (location.pathname.endsWith("/404.html")) {
    const intro = document.querySelector(".air-page-intro");
    const heading = style(document.querySelector("main h1"));
    const titleSize = Math.min(4 * root, Math.max(2.25 * root, innerWidth * 0.045));
    check(
      near(heading.size, titleSize) && near(heading.line, titleSize * 1.1),
      "recovery title scale",
    );
    const inset = matchMedia("(max-height: 480px)").matches
      ? 32
      : matchMedia("(max-width: 40rem)").matches
        ? 40
        : 64;
    check(
      intro && parseFloat(getComputedStyle(intro).paddingTop) === inset,
      "recovery heading inset",
    );
    check(
      Math.abs(fr.bottom + scrollY - document.documentElement.scrollHeight) <= 1,
      "recovery footer reaches the end of the page",
    );
  }
  check(
    near(fr.left, hr.left) &&
      near(fr.right, hr.right) &&
      fs.paddingLeft === getComputedStyle(frame).paddingLeft,
    "header/footer content alignment",
  );
  check(
    fs.paddingTop === "32px" && fs.paddingBottom === "32px" && fs.borderTopWidth === "1px",
    "footer cadence",
  );
  for (const n of document.querySelectorAll(
    "header nav a,header .desktop-source,footer nav a,footer nav button",
  )) {
    if (!visible(n)) continue;
    const v = style(n);
    check(
      near(v.size, 0.875 * root) && v.weight === "500" && near(v.line, 1.5 * v.size),
      `navigation typography: ${v.text}`,
    );
    check(v.height >= 43.9 && v.width >= 43.9, `navigation target: ${v.text}`);
    for (const icon of n.querySelectorAll("svg"))
      check(
        near(style(icon).width, 16) && near(style(icon).height, 16),
        `navigation icon: ${v.text}`,
      );
  }

  const label = (n) => n.textContent.trim().replace(/\s+/g, " ");
  const nav = footer.querySelector('nav[aria-label="Footer navigation"]');
  check(!!nav, "named footer navigation");
  const links = [...(nav?.querySelectorAll("a,button") || [])];
  const expected = [
    "Privacy",
    "Source",
    "MIT license",
    p.name === "cloakyard" ? "All apps" : "Cloakyard",
    "Buy me a coffee",
  ];
  check(JSON.stringify(links.map(label)) === JSON.stringify(expected), "footer labels and order");
  const support = links.find((n) => label(n) === "Buy me a coffee");
  check(
    support?.target === "_blank" &&
      support.relList.contains("noopener") &&
      support.relList.contains("noreferrer") &&
      support.querySelector('svg[aria-hidden="true"]'),
    "support link opens safely with a decorative angled arrow",
  );
  for (const [text, href] of [
    ["Source", p.repo],
    ["Buy me a coffee", "https://ko-fi.com/sumitsahoo21"],
    ["MIT license", `${p.repo}/blob/main/LICENSE`],
    ...(p.name === "cloakyard"
      ? [
          ["Privacy", "/privacy/"],
          ["All apps", "/#tools"],
        ]
      : [["Cloakyard", "https://cloakyard.com"]]),
  ])
    check(
      links.find((n) => label(n) === text)?.getAttribute("href") === href,
      `footer destination: ${text}`,
    );
  for (const n of footer.querySelectorAll("nav")) {
    const spacing = getComputedStyle(n);
    check(
      spacing.rowGap === "8px" && spacing.columnGap === "24px",
      "canonical footer navigation gaps",
    );
  }
  for (const link of links) {
    const cue = link.querySelector("svg");
    const needsCue = ["Source", "MIT license", "Cloakyard", "Buy me a coffee"].includes(
      label(link),
    );
    check(Boolean(cue) === needsCue, `footer directional cue: ${label(link)}`);
    if (cue) check(cue.getAttribute("aria-hidden") === "true", "decorative footer cue");
  }
  const identity = footer.querySelector(".air-page-identity");
  if (identity) {
    const copy = getComputedStyle(identity);
    check(
      copy.marginTop === "0px" && copy.marginBottom === "0px",
      "footer credit has no prose margins",
    );
    check(copy.color === fs.color, "footer credit inherits shared neutral ink");
  }
  const author = identity?.querySelector("a");
  check(label(identity || footer).includes("Built by Sumit Sahoo"), "shared author credit");
  check(author?.getAttribute("href") === "https://github.com/sumitsahoo", "author destination");
  if (p.version)
    check(
      label(identity || footer).startsWith(
        `${{ cloakpdf: "CloakPDF", cloakresume: "CloakResume", cloakimg: "CloakIMG" }[p.name]} v${p.version}`,
      ),
      "build-derived footer version",
    );
  const privacy = links.find((n) => label(n) === "Privacy");
  check(privacy?.getAttribute("href") === "/privacy/", "policy destination");
  check(footer.children.length === 2, "one identity group and one navigation group");
  const menu = frame.querySelector("details");
  const entries = (nodes) =>
    [...nodes].map((n) => [label(n), n.getAttribute("href"), n.getAttribute("target")]);
  const desktop = [...frame.querySelectorAll("nav a,.desktop-source")].filter(
    (n) => !n.closest("details"),
  );
  check(
    desktop.at(-1)?.getAttribute("href") === p.repo && label(desktop.at(-1) || frame) === "Source",
    "header Source last and exact repository",
  );
  for (const n of frame.querySelectorAll("nav"))
    check(n.getAttribute("aria-label") === "Primary navigation", "named primary navigation");
  if (menu)
    check(
      JSON.stringify(entries(desktop)) === JSON.stringify(entries(menu.querySelectorAll("nav a"))),
      "desktop/compact content parity",
    );
  check(document.documentElement.scrollWidth <= innerWidth + 1, "horizontal overflow");
  return issues;
}

const browser = await puppeteer.launch({
  browser: engine,
  executablePath:
    engine === "firefox"
      ? "/Applications/Firefox.app/Contents/MacOS/firefox"
      : process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  ...(engine === "firefox"
    ? {
        extraPrefsFirefox: {
          "ui.systemUsesDarkTheme": themes[0] === "dark" ? 1 : 0,
          "layout.css.prefers-color-scheme.content-override": themes[0] === "dark" ? 0 : 1,
          "ui.prefersReducedMotion": 1,
        },
      }
    : {}),
});
const evidence = {
  engine: await browser.version(),
  layouts: [],
  secondary: [],
  interactions: [],
  errors: [],
  failures: [],
};
try {
  for (const [index, product] of products.entries()) {
    const page = await browser.newPage();
    page.on("pageerror", (e) =>
      evidence.errors.push({ product: product.name, message: e.message }),
    );
    for (const theme of themes) {
      if (engine === "chrome")
        await page.emulateMediaFeatures([
          { name: "prefers-color-scheme", value: theme },
          { name: "prefers-reduced-motion", value: "reduce" },
        ]);
      await page.goto(urls[index], { waitUntil: "networkidle0" });
      assert.equal(
        await page.evaluate(() => matchMedia("(prefers-color-scheme:dark)").matches),
        theme === "dark",
        "Browser theme preference must actually apply",
      );
      assert.equal(
        await page.evaluate(() => matchMedia("(prefers-reduced-motion:reduce)").matches),
        true,
        "Reduced-motion preference must actually apply",
      );
      for (const root of [16, 32])
        for (const [width, height] of sizes) {
          const hasTouch = width <= 1100;
          const touchChanged = engine === "chrome" && page.viewport()?.hasTouch !== hasTouch;
          await page.setViewport({
            width,
            height,
            ...(engine === "chrome" ? { hasTouch } : {}),
          });
          // Changing touch emulation can reload the page between viewport samples.
          await page.waitForSelector(product.frame);
          if (touchChanged) {
            // Measure a change to a rendered page. Chrome reconstructs the document
            // when touch emulation changes and can still be laying out its containers.
            await page.waitForFunction(() => document.readyState === "complete");
            await page.evaluate(async () => {
              await document.fonts.ready;
              await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
            });
          }
          await page.evaluate(async (size) => {
            document.documentElement.style.fontSize = `${size}px`;
            document.querySelectorAll("header details").forEach((d) => (d.open = false));
            await document.fonts.ready;
            await new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve)),
            );
          }, root);
          const result = await page.evaluate((p) => {
            const visible = (n) =>
              n.getClientRects().length && getComputedStyle(n).visibility !== "hidden";
            const style = (n) => {
              const s = getComputedStyle(n),
                r = n.getBoundingClientRect();
              return {
                text: n.textContent.trim().slice(0, 70),
                font: s.fontFamily,
                size: parseFloat(s.fontSize),
                weight: s.fontWeight,
                line: parseFloat(s.lineHeight),
                tracking: parseFloat(s.letterSpacing) || 0,
                color: s.color,
                width: r.width,
                height: r.height,
                left: r.left,
                right: r.right,
              };
            };
            const heading = style(document.querySelector("h1"));
            const frame = document.querySelector(p.frame),
              brand = document.querySelector(p.brand),
              menu = document.querySelector(`${p.menu} summary`);
            const issues = [];
            const near = (a, b) => Math.abs(a - b) < 0.12;
            const check = (condition, message) => {
              if (!condition) issues.push(message);
            };
            const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
            check(
              Boolean(menu && visible(menu)) === innerWidth <= 40 * root,
              "shared compact boundary",
            );
            if (innerWidth <= 40 * root) {
              const alignment = getComputedStyle(document.querySelector("h1")).textAlign;
              check(alignment === "start" || alignment === "left", "compact hero alignment");
            }
            const heroSize = Math.max(2.5 * root, Math.min(innerWidth * 0.055, 4.5 * root));
            check(
              near(heading.size, heroSize) &&
                heading.weight === "400" &&
                near(heading.line, heading.size * 1.05) &&
                near(heading.tracking, heading.size * -0.045),
              "hero typography",
            );
            const lead = document.querySelector(".air-hero .air-hero-lead");
            const compact =
              innerWidth <= 40 * root || (innerHeight <= 500 && innerWidth > innerHeight);
            const intro = style(lead);
            check(
              near(intro.size, root * (compact ? 1 : 1.125)) &&
                near(intro.line, intro.size * 1.6) &&
                near(parseFloat(getComputedStyle(lead).marginTop), compact ? 16 : 24),
              "hero introduction",
            );
            if (root === 16 && innerWidth > innerHeight && innerHeight <= 500) {
              const action = document.querySelector(".air-hero .air-button--primary");
              check(
                action && visible(action) && action.getBoundingClientRect().bottom <= innerHeight,
                "primary action visible in short landscape",
              );
            }
            const sections = [...document.querySelectorAll(p.sections)].map(style);
            for (const h of sections)
              check(
                h.weight === "400" &&
                  near(h.line, h.size * 1.15) &&
                  near(h.tracking, h.size * -0.03),
                `section typography: ${h.text}`,
              );
            check(document.documentElement.scrollWidth <= innerWidth + 1, "horizontal overflow");
            check(
              style(brand).width >= 43.9 && style(brand).height >= 43.9,
              "brand target under 44px",
            );
            if (menu && visible(menu))
              check(
                style(menu).height >= 43.9 &&
                  style(menu).width >= 43.9 &&
                  style(brand).right <= style(menu).left + 0.5,
                "compact targets overlap or are under 44px",
              );
            const textOverflow = [];
            // Closed details can retain old text rectangles after a viewport resize in Firefox.
            // Measure the two examples in the state where a reader can actually read them.
            const examples = document.querySelectorAll(
              ".digest-disclosure:not([open]), .sample-rule:not([open])",
            );
            for (const example of examples) example.open = true;
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
              const n = walker.currentNode,
                el = n.parentElement;
              if (
                !n.textContent.trim() ||
                !el.checkVisibility({ visibilityProperty: true }) ||
                el.closest(
                  "script,style,[aria-hidden=true],.visually-hidden,.sr-only,.skip-link,.air-page-skip,.resume-skip,.img-skip",
                )
              )
                continue;
              const range = document.createRange();
              range.selectNodeContents(n);
              if (
                [...range.getClientRects()].some(
                  (r) => r.width && (r.left < -1 || r.right > innerWidth + 1),
                )
              )
                textOverflow.push(n.textContent.trim().slice(0, 60));
            }
            const sampleHost = document.querySelector(".sample-rule dd code");
            if (sampleHost) {
              const range = document.createRange();
              range.selectNodeContents(sampleHost);
              const lines = new Set(Array.from(range.getClientRects(), (r) => Math.round(r.top)));
              check(lines.size === 1, "sample hostname splits across lines");
            }
            for (const example of examples) example.open = false;
            check(!textOverflow.length, "text overflow");
            const header = style(frame),
              s = getComputedStyle(frame);
            const expectedGutter = innerWidth <= 40 * root ? 16 : innerWidth <= 60 * root ? 24 : 32;
            check(parseFloat(s.paddingLeft) === expectedGutter, "page gutter");
            const viewport = document.documentElement.clientWidth;
            const expectedWidth = Math.min(viewport, 1264);
            check(
              near(header.width, expectedWidth) &&
                near(header.left, (viewport - expectedWidth) / 2),
              "public page fills the available width up to its centred maximum",
            );
            const source = document.querySelector(p.source);
            check(
              Boolean(source && visible(source)) === !(menu && visible(menu)),
              "one active navigation mode",
            );
            const buttons = [...document.querySelectorAll(".air-button")]
              .filter(visible)
              .map((n) => {
                const s = getComputedStyle(n);
                return {
                  text: n.textContent.trim(),
                  radius: s.borderRadius,
                  fontSize: s.fontSize,
                  fontWeight: s.fontWeight,
                  height: n.getBoundingClientRect().height,
                };
              });
            const buttonCurve = document.documentElement.hasAttribute("data-air-glass")
              ? "999px"
              : "10px";
            for (const b of buttons)
              check(b.radius === buttonCurve && b.fontWeight === "500", `control skin: ${b.text}`);
            for (const link of document.querySelectorAll("footer .air-page-identity a")) {
              const s = getComputedStyle(link);
              check(
                s.textDecorationLine.includes("underline") && s.textUnderlineOffset === "3px",
                "inline footer link affordance",
              );
            }
            return {
              heading,
              footer: style(document.querySelector("footer")),
              sections,
              header: { ...header, gutter: s.paddingLeft },
              brand: style(brand),
              menu: menu && visible(menu) ? style(menu) : null,
              source: source && visible(source) ? style(source) : null,
              buttons,
              textOverflow,
              issues,
            };
          }, product);
          result.issues.push(...(await page.evaluate(inspectShell, product)));
          const state = { product: product.name, theme, root, width, height };
          evidence.layouts.push({ ...state, ...result });
          for (const issue of result.issues) evidence.failures.push({ ...state, issue });
          if (result.menu) {
            await page.focus(`${product.menu} summary`);
            await page.keyboard.press("Enter");
            const menu = await page.$eval(product.menu, (n) => ({
              open: n.open,
              links: [...n.querySelectorAll("a")].filter((a) => a.getClientRects().length).length,
              bottom: n.getBoundingClientRect().bottom,
              headerBottom: n.closest("header").getBoundingClientRect().bottom,
              // The two lines must form a centred cross even with motion reduced.
              strokes: [...n.querySelectorAll("summary svg path")].map((path) => {
                const { a, b } = path.getCTM();
                const { x, y, width, height } = path.getBoundingClientRect();
                const button = n.querySelector("summary").getBoundingClientRect();
                return [
                  Math.round((Math.atan2(b, a) * 180) / Math.PI),
                  Math.round(x + width / 2 - button.x),
                  Math.round(y + height / 2 - button.y),
                ];
              }),
            }));
            assert.ok(
              menu.open && menu.links > 0 && menu.bottom <= menu.headerBottom + 1,
              "Compact menu must expand in flow",
            );
            assert.deepEqual(
              menu.strokes,
              [
                [45, 22, 22],
                [-45, 22, 22],
              ],
              `${product.name}: centred close symbol`,
            );
            const rows = await page.$eval(`${product.menu} nav`, (nav) => {
              const style = getComputedStyle(nav);
              return {
                gap: style.rowGap,
                margin: style.marginTop,
                padding: style.paddingTop,
                border: style.borderTopWidth,
                links: [...nav.querySelectorAll("a")].map((a) => {
                  const s = getComputedStyle(a);
                  return { padding: s.padding, gap: s.gap, justify: s.justifyContent };
                }),
              };
            });
            assert.deepEqual(
              { ...rows, links: undefined },
              { gap: "0px", margin: "12px", padding: "8px", border: "1px", links: undefined },
              `${product.name}: shared compact navigation rhythm`,
            );
            for (const { padding, gap, justify } of rows.links) {
              assert.equal(padding, "8px 12px");
              assert.equal(gap, "8px");
              // Current Chromium serializes flex-start as flow-start in a flex row.
              assert.ok(
                ["flex-start", "flow-start"].includes(justify),
                `${product.name}: ${justify}`,
              );
            }
            evidence.interactions.push({ ...state, compactRows: rows });
            await page.keyboard.press("Tab");
            await page.keyboard.press("Escape");
            assert.equal(
              await page.$eval(
                product.menu,
                (n) => !n.open && document.activeElement === n.querySelector("summary"),
              ),
              true,
              "Escape restores summary focus",
            );
          }
          if (product.name === "cloakresume" && root === 16 && width === 390) {
            await page.click(`${product.menu} summary`);
            await page.focus(`${product.menu} a[href="#features"]`);
            await page.keyboard.press("Enter");
            assert.equal(
              await page.evaluate(() => document.activeElement?.id),
              "features",
              "Compact section navigation retains destination focus",
            );
            await page.evaluate(() => scrollTo(0, 0));
          }
          if (root === 16 && [390, 1280, 1440].includes(width)) {
            await page.evaluate(async () => {
              for (const img of document.images) {
                img.loading = "eager";
                await img.decode().catch(() => {});
              }
            });
            await page.screenshot({
              path: `${out}/${product.name}-${width}-${theme}.png`,
              fullPage: true,
            });
          }
        }
      await page.setViewport({
        width: 1440,
        height: 900,
        ...(engine === "chrome" ? { hasTouch: false } : {}),
      });
      await page.evaluate(async () => {
        document.documentElement.style.fontSize = "16px";
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      const source = await page.$(product.source);
      if (source) {
        await source.focus();
        await page.keyboard.press("Tab");
        await page.keyboard.down("Shift");
        await page.keyboard.press("Tab");
        await page.keyboard.up("Shift");
        const focus = await source.evaluate((n) => {
          const s = getComputedStyle(n);
          return {
            width: s.outlineWidth,
            offset: s.outlineOffset,
            style: s.outlineStyle,
            color: s.color,
          };
        });
        evidence.interactions.push({ product: product.name, theme, focus });
        if (focus.width !== "2px" || focus.offset !== "3px" || focus.style !== "solid")
          evidence.failures.push({
            product: product.name,
            theme,
            issue: "source focus contour",
            focus,
          });
      }
      {
        await page.goto(urls[index] + "/privacy/", { waitUntil: "networkidle0" });
        const privacy = await page.evaluate(() =>
          [...document.querySelectorAll(".air-policy .air-prose p")]
            .filter((n) => n.getClientRects().length)
            .map((n) => ({
              size: getComputedStyle(n).fontSize,
              line: getComputedStyle(n).lineHeight,
            })),
        );
        evidence.interactions.push({ product: product.name, theme, privacy });
        if (privacy.some((s) => s.size !== "16px" || Math.abs(parseFloat(s.line) - 25.6) > 0.1))
          evidence.failures.push({
            product: product.name,
            theme,
            issue: "policy prose typography",
          });
        await page.screenshot({
          path: `${out}/${product.name}-privacy-${theme}.png`,
          fullPage: true,
        });
        const route = "privacy";
        for (const root of [16, 32])
          for (const [width, height] of [
            [320, 568],
            [390, 844],
            [844, 390],
            [768, 1024],
            [1280, 720],
            [1440, 900],
          ]) {
            await page.setViewport({ width, height });
            await page.evaluate(async (size) => {
              document.documentElement.style.fontSize = `${size}px`;
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            }, root);
            const issues = await page.evaluate(inspectShell, product);
            const state = { product: product.name, route, theme, root, width, height };
            evidence.secondary.push({ ...state, issues });
            for (const issue of issues) evidence.failures.push({ ...state, issue });
          }
      }
      if (index === 1) {
        await page.goto(urls[index], { waitUntil: "networkidle0" });
        // Exercise the actual render-boundary shell with a controlled synthetic error.
        // No production hook or application code is added for this audit.
        await page.evaluate(() => {
          const node = document.querySelector(".pdf-site");
          let fiber = node[Object.keys(node).find((key) => key.startsWith("__reactFiber$"))];
          while (fiber && !(fiber.stateNode?.handleReload && fiber.stateNode?.handleReset))
            fiber = fiber.return;
          if (!fiber) throw new Error("Public render boundary was not found");
          fiber.stateNode.setState({
            error: new Error("Synthetic Air shell audit"),
            copied: false,
            copyFailed: false,
          });
        });
        await page.waitForSelector("#error-main", { visible: true });
        for (const root of [16, 32])
          for (const [width, height] of [
            [320, 568],
            [390, 844],
            [844, 390],
            [768, 1024],
            [1280, 720],
            [1440, 900],
          ]) {
            await page.setViewport({ width, height });
            await page.evaluate(async (size) => {
              document.documentElement.style.fontSize = `${size}px`;
              await document.fonts.ready;
            }, root);
            const issues = await page.evaluate(inspectShell, product);
            const state = {
              product: product.name,
              route: "render-recovery",
              theme,
              root,
              width,
              height,
            };
            evidence.secondary.push({ ...state, issues });
            for (const issue of issues) evidence.failures.push({ ...state, issue });
            if (root === 16 && [390, 1280, 1440].includes(width))
              await page.screenshot({
                path: `${out}/${product.name}-render-recovery-${width}-${theme}.png`,
                fullPage: true,
              });
          }
        await Promise.all([
          page.waitForNavigation({ waitUntil: "networkidle0" }),
          page.click('footer a[href$="/privacy/"]'),
        ]);
        await page.waitForSelector(".air-policy", { visible: true });
        evidence.interactions.push({
          product: product.name,
          theme,
          renderRecoveryPolicy: "full navigation reaches actual policy",
        });
      }
      {
        const route = "/404.html";
        await page.goto(urls[index] + route, { waitUntil: "networkidle0" });
        const routeShell = [2, 4, 5].includes(index)
          ? product
          : { ...product, frame: "header", brand: "header .air-page-brand" };
        for (const root of [16, 32])
          for (const [width, height] of [
            [320, 568],
            [390, 844],
            [844, 390],
            [768, 1024],
            [1280, 720],
            [1440, 900],
          ]) {
            await page.setViewport({ width, height });
            await page.evaluate(async (size) => {
              document.documentElement.style.fontSize = `${size}px`;
              await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            }, root);
            const issues = await page.evaluate(inspectShell, routeShell);
            const state = { product: product.name, route, theme, root, width, height };
            evidence.secondary.push({ ...state, issues });
            for (const issue of issues) evidence.failures.push({ ...state, issue });
          }

        await page.screenshot({
          path: `${out}/${product.name}-recovery-${theme}.png`,
          fullPage: true,
        });
        if (index === 1 || index === 3) {
          await Promise.all([
            page.waitForNavigation({ waitUntil: "networkidle0" }),
            page.click('footer a[href$="/privacy/"]'),
          ]);
          await page.waitForSelector(".air-policy", {
            visible: true,
          });
          await Promise.all([
            page.waitForNavigation({ waitUntil: "networkidle0" }),
            page.click(".air-policy-back"),
          ]);
          assert.equal(
            new URL(page.url()).hash,
            "",
            "Leaving a recovery policy clears its entry hash",
          );
          await page.reload({ waitUntil: "networkidle0" });
          assert.equal(
            await page.$(".air-policy"),
            null,
            "Dismissed recovery policy does not reopen on refresh",
          );
          evidence.interactions.push({
            product: product.name,
            theme,
            recoveryPolicy: "opens actual policy and returns home",
          });
        }
      }
    }
    await page.close();
  }
  const baseline = evidence.layouts.filter((row) => row.product === "cloakyard");
  for (const row of evidence.layouts) {
    const reference = baseline.find(
      (r) =>
        r.theme === row.theme &&
        r.root === row.root &&
        r.width === row.width &&
        r.height === row.height,
    );
    if (Math.abs(row.footer.height - reference.footer.height) > 0.5)
      evidence.failures.push({
        product: row.product,
        theme: row.theme,
        root: row.root,
        width: row.width,
        height: row.height,
        issue: "cross-product footer height",
        actual: row.footer.height,
        expected: reference.footer.height,
      });
    if (
      Boolean(row.menu) !== Boolean(reference.menu) ||
      Math.abs(row.header.height - reference.header.height) > 0.5
    )
      evidence.failures.push({
        product: row.product,
        theme: row.theme,
        root: row.root,
        width: row.width,
        height: row.height,
        issue: "cross-product header mode/height",
      });
  }
} finally {
  await browser.close();
  await writeFile(`${out}/comparison.json`, JSON.stringify(evidence, null, 2) + "\n");
}
console.log(
  `${evidence.layouts.length} home layouts; ${evidence.secondary.length} secondary layouts; ${evidence.failures.length} deviations; ${evidence.errors.length} browser errors. Evidence: ${out}`,
);
console.log([...new Set(evidence.failures.map((f) => `${f.product}: ${f.issue}`))].join("\n"));
if (!process.env.AIR_REPORT_ONLY) {
  assert.deepEqual(evidence.failures, []);
  assert.deepEqual(evidence.errors, []);
}
