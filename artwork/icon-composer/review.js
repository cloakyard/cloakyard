const products = [
  "Cloakyard",
  "CloakPDF",
  "CloakResume",
  "CloakIMG",
  "CloakDrop",
  "CloakRoll",
  "CloakTools",
];
const marks = document.querySelector(".marks");
const appearance = document.querySelector("select");
const system = matchMedia("(prefers-color-scheme: dark)");
const template = document.querySelector("template");

for (const product of products) {
  const article = template.content.firstElementChild.cloneNode(true);
  article.querySelector("h2").textContent = product;
  const current = article.querySelector("figure");
  const study = current.cloneNode(true);
  current.querySelector("figcaption").textContent = "Current";
  study.querySelector("figcaption").textContent = "Icon Composer";
  article.append(study);
  for (const figure of [current, study]) {
    const label = figure.querySelector("figcaption").textContent;
    figure.querySelector("a").setAttribute("aria-label", `Open ${product} · ${label}`);
  }
  marks.append(article);
}

function display(figure, path) {
  figure.querySelector("a").href = path;
  for (const image of figure.querySelectorAll("img")) image.src = path;
}

function update() {
  const theme =
    appearance.value === "system" ? (system.matches ? "dark" : "light") : appearance.value;
  document.documentElement.dataset.airTheme = theme;
  const suffix = theme === "dark" ? "-dark" : "";
  for (const article of marks.querySelectorAll("article")) {
    const slug = article.querySelector("h2").textContent.toLowerCase();
    const [current, study] = article.querySelectorAll("figure");
    const directory = slug === "cloakyard" ? "" : "brands/";
    display(current, `../../public/${directory}${slug}-mark${suffix}.svg`);
    display(study, `web/${slug}-${theme}.webp`);
  }
  display(
    document.querySelector(".artwork figure:last-child"),
    `web/cloakpdf-opening-${theme}.webp`,
  );
}

appearance.addEventListener("change", update);
system.addEventListener("change", update);
update();
