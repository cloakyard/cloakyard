// Sample the authored Air motion at export time. Only the native renderer
// sees these poses. No SVG substitute for the glass is needed in the browser.
export function samplePoses(project, names, css, assembly) {
  const stage = document.createElement("div");
  stage.style.cssText = "position:absolute;width:400px;height:300px";
  document.body.append(stage);
  const styles = document.createElement("style");
  styles.textContent = css;
  document.head.append(styles);
  const style = getComputedStyle(stage);
  const spatial = style.getPropertyValue("--air-ease-in-out").trim();
  const out = style.getPropertyValue("--air-ease-out").trim();
  const layers = {};
  for (const name of names) {
    const part = document.createElement("div");
    part.style.cssText = "position:absolute;inset:0";
    stage.append(part);
    layers[name] = part;
  }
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
    case "Cloakyard.icon":
      // Keep the original arrival order and easing. Limit each lift to the
      // space above that cell inside the circular watchOS field.
      for (const [index, name] of assembly.layers.entries()) {
        const dx = index % 2 === 0 ? -6 : 6;
        const dy = -[32, 32, 32, 32, 14, 18, 18][index];
        move(
          layers[name],
          [
            { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 },
            {
              transform: `translate(${dx * 0.8}px, ${dy * 0.8}px)`,
              opacity: 1,
              offset: 0.24,
              easing: out,
            },
            { transform: "none", opacity: 1 },
          ],
          name === "open-cell" ? assembly.openDuration : assembly.duration,
          assembly.delay + index * assembly.stagger,
          "linear",
        );
      }
      break;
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
        [{ opacity: 1 }, { opacity: 0, offset: 0.1 }, { opacity: 0, offset: 0.88 }, { opacity: 1 }],
        1630,
        0,
        "linear",
      );
      break;
    case "CloakPDF-Opening.icon":
      lift("estuary-print", "translate(13%, 4%) rotate(10deg)", 1450);
      lift("tide-report", "translate(1%, -7%) rotate(3deg)", 1450);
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
    case "CloakIMG-Opening.icon": {
      lift("loupe-bezel convex-lens enlarged-sailboat", "translate(-31%, 6%)", 1960);
      move(
        layers["crop-marks"],
        [{ opacity: 1 }, { opacity: 0, offset: 0.1 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }],
        2300,
        0,
        "linear",
      );
      break;
    }
  }
  const runs = entries.map(({ element, keyframes, options }) => {
    const animation = element.animate(keyframes, { ...options, fill: "both" });
    animation.pause();
    return animation;
  });
  const duration = Math.max(...runs.map((a) => a.effect.getComputedTiming().endTime));
  // Include both registered endpoints in the 30 fps frame budget.
  const frames = Math.round((duration * (assembly?.fps ?? 30)) / 1000);
  const poses = Array.from({ length: frames }, (_, index) => {
    for (const a of runs) a.currentTime = (index * duration) / (frames - 1);
    const pose = {};
    for (const [name, part] of Object.entries(layers)) {
      const computed = getComputedStyle(part);
      if (computed.transform === "none" && computed.opacity === "1") continue;
      const [x, y] = computed.transformOrigin.split(" ").map(parseFloat);
      const t = new DOMMatrix(computed.transform === "none" ? undefined : computed.transform);
      // Orthographic projection of the hinged cover onto Composer's SVG plane.
      const m = new DOMMatrix().translate(x, y).multiply(t).translate(-x, -y);
      pose[name] = { matrix: [m.a, m.b, m.c, m.d, m.e, m.f], opacity: Number(computed.opacity) };
    }
    return pose;
  });
  stage.remove();
  styles.remove();
  return { poses, duration };
}

export function positionLayer(svg, name, pose) {
  if (!pose[name]) return svg;
  const { matrix, opacity } = pose[name];
  const [, left, top, size] = svg.match(/viewBox="(-?\d+) (-?\d+) (512|122) \d+"/);
  const x = size === "122" ? 0 : Number(left) + 58;
  const y = size === "122" ? 0 : Number(top) + 97;
  if (name === "enlarged-sailboat") {
    // The aperture travels in screen space. Counter-translate the enlarged
    // print in its rotated, scaled local coordinates to sample the coast below.
    const angle = (8.8 * Math.PI) / 180;
    const dx = -(matrix[4] * Math.cos(angle) - matrix[5] * Math.sin(angle)) / 1.4;
    const dy = -(matrix[4] * Math.sin(angle) + matrix[5] * Math.cos(angle)) / 1.4;
    const zoom = "scale(1.32) translate(-171 -64)";
    if (!svg.includes(zoom)) throw new Error("Missing loupe transform");
    svg = svg.replace(zoom, zoom + " translate(" + dx + " " + dy + ")");
  }
  const transform = `translate(${x} ${y}) matrix(${matrix.join(" ")}) translate(${-x} ${-y})`;
  const start = svg.includes("</defs>") ? "</defs>" : "</title>";
  if (!svg.includes(start)) throw new Error(`Missing SVG header on ${name}`);
  return svg
    .replace(start, `${start}<g opacity="${opacity}" transform="${transform}">`)
    .replace("</svg>", "</g></svg>");
}
