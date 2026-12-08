// The review page opens from Finder, so web/replay.js supplies the shared
// Air lifecycle and each project's front-to-back layer order without fetch().
function mountScene(figure) {
  const project = figure.dataset.project;
  const root = figure.querySelector(".air-artwork");
  const still = root.querySelector("img");
  let active;
  let ready = false;

  async function run(animate) {
    // Start the comparison at rest. Only a deliberate replay loads the vectors.
    if (!ready) return;
    const theme = document.documentElement.dataset.airTheme;
    const parts = document.createElement("div");
    active = parts;
    parts.className = "parts";
    parts.setAttribute("aria-hidden", "true");
    const layers = {};
    const files = window.composerLayers[project][theme];
    for (const file of files) {
      const name = file.replace(/(-dark)?\.svg$/, "");
      const part = document.createElement("div");
      part.className = "part";
      part.dataset.layer = name;
      const img = new Image();
      img.alt = "";
      img.src = `${project}/Assets/${file}`;
      part.append(img);
      layers[name] = part;
      parts.prepend(part);
    }
    const style = getComputedStyle(root);
    const spatial = style.getPropertyValue("--air-ease-in-out").trim();
    const out = style.getPropertyValue("--air-ease-out").trim();
    const entries = [];
    function move(element, keyframes, duration, delay = 0, easing = spatial) {
      entries.push({ element, keyframes, options: { duration, delay, easing } });
    }
    // Begin and end at the registered pose. Lift the pieces, then show
    // the operation without a jump back to a separate starting picture.
    function lift(names, pose, duration, delay = 0) {
      for (const name of names.split(" ")) {
        move(
          layers[name],
          [
            { transform: "none", easing: out },
            { transform: pose, offset: 0.32, easing: spatial },
            { transform: "none" },
          ],
          duration,
          delay,
          "linear",
        );
      }
    }
    switch (project) {
      case "CloakDrop-Opening.icon":
        lift("package", "translate(18%, -6%) rotate(12deg)", 1050);
        lift("disk-image", "translate(-18%, -6%) rotate(-12deg)", 1050, 80);
        lift("zip-archive", "translateY(-5%)", 900, 140);
        layers.progress.style.transformOrigin = "31% 84%";
        move(
          layers.progress,
          [
            { transform: "scaleX(1)" },
            { transform: "scaleX(.03)", offset: 0.18 },
            { transform: "scaleX(.03)", offset: 0.36 },
            { transform: "scaleX(1)" },
          ],
          1450,
          0,
          "linear",
        );
        move(
          layers.complete,
          [
            { opacity: 1 },
            { opacity: 0, offset: 0.1 },
            { opacity: 0, offset: 0.88 },
            { opacity: 1 },
          ],
          1630,
          0,
          "linear",
        );
        break;
      case "CloakPDF-Opening.icon":
        lift("estuary-print", "translate(13%, 4%) rotate(10deg)", 1450);
        lift("loose-sheet", "translate(-5%, 3%) rotate(-7deg)", 1450);
        break;
      case "CloakResume-Opening.icon":
        lift("career-history year-tabs", "translate(.25%, -3.333%)", 1050);
        lift("milestones", "translate(12%, -2%) rotate(10deg)", 1050);
        break;
      case "CloakTools-Opening.icon":
        lift("template", "translate(18%, 1%) rotate(9deg)", 2200);
        lift("original-print prepared-copy", "translateY(7%)", 2200, 130);
        lift("destination address", "translate(-18%, 1%) rotate(-8deg)", 2200, 260);
        break;
      case "CloakRoll-Opening.icon":
        lift("harbor-print", "translate(7%, 4%) rotate(7deg)", 2100);
        lift("gliding-print", "translate(-24%, 3%) rotate(-12deg)", 2100, 140);
        lift(
          "film-backing frosted-film coast flowers city forest",
          "translate(-17%, -14%) rotate(-8deg)",
          2100,
          140,
        );
        for (const [i, name] of ["coast", "flowers", "city", "forest"].entries()) {
          move(
            layers[name],
            [
              { opacity: 1 },
              { opacity: 0.1, offset: 0.25 },
              { opacity: 0.1, offset: 0.55 },
              { opacity: 1 },
            ],
            2100,
            (i + 1) * 140,
            "linear",
          );
        }
        break;
      case "Cloakyard-Folio.icon":
        // The cover hinges around the tilted, stitched spine.
        layers["frosted-cover"].style.transformOrigin = "50% 51%";
        lift(
          "frosted-cover",
          "rotate(-11.15deg) perspective(900px) rotateY(152deg) rotate(11.15deg)",
          2200,
        );
        break;
      case "CloakIMG-Opening.icon": {
        // Replace the fixed 1.32× crop with a live sample of the same print.
        // Cancel lens travel inside the scaled image to keep its centre registered.
        const aperture = layers["enlarged-sailboat"];
        const sample = layers["coastal-print"].cloneNode(true);
        sample.removeAttribute("data-layer");
        aperture.replaceChildren(sample);
        aperture.style.clipPath = "circle(15.68% at 65.85% 36.83%)";
        sample.style.transformOrigin = "65.85% 36.83%";
        lift("loupe-bezel convex-lens enlarged-sailboat", "translate(-31%, 6%)", 1960);
        move(
          sample,
          [
            { transform: "scale(1.32)", easing: out },
            { transform: "translate(40.92%, -7.92%) scale(1.32)", offset: 0.32, easing: spatial },
            { transform: "scale(1.32)" },
          ],
          1960,
          0,
          "linear",
        );
        move(
          layers["crop-marks"],
          [
            { opacity: 1 },
            { opacity: 0, offset: 0.1 },
            { opacity: 0, offset: 0.8 },
            { opacity: 1 },
          ],
          2300,
          0,
          "linear",
        );
        break;
      }
    }
    await Promise.all([...parts.querySelectorAll("img")].map((image) => image.decode()));
    if (active !== parts) return;
    // Composer's lighting is baked into the still. Blend only at the
    // registered pose, without doubling the opaque paper or its shadow.
    const fade = parseFloat(style.getPropertyValue("--air-motion-press"));
    for (const { options } of entries) options.delay += fade;
    const end = Math.max(...entries.map(({ options }) => options.delay + options.duration)) + fade;
    const blend = [
      { opacity: 1 },
      { opacity: 0, offset: fade / end },
      { opacity: 0, offset: 1 - fade / end },
      { opacity: 1 },
    ];
    move(still, blend, end, 0, "linear");
    root.prepend(parts);
    await animate(entries);
  }

  const lifecycle = window.mountAirArtwork(root, {
    run,
    settle() {
      active?.remove();
      active = null;
    },
  });
  // Even a visit that starts with reduced motion sees the complete pose.
  lifecycle.finish();
  ready = true;
  return lifecycle;
}

if (window.mountAirArtwork && window.composerLayers && HTMLImageElement.prototype.decode) {
  const lifecycles = [...document.querySelectorAll("[data-project]")].map(mountScene);
  const help = document.querySelector("#replay-help");
  const syncHelp = () => {
    help.hidden = !document.querySelector(".scenes button:not([hidden])");
  };
  const visibility = new MutationObserver(syncHelp);
  for (const button of document.querySelectorAll(".scenes button")) {
    visibility.observe(button, { attributeFilter: ["hidden"] });
  }
  syncHelp();
  const palette = new MutationObserver(() => lifecycles.forEach((life) => life.finish()));
  palette.observe(document.documentElement, { attributeFilter: ["data-air-theme"] });
  window.addEventListener("pagehide", (event) => {
    if (event.persisted) return;
    visibility.disconnect();
    palette.disconnect();
    lifecycles.forEach((life) => life.destroy());
  });
}
