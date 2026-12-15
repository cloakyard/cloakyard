// Width, height and simulated height above the software keyboard, in CSS pixels.
export const phoneProfiles = [
  [320, 568, 300],
  [536, 320, 189],
  [375, 812, 432],
  [568, 320, 189],
  [390, 844, 485],
  [667, 375, 220],
  [430, 932, 550],
  [844, 390, 230],
];

// Exercise both cutout edges in each matrix without doubling the number of runs.
export function phoneInsets(width, height, theme) {
  return width < height
    ? { top: width === 320 ? 20 : 47, bottom: width === 320 ? 0 : 34, left: 0, right: 0 }
    : { top: 0, bottom: 21, left: theme === "light" ? 44 : 16, right: theme === "light" ? 16 : 44 };
}
