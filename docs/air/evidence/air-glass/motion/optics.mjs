import { refract } from "./refraction.mjs";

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
  document.querySelector("#status").textContent =
    !filter || filter === "none"
      ? "Both samples use the solid finish."
      : filter.includes("url(")
        ? ""
        : "Both samples use the standard blur in this browser.";
}
solid.addEventListener("change", report);
new MutationObserver(report).observe(lens, { attributes: true, attributeFilter: ["style"] });
report();
