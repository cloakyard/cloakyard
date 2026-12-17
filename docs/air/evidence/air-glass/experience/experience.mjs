const byId = (id) => document.getElementById(id);
const doc = document.documentElement;
const lake = byId("lake"),
  quality = byId("quality"),
  half = byId("half");
const theme = byId("theme"),
  material = byId("material");
const panel = byId("panel"),
  restore = byId("restore");
const update = byId("update"),
  apply = byId("apply");
const download = byId("download"),
  formats = byId("formats");
let format = "JPEG",
  timer;
const status = (text) => {
  byId("status").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => {
    byId("status").textContent = "";
  }, 2500);
};
const size = () =>
  [lake.naturalWidth, lake.naturalHeight].map((x) => Math.round(x / (half.checked ? 2 : 1)));
function refresh() {
  byId("dimensions").textContent = size().join(" × ") + " px";
  quality.disabled = format === "PNG";
  byId("value").textContent = quality.disabled ? "Lossless" : quality.value + "%";
  quality.style.setProperty("--value", ((quality.valueAsNumber - 10) / 90) * 100 + "%");
}
function dark(on) {
  doc.dataset.airTheme = on ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(on));
}
dark(matchMedia("(prefers-color-scheme:dark)").matches);
theme.onclick = () => dark(doc.dataset.airTheme !== "dark");
material.onclick = () =>
  material.setAttribute("aria-pressed", String(doc.toggleAttribute("data-solid")));
function group(parent, change) {
  const buttons = [...parent.querySelectorAll("button")];
  buttons.forEach((button, i) => {
    button.onclick = () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      change(button, i);
    };
    button.onkeydown = (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const next =
        buttons[(buttons.length + i + (event.key === "ArrowLeft" ? -1 : 1)) % buttons.length];
      next.focus();
      next.click();
    };
  });
}
group(byId("palette"), (button) => {
  doc.dataset.airGlass = button.dataset.product;
  byId("brand").textContent = button.getAttribute("aria-label");
});
group(formats, (button, i) => {
  formats.style.setProperty("--slot", String(i));
  format = button.textContent;
  refresh();
});
half.onchange = quality.oninput = refresh;
byId("close").onclick = () => {
  panel.hidden = true;
  restore.hidden = false;
  restore.focus();
};
restore.onclick = () => {
  restore.hidden = true;
  panel.hidden = false;
  byId("close").focus();
};
byId("updates").onclick = () => {
  byId("updates").focus();
  update.showModal();
};
byId("later").onclick = () => update.close();
update.onclick = (event) => {
  const r = update.getBoundingClientRect();
  if (
    event.target === update &&
    (event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom)
  )
    update.close();
};
apply.onclick = () => {
  update.close();
  status("Preview updated. Export settings kept.");
};
download.onclick = async () => {
  if (download.getAttribute("aria-busy") === "true") return;
  download.setAttribute("aria-busy", "true");
  try {
    await lake.decode();
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = size();
    canvas.getContext("2d").drawImage(lake, 0, 0, canvas.width, canvas.height);
    const type = "image/" + format.toLowerCase();
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, type, quality.valueAsNumber / 100),
    );
    if (!blob || blob.type !== type) throw Error("Unsupported on this device");
    const link = document.createElement("a");
    link.download = "Alpine Lake." + type.slice(6).replace("jpeg", "jpg");
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    status(link.download + " ready");
  } catch {
    status("Try a different format or size.");
  } finally {
    download.removeAttribute("aria-busy");
  }
};
lake.onload = refresh;
refresh();
refract([panel, byId("palette")]);
