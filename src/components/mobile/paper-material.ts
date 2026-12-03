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
  {
    key: "pdf",
    label: "Two pages in one binding",
    width: 240,
    height: 192,
    pinX: 123,
    pinY: 39,
    mass: 1,
  },
  {
    key: "resume",
    label: "Career timeline",
    width: 222,
    height: 191,
    pinX: 120,
    pinY: 13,
    mass: 1.05,
  },
  {
    key: "img",
    label: "Photo crop study",
    width: 216,
    height: 152,
    pinX: 108,
    pinY: 11,
    mass: 0.92,
  },
  {
    key: "drop",
    label: "Completed download",
    width: 154,
    height: 150,
    pinX: 77,
    pinY: 6,
    mass: 1.28,
  },
  {
    key: "roll",
    label: "Still and motion pair",
    width: 148,
    height: 202,
    pinX: 74,
    pinY: 8,
    mass: 0.76,
  },
  {
    key: "tools",
    label: "Prepared file samples",
    width: 172,
    height: 162,
    pinX: 43,
    pinY: 17,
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
  return key === "tag" ? "/glass/tag.webp" : `/glass/${key}.svg`;
}
