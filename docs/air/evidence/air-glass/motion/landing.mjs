import { refract } from "./refraction.mjs";
import { closeNavigationMenu, prepareSectionScroll } from "../../../../../design/air/motion.mjs";

const menu = document.querySelector("#menu");
const choices = document.querySelector(".hangers");
const links = document.querySelectorAll(".caption a");
function select() {
  const slug = choices.querySelector(":checked").value;
  for (const link of links) {
    if (link.dataset.app === slug) {
      link.removeAttribute("aria-hidden");
      link.removeAttribute("tabindex");
    } else {
      link.setAttribute("aria-hidden", "true");
      link.tabIndex = -1;
    }
  }
}
choices.addEventListener("change", () => {
  choices.dataset.touched = "";
  select();
});
window.addEventListener("pageshow", select);
select();

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (
    !link ||
    event.defaultPrevented ||
    event.button ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  )
    return;
  if (menu.contains(link)) closeNavigationMenu(menu, link);
  if (!link.getAttribute("href").startsWith("#")) return;
  prepareSectionScroll(event);
  // In srcdoc a fragment may resolve against the containing guide.
  // Keep the host's reading position, route and Back history untouched.
  if (window !== parent) {
    event.preventDefault();
    const target = document.getElementById(link.hash.slice(1));
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }
});
menu.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.open) return;
  event.preventDefault();
  menu.open = false;
  menu.querySelector("summary").focus();
});

for (const section of document.querySelectorAll("#principles details")) {
  function collapse() {
    const summary = section.querySelector("summary");
    summary.focus({ preventScroll: true });
    section.open = false;
    summary.scrollIntoView({ block: "nearest" });
  }
  section.querySelector("button").addEventListener("click", collapse);
  section.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !section.open) return;
    event.preventDefault();
    collapse();
  });
}
document.documentElement.dataset.ready = "";
refract(document.querySelectorAll(".caption"));
