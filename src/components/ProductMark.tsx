import type { ComponentProps } from "react";

type MarkProps = Omit<ComponentProps<"img">, "src" | "alt" | "srcSet"> & { src: string };

/** Keep the fixed dark source so WebKit repaints on live appearance changes. */
export function ProductMark({ src, width = 36, height = 36, ...props }: MarkProps) {
  return (
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={src.replace(/-light\.webp$/, "-dark.webp")}
      />
      <img {...props} src={src} alt="" width={width} height={height} draggable={false} />
    </picture>
  );
}
