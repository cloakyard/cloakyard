// Keep the light in the room as the disc tilts. A shallow turn sweeps
// the glint round the bevel. Settle at the same angle on either end.
export function reflection({ tilt, turn, offset }) {
  return (1.2 * Math.tanh(3 * turn) - tilt - offset).toFixed(3) + "rad";
}
