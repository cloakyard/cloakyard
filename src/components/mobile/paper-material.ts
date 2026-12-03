export interface PaperMaterial {
  key: string;
  label: string;
  width: number;
  height: number;
  /** Attachment point within the transparent bitmap, in source pixels. */
  pinX: number;
  pinY: number;
  mass: number;
}

const materials: PaperMaterial[] = [
  { key: "pdf", label: "Folded page", width: 184, height: 221, pinX: 91, pinY: 4, mass: 1 },
  { key: "resume", label: "Résumé sheet", width: 206, height: 272, pinX: 114, pinY: 3, mass: 1.05 },
  { key: "img", label: "Mountain print", width: 211, height: 166, pinX: 106, pinY: 11, mass: 0.92 },
  { key: "drop", label: "Tied parcel", width: 150, height: 154, pinX: 80, pinY: 10, mass: 1.28 },
  { key: "roll", label: "Film strip", width: 123, height: 271, pinX: 76, pinY: 2, mass: 0.76 },
  { key: "tools", label: "Pocket folder", width: 153, height: 187, pinX: 62, pinY: 5, mass: 1.08 },
];
const tag: PaperMaterial = {
  key: "tag",
  label: "Folded paper tag",
  width: 140,
  height: 174,
  pinX: 70,
  pinY: 0,
  mass: 1,
};

export function paperMaterial(slug: string): PaperMaterial {
  return materials.find((material) => material.key === slug) ?? tag;
}

export function paperImage(slug: string): string {
  return `/paper/${paperMaterial(slug).key}.webp`;
}
