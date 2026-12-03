export interface PaperMaterial {
  key: string;
  label: string;
  width: number;
  height: number;
  /** Attachment point within the transparent artwork, in source coordinates. */
  pinX: number;
  pinY: number;
  mass: number;
}

const materials: PaperMaterial[] = [
  { key: "pdf", label: "Bevelled glass page", width: 184, height: 221, pinX: 91, pinY: 4, mass: 1 },
  { key: "resume", label: "Etched résumé", width: 170, height: 272, pinX: 85, pinY: 8, mass: 1.05 },
  {
    key: "img",
    label: "Etched landscape slide",
    width: 216,
    height: 152,
    pinX: 108,
    pinY: 10,
    mass: 0.92,
  },
  { key: "drop", label: "Glass parcel", width: 154, height: 150, pinX: 77, pinY: 5, mass: 1.28 },
  { key: "roll", label: "Cast film strip", width: 123, height: 254, pinX: 70, pinY: 4, mass: 0.76 },
  {
    key: "tools",
    label: "Bevelled glass folder",
    width: 172,
    height: 162,
    pinX: 59,
    pinY: 8,
    mass: 1.08,
  },
];
const tag: PaperMaterial = {
  key: "tag",
  label: "Frosted glass tag",
  width: 140,
  height: 174,
  pinX: 70,
  pinY: 22,
  mass: 1,
};

export function paperMaterial(slug: string): PaperMaterial {
  return materials.find((material) => material.key === slug) ?? tag;
}

export function paperImage(slug: string): string {
  const { key } = paperMaterial(slug);
  return key === "img" ? "/glass/img.svg" : `/glass/${key}.webp`;
}
