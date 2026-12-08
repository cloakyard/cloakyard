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
  for (const image of figure.querySelectorAll("img:not(.parts img)")) image.src = path;
}

function update() {
  const theme =
    appearance.value === "system" ? (system.matches ? "dark" : "light") : appearance.value;
  if (document.documentElement.dataset.airTheme === theme) return;
  document.documentElement.dataset.airTheme = theme;
  const suffix = theme === "dark" ? "-dark" : "";
  for (const article of marks.querySelectorAll("article")) {
    const slug = article.querySelector("h2").textContent.toLowerCase();
    const [current, study] = article.querySelectorAll("figure");
    const directory = slug === "cloakyard" ? "" : "brands/";
    display(current, `../../public/${directory}${slug}-mark${suffix}.svg`);
    display(study, `web/${slug}-${theme}.webp`);
  }
  for (const image of document.querySelectorAll('.artwork img[src$=".webp"]:not(.parts img)')) {
    const src = image.getAttribute("src").replace(/-(light|dark)\.webp$/, `-${theme}.webp`);
    display(image.closest("figure"), src);
  }
}

appearance.addEventListener("change", update);
system.addEventListener("change", update);
update();
