/** Every registered mark hangs at its circle's north pole. Some masters include transparent padding. */
export function markRegistration(inset = 0) {
  const diameter = 184;
  const scale = 1 / (1 - 2 * inset);
  const size = diameter * scale;
  return { scale, size, pinX: size / 2, pinY: size * inset };
}

export type MarkRegistration = ReturnType<typeof markRegistration>;
