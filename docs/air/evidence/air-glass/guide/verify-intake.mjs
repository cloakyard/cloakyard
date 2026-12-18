import assert from "node:assert/strict";

// Check the actual sandbox, including the space used by the guide bar.
const sizes = [
  [320, 320],
  [320, 568],
  [390, 844],
  [536, 320],
  [640, 320],
  [740, 360],
  [820, 1180],
  [960, 768],
  [961, 768],
  [1024, 768],
  [1366, 900],
  [1600, 960],
];

function checkLayout(body, { zoom, error }) {
  const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
  const check = (ok, message) => {
    if (!ok) throw Error([innerWidth, innerHeight, zoom, message].join(" · "));
  };
  const card = rect("#intake");
  const browse = rect("#browse");
  const facts = rect("#facts");
  check(body.scrollWidth <= innerWidth && body.scrollHeight <= innerHeight + 1, "page fit");
  check(browse.bottom <= card.bottom && browse.top >= facts.bottom, "Browse in view");
  check(browse.height >= (matchMedia("(any-pointer: coarse)").matches ? 44 : 40), "Browse target");
  check(rect("#remove").width === 44 && rect("#expand").height >= 44, "photo targets");
  const details = document.querySelector("#facts");
  check(details.scrollWidth <= details.clientWidth, "wrapped details");
  if (details.scrollHeight > details.clientHeight + 1)
    check(details.tabIndex === 0, "keyboard scroll");
  if (error) {
    const issue = rect("#feedback");
    check(issue.top >= facts.top - 1 && issue.bottom <= facts.bottom + 1, "rejection in view");
  }
  check(!window.resizeWarning, "stable resize");
}

async function launch(page) {
  await page.evaluate(() => document.querySelector('#index [href="#upload/1"]').click());
  await page.click("#launch");
  const frame = page.frameLocator("#demo iframe");
  await frame.locator("#photo").evaluate((photo) => photo.decode());
  return frame;
}

const pdf = { name: "photo.jpg", mimeType: "image/jpeg", buffer: Buffer.from("%PDF-1.7") };
async function checkSizes(open, theme) {
  const p = await open(390, 844, theme);
  const frame = await launch(p);
  for (const error of [false, true]) {
    if (error) {
      await frame.locator("#file").setInputFiles(pdf);
      await frame.locator("#issue:visible").waitFor();
    }
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      for (const zoom of [100, 200]) {
        await p.locator("html").evaluate((root, z) => (root.style.fontSize = z + "%"), zoom);
        await frame.locator("html").evaluate(async (root, z) => {
          root.style.fontSize = z + "%";
          await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        }, zoom);
        await frame.locator("body").evaluate(checkLayout, { zoom, error });
      }
    }
  }
  await p.close();
}

