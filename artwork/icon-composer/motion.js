// The study opens from Finder. Load one transparent sheet only on request.
// Every frame has already passed through Icon Composer with its own layer poses.
function mountScene(figure) {
  const project = figure.dataset.project;
  const root = figure.querySelector(".air-artwork");
  const still = root.querySelector("img");
  let active;
  let ready = false;

  async function run(animate) {
    if (!ready) return;
    const { columns, rows, frames, duration } = window.composerMotion[project];
    const parts = document.createElement("div");
    active = parts;
    parts.className = "parts";
    parts.setAttribute("aria-hidden", "true");
    const sheet = new Image();
    sheet.alt = "";
    sheet.src = still.src.replace(/-(light|dark)\.webp$/, "-motion-$1.webp");
    sheet.style.width = columns * 100 + "%";
    sheet.style.height = rows * 100 + "%";
    parts.append(sheet);
    await sheet.decode();
    if (active !== parts) return;
    if (sheet.naturalWidth !== columns * 512 || sheet.naturalHeight !== rows * 384)
      throw new Error("Invalid Composer replay sheet");

    // Hold each tile until the next frame. Interpolating across a row boundary
    // would briefly expose every intervening pose.
    const keyframes = Array.from({ length: frames }, (_, i) => ({
      transform: `translate(${(-100 * (i % columns)) / columns}%, ${(-100 * Math.floor(i / columns)) / rows}%)`,
      easing: "steps(1, end)",
    }));
    const fade = parseFloat(getComputedStyle(root).getPropertyValue("--air-motion-press"));
    const total = duration + 2 * fade;
    // Share one opacity budget across the transparent edges and shadows.
    const blend = [
      { opacity: 1 },
      { opacity: 0, offset: fade / total },
      { opacity: 0, offset: 1 - fade / total },
      { opacity: 1 },
    ];
    const timing = { duration: total, easing: "linear" };
    root.prepend(parts);
    await animate([
      { element: sheet, keyframes, options: { duration, delay: fade, easing: "linear" } },
      { element: still, keyframes: blend, options: timing },
      {
        element: parts,
        keyframes: blend.map((frame) => ({ ...frame, opacity: 1 - frame.opacity })),
        options: timing,
      },
    ]);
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

if (window.mountAirArtwork && window.composerMotion && HTMLImageElement.prototype.decode) {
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
