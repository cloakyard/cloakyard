import { refract } from "./refraction.mjs";
import "./hints.mjs";

const main = document.querySelector("main");
const theme = document.querySelector("#theme");
const system = matchMedia("(prefers-color-scheme: dark)");
function syncTheme() {
  const override = document.documentElement.dataset.airTheme;
  theme.setAttribute("aria-pressed", override ? override === "dark" : system.matches);
}
system.addEventListener("change", syncTheme);
theme.onclick = () => {
  document.documentElement.dataset.airTheme =
    theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
  syncTheme();
};
syncTheme();

const pan = document.querySelector('input[type="range"]');
function move() {
  main.style.setProperty("--offset", pan.value + "px");
  pan.parentElement.style.setProperty(
    "--p",
    (100 * (pan.valueAsNumber - Number(pan.min))) / (pan.max - pan.min) + "%",
  );
}
pan.oninput = move;
move();
for (const input of document.querySelectorAll('input[type="radio"]')) {
  input.onchange = () => {
    main.dataset[input.name] = input.value;
  };
  if (input.checked) input.onchange();
}
const lens = document.querySelector("#lens");
refract([lens]);
const solid = matchMedia(
  "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
);
function report() {
  const filter = getComputedStyle(lens, "::before").backdropFilter;
  const opaque = !filter || filter === "none";
  const bent = !opaque && filter.includes("url(");
  const [first, second] = document.querySelectorAll("figcaption");
  // Keep a meaningful comparison when displacement is unavailable.
  main.toggleAttribute("data-compare-solid", !opaque && !bent);
  first.textContent = bent ? "Air Glass" : "Solid";
  second.textContent = opaque ? "Solid" : bent ? "With refraction" : "Air Glass";
  document.querySelector("#status").textContent = opaque
    ? "Both samples use the solid finish."
    : "";
}
solid.addEventListener("change", report);
new MutationObserver(report).observe(lens, { attributes: true, attributeFilter: ["style"] });
report();
