// This separate specimen counts actual checks. No export timer or download.
import { refract } from "./refraction.mjs";
refract(document.querySelectorAll(".raised"));
const panel = document.querySelector(".review .raised");
const all = panel.querySelector("#all");
const checks = [...panel.querySelectorAll('fieldset input[type="checkbox"]')];
const count = panel.querySelector("output");
const bar = panel.querySelector('[role="progressbar"]');
bar.setAttribute("aria-valuemax", checks.length);
function report(animate) {
  const done = checks.filter((item) => item.checked).length;
  all.checked = done === checks.length;
  all.indeterminate = done > 0 && !all.checked;
  count.value = done + " of " + checks.length;
  bar.toggleAttribute("data-increase", animate && done > Number(bar.getAttribute("aria-valuenow")));
  bar.setAttribute("aria-valuenow", done);
  bar.firstElementChild.style.width = (100 * done) / checks.length + "%";
}
panel.addEventListener("input", (event) => {
  panel.toggleAttribute("data-edited", true);
  if (event.target === all) {
    for (const item of checks) item.checked = all.checked;
  }
  if (event.target.type === "checkbox") report(true);
});
report(false);