async function checkReplacement(open) {
  const p = await open(390, 844, "dark");
  const frame = await launch(p);
  const el = (id) => frame.locator("#" + id);
  const input = el("file");
  const headerDrop = await p.locator("#demo-title").evaluate((title) => {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(new File(["a"], "missed.pdf"));
    return title.dispatchEvent(
      new DragEvent("drop", { dataTransfer, bubbles: true, cancelable: true }),
    );
  });
  assert.equal(headerDrop, false, "Dropping on the bar must not navigate away");
  const focused = (id) => el(id).evaluate((node) => node === document.activeElement);
  const identity = () =>
    el("source").evaluate((node) => [
      node.innerText,
      document.querySelector("#photo").src.slice(-64),
    ]);
  const sample = await identity();
  const png = await el("photo").evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 12;
    canvas.height = 8;
    return canvas.toDataURL().split(",")[1];
  });
  const valid = { name: "lake.png", mimeType: "image/png", buffer: Buffer.from(png, "base64") };
  const [picker] = await Promise.all([p.waitForEvent("filechooser"), el("browse").tap()]);
  await picker.setFiles(valid);
  await el("filename").getByText(valid.name).waitFor();
  assert.match(await el("meta").textContent(), /^12 × 8 px/);
  assert.equal(await input.inputValue(), "");
  const accepted = await identity();
  await input.setInputFiles([]);
  assert.deepEqual(await identity(), accepted);

  for (const [file, expected] of [
    [pdf, /PDF/],
    [{ ...valid, buffer: Buffer.from([255, 216, 255]) }, /Damaged/],
    [{ ...valid, buffer: Buffer.alloc(0) }, /empty/],
  ]) {
    await input.setInputFiles(file);
    await frame.getByText(expected).first().waitFor();
    assert.deepEqual(await identity(), accepted);
  }
  await el("expand").tap();
  await frame.locator("dialog[open]").waitFor();
  assert(await focused("close"));
  assert(await el("close").evaluate((node) => node.getBoundingClientRect().left > innerWidth / 2));
  await el("close").evaluate((node) => {
    const clipboardData = new DataTransfer();
    clipboardData.items.add(new File(["pdf"], "file.pdf"));
    node.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true }));
  });
  assert.match(await el("feedback").textContent(), /empty/);
  await p.keyboard.press("Escape");
  await frame.locator("dialog[open]").waitFor({ state: "detached" });
  assert(await focused("expand"));

  // Use native DataTransfer files without reading the host clipboard.
  await el("intake").evaluate((target) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File(["a"], "a"));
    transfer.items.add(new File(["b"], "b"));
    const fire = (node, type) =>
      node.dispatchEvent(
        new DragEvent(type, { dataTransfer: transfer, bubbles: true, cancelable: true }),
      );
    fire(target, "dragenter");
    fire(target.firstElementChild, "dragenter");
    fire(target, "dragleave");
    if (!target.hasAttribute("data-over")) throw Error("Lost boundary crossing children");
    if (fire(document.body, "drop") || target.hasAttribute("data-over")) throw Error("Missed drop");
    fire(target, "drop");
  });
  assert.match(await el("feedback").textContent(), /one image/);
  await el("browse").evaluate((node) => {
    const clipboardData = new DataTransfer();
    clipboardData.items.add(new File([new Uint8Array(12_000_001)], "large"));
    node.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true }));
  });
  assert.match(await el("feedback").textContent(), /exceeds/);
  assert.deepEqual(await identity(), accepted);

  // Pause a real file selection at a known byte count. Escape belongs to the
  // read, not the parent guide. Stop must also leave Browse reachable.
  for (const escape of [true, false]) {
    await input.evaluate(() => {
      const read = FileReader.prototype.readAsArrayBuffer;
      FileReader.prototype.readAsArrayBuffer = function () {
        FileReader.prototype.readAsArrayBuffer = read;
        this.onprogress({ loaded: 7 });
      };
    });
    await input.setInputFiles(valid);
    assert.equal(await el("browse").getAttribute("aria-busy"), "true");
    assert.deepEqual(await el("read").evaluate((bar) => [bar.value, bar.max]), [
      7,
      valid.buffer.length,
    ]);
    await el("stop").focus();
    if (escape) await p.keyboard.press("Escape");
    else await el("stop").tap();
    assert(await focused("browse"));
    assert.equal(await el("browse").getAttribute("aria-busy"), "false");
    assert.deepEqual(await identity(), accepted);
  }

  // The decoder can finish after another file has already won.
  await input.evaluate(() => {
    const decode = Image.prototype.decode;
    Image.prototype.decode = async function () {
      Image.prototype.decode = decode;
      await decode.call(this);
      await new Promise((done) => {
        window.finishDecode = done;
        document.body.dataset.waiting = "";
      });
    };
  });
  await input.setInputFiles({ ...valid, name: "late.png" });
  await frame.locator("body[data-waiting]").waitFor();
  assert(await el("read").isHidden());
  assert.deepEqual(await identity(), accepted);
  const name = "رحلة-" + "long".repeat(20) + "<b>.jpg";
  await el("intake").evaluate((target, name) => {
    const dataTransfer = new DataTransfer();
    const canvas = document.createElement("canvas");
    const jpeg = atob(canvas.toDataURL("image/jpeg").split(",")[1]);
    dataTransfer.items.add(new File([Uint8Array.from(jpeg, (c) => c.charCodeAt(0))], name));
    target.dispatchEvent(new DragEvent("drop", { dataTransfer, bubbles: true, cancelable: true }));
  }, name);
  await el("stop").waitFor({ state: "hidden" });
  await input.evaluate(() => window.finishDecode());
  assert.equal(await el("filename").textContent(), name);
  assert.match(await el("meta").textContent(), /^300 × 150 px/);
  // Paste with the overflowing region focused. Reveal the message without
  // taking focus or losing the user's current image.
  await p.setViewportSize({ width: 320, height: 320 });
  await frame.locator("#facts[tabindex]").focus();
  await el("facts").evaluate((node) => {
    const clipboardData = new DataTransfer();
    clipboardData.items.add(new File(["%PDF-1.7"], "letter.pdf"));
    node.dispatchEvent(new ClipboardEvent("paste", { clipboardData, bubbles: true }));
  });
  await el("feedback").getByText(/PDF/).waitFor();
  assert(await focused("facts"));
  await frame.locator("body").evaluate(checkLayout, { zoom: 100, error: true });
  assert.equal(await el("filename").textContent(), name);
  await p.setViewportSize({ width: 390, height: 844 });
  await el("remove").tap();
  assert(await focused("browse"));
  assert(await el("preview-area").isHidden());
  await el("sample").tap();
  assert.deepEqual(await identity(), sample);
  await p.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await el("expand").tap();
  assert.equal(await frame.locator("dialog[open]").evaluate((d) => d.getAnimations().length), 0);
  await el("close").tap();
  assert(await focused("expand"));
  await p.keyboard.press("Escape");
  await p.locator("#demo iframe").waitFor({ state: "detached" });
  assert(await p.locator("#launch").evaluate((node) => node === document.activeElement));
  await p.close();
}

export async function verifyIntake(open) {
  for (const theme of ["light", "dark"]) await checkSizes(open, theme);
  await checkReplacement(open);
  console.log(
    "Verified",
    sizes.length * 8,
    "file layouts, rejection, cancellation and replacement.",
  );
}
