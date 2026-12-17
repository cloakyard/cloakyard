// Build the directory as ordinary links. The study needs no data request or hydration.
import { readFileSync } from "node:fs";
import { productivityTools as apps, experiments } from "../../../../../src/data/tools.ts";
import { markRegistration } from "../../../../../src/components/mobile/mark-registration.ts";

const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const external = (url) => {
  if (new URL(url).protocol !== "https:") throw Error("Expected a public HTTPS destination");
  return `href="${escape(url)}" target="_blank" rel="noopener noreferrer"`;
};
function artwork(path, inset) {
  const image = (theme) => {
    const file = path.replace("-light.webp", "-" + theme + ".webp");
    const url = new URL("../../../../../public" + file, import.meta.url);
    const data = readFileSync(url, "base64");
    return `<img alt="" class="${theme}" src="data:image/webp;base64,${data}" />`;
  };
  return `<span class="print" style="--scale:${markRegistration(inset).scale}">${image("light")}${image("dark")}</span>`;
}
const mark = (app) => artwork(app.logo, app.logoInset);
function entry(app) {
  const release = app.status === "Live" ? "" : `<span>${escape(app.status)}</span>`;
  return `<article aria-labelledby="app-${app.slug}">
    <div class="shelf">${mark(app)}</div>
    <div>
      <div class="name">
        <h3 id="app-${app.slug}" translate="no"><a class="text-link" ${external(app.href)}>${escape(app.name)} {{out}}</a></h3>
        ${release}
      </div>
      <p>${escape(app.description)}</p>
      <p class="platform">${escape(app.platform)}</p>
      <div class="byline">
        <span>${escape(app.privacy)}</span>
        <a class="text-link" aria-label="${escape(app.name)} source" ${external(app.repo)}>Source {{out}}</a>
      </div>
    </div>
  </article>`;
}

// Lay out the arms between the pins. A quadratic passing through the
// suspension point keeps every wire attached, including the sloping arms.
function mobile() {
  const step = 94,
    size = 92;
  const width = apps.length * step + 26;
  const wires = [];
  let bottom = 0;
  function arm(x, y, from, to, depth) {
    const count = to - from;
    if (count === 1) {
      const rim = y + [40, 112, 49, 77, 138, 64][from % 6];
      bottom = Math.max(bottom, rim + 112);
      wires.push(`<path d="M${x} ${y}V${rim}"/>`);
      return [{ x, y: rim + size / 2 }];
    }
    const split = from + Math.ceil(count / 2);
    const left = 60 + ((from + split - 1) * step) / 2;
    const right = 60 + ((split + to - 1) * step) / 2;
    const low = y + [65, 44, 36][Math.min(depth, 2)];
    const a = low - 10,
      b = low + (depth === 1 ? -16 : 6);
    const t = (x - left) / (right - left);
    const mid = low - (depth ? 22 : 36);
    const cy = (mid - a * (1 - t) ** 2 - b * t ** 2) / (2 * t * (1 - t));
    wires.push(`<path d="M${x} ${y}V${mid} M${left} ${a}Q${(left + right) / 2} ${cy} ${right} ${b}"/>
      <circle cx="${x}" cy="${mid}" r="2"/>`);
    return [...arm(left, a, from, split, depth + 1), ...arm(right, b, split, to, depth + 1)];
  }
  const pins = arm(width / 2, 8, 0, apps.length, 0);
  const choices = pins.map(({ x, y }, i) => {
    const app = apps[i];
    return `<label style="left:${(100 * x) / width}%;top:${(100 * y) / bottom}%;width:${(100 * size) / width}%">
      <input type="radio" name="app" aria-label="${escape(app.name + ", " + app.platform)}" value="${app.slug}" ${i ? "" : "checked"}/>
      ${mark(app)}
    </label>`;
  });
  const links = apps.map(
    (app, i) =>
      `<a class="text-link" ${external(app.href)} data-app="${app.slug}" ${i ? 'aria-hidden="true" tabindex="-1"' : ""}>
      <span><strong>${app.platformType === "web" ? "Open" : "View"} <span translate="no">${escape(app.name)}</span></strong>
        <small>${app.platformType === "web" ? "In your browser" : escape(app.platform)}</small></span> {{out}}
    </a>`,
  );
  return `<div class="hangers" role="radiogroup" aria-label="Choose an app">
    <svg aria-hidden="true" viewBox="0 0 ${width} ${bottom}">
      <circle cx="${width / 2}" cy="8" r="4"/>${wires.join("")}
    </svg>${choices.join("")}
  </div>
  <div class="glass caption" aria-live="polite" aria-atomic="true">${links.join("")}</div>`;
}
const icons = {
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  out: "M5 19 19 5M6 5h13v13",
  fold: "m6 9 6 6 6-6",
};
export function landing(template) {
  const kerr = experiments.find((app) => app.slug === "kerr");
  const nav = template.match(/<nav class="air-page-nav"[\s\S]*?<\/nav>/)[0];
  const parts = {
    nav,
    mobile: mobile(),
    brand: artwork("/composer/cloakyard-light.webp"),
    web: apps
      .filter((a) => a.platformType === "web")
      .map(entry)
      .join(""),
    macos: apps
      .filter((a) => a.platformType === "macos")
      .map(entry)
      .join(""),
    folio: ["", "-open", "-care"]
      .map((suffix) => artwork("/composer/cloakyard-folio" + suffix + "-light.webp"))
      .join(""),
    experiment: `<h3><a class="text-link" ${external(kerr.href)}>${escape(kerr.name)} {{out}}</a></h3>
      <p>${escape(kerr.description)}</p>
      <a class="text-link" aria-label="KERR source" ${external(kerr.repo)}>Source {{out}}</a>`,
  };
  return template
    .replace(/<!-- (\w+) -->/g, (_, part) => parts[part])
    .replace(
      /{{(\w+)}}/g,
      (_, key) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`,
    );
}
