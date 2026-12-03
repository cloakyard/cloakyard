import type { ComponentProps } from "react";
import type { ProductivityTool } from "../../data/tools";
import { paperImage } from "./paper-material";
import "./glass-pigments.css";

const tagSource = "/glass/tag.webp";
const pigmentId = (tool: ProductivityTool) => `yard-glass-${tool.slug}`;

type CutoutProps = { tool: ProductivityTool } & Omit<
  ComponentProps<"img">,
  "src" | "alt" | "draggable" | "style"
>;

export function GlassCutout({ tool, ...props }: CutoutProps) {
  const src = paperImage(tool.slug);
  const tagFinish = tool.artworkPigment ? `url("#${pigmentId(tool)}")` : "grayscale(1)";
  return (
    <img
      {...props}
      src={src}
      alt=""
      draggable={false}
      style={src === tagSource ? { filter: `${tagFinish} var(--glass-object-shadow)` } : undefined}
    />
  );
}

export function GlassPigments({ tools }: { tools: readonly ProductivityTool[] }) {
  const accented = tools.filter(
    (tool) => tool.artworkPigment && paperImage(tool.slug) === tagSource,
  );
  if (!accented.length) return null;
  return (
    <svg className="glass-pigments" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {accented.map((tool) => (
          <filter
            id={pigmentId(tool)}
            key={tool.slug}
            x="0"
            y="0"
            width="100%"
            height="100%"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix in="SourceGraphic" type="saturate" values="0" result="frost" />
            {/* The alpha difference follows the inside bevel of the punched hole.
                Only that collar catches the app colour. Keep the original silhouette. */}
            <feMorphology in="SourceAlpha" operator="erode" radius=".015 .012" result="interior" />
            <feComposite
              in="SourceAlpha"
              in2="interior"
              operator="arithmetic"
              k2="1"
              k3="-1"
              result="edge"
            />
            <feFlood
              x=".40"
              y=".065"
              width=".20"
              height=".145"
              floodColor={tool.artworkPigment}
              floodOpacity=".65"
            />
            <feComposite in2="edge" operator="in" />
            <feComposite in2="frost" operator="atop" />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
