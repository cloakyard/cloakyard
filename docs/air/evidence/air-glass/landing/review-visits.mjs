// Shared product visits and viewport matrix for both ends of the example jump.
const products = ["pdf", "resume", "img", "drop", "roll", "tools"];
const touch = [
  [320, 480],
  [320, 544],
  [320, 568],
  [360, 640],
  [375, 667],
  [390, 544],
  [390, 844],
  [412, 732],
  [480, 620],
  [540, 720],
  [480, 320],
  [512, 375],
  [540, 360],
  [544, 320],
  [568, 320],
  [600, 375],
  [600, 600],
  [640, 360],
  [667, 375],
  [740, 360],
  [768, 540],
  [768, 580],
  [768, 700],
  [820, 1112],
  [844, 390],
  [896, 504],
  [912, 600],
  [960, 540],
  [1024, 768],
];
const pointer = [
  [960, 540],
  [1024, 600],
  [1280, 800],
  [1440, 900],
];

async function visit(p, slug) {
  await p.evaluate((name) => {
    location.hash = "visit-" + name;
  }, slug);
  const dialog = p.locator("#story-" + slug + "[open]");
  await dialog.waitFor();
  return dialog;
}
export { products, touch, pointer, visit };
