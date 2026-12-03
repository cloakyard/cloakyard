import type { ComponentProps } from "react";
import type { ProductivityTool } from "../../data/tools";
import { paperImage } from "./paper-material";
import "./glass-pigments.css";

const pigmentId = (tool: ProductivityTool) => `yard-glass-${tool.slug}`;

type CutoutProps = { tool: ProductivityTool } & Omit<
  ComponentProps<"img">,
  "src" | "alt" | "draggable" | "style"
>;

export function GlassCutout({ tool, ...props }: CutoutProps) {
  return (
    <img
      {...props}
      src={paperImage(tool.slug)}
      alt=""
      draggable={false}
      style={
        tool.artworkPigment
          ? { filter: `url("#${pigmentId(tool)}") var(--glass-object-shadow)` }
          : undefined
      }
    />
  );
}

const toneCurve = "0 .08 .14 .2 .27 .34 .41 .5 .575 .74 .985";

export function GlassPigments({ tools }: { tools: readonly ProductivityTool[] }) {
  return (
    <svg className="glass-pigments" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {tools
          .filter((tool) => tool.artworkPigment)
          .map((tool) => (
            <filter
              id={pigmentId(tool)}
              key={tool.slug}
              x="0"
              y="0"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              {/* Work on opaque luminance. The original cutout restores exact edge
                coverage and transmission after the pigment and engraving combine. */}
              <feColorMatrix
                type="matrix"
                values=".2126 .7152 .0722 0 0
                      .2126 .7152 .0722 0 0
                      .2126 .7152 .0722 0 0
                      0     0     0     0 1"
              />
              <feComponentTransfer result="engraving">
                <feFuncR type="table" tableValues={toneCurve} />
                <feFuncG type="table" tableValues={toneCurve} />
                <feFuncB type="table" tableValues={toneCurve} />
              </feComponentTransfer>
              <feFlood floodColor={tool.artworkPigment} result="pigment" />
              <feBlend in="engraving" in2="pigment" mode="hard-light" />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          ))}
      </defs>
    </svg>
  );
}
