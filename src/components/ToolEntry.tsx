import { ArrowUpRight, GitBranch } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ProductivityTool } from "../data/tools";
import { ProductMark } from "./ProductMark";
import { paperImage } from "./mobile/paper-material";
import { paperMotionRestriction } from "./mobile/motion-preferences";

export function ToolEntry({ tool, index }: { tool: ProductivityTool; index: number }) {
  const paper = useRef<HTMLImageElement>(null);
  const animation = useRef<Animation | undefined>(undefined);
  useEffect(() => () => animation.current?.cancel(), []);

  function nudge() {
    document.dispatchEvent(new CustomEvent("paper-select", { detail: tool.slug }));
    animation.current?.cancel();
    if (paperMotionRestriction() || !paper.current?.animate) return;
    animation.current = paper.current?.animate(
      [
        { rotate: "0deg" },
        { rotate: "-7deg", offset: 0.32 },
        { rotate: "3deg", offset: 0.7 },
        { rotate: "0deg" },
      ],
      { duration: 360, easing: "ease-out" },
    );
  }

  return (
    <article className="tool-entry">
      <div className="tool-sculpture" data-paper-slot={tool.slug} data-paper-index={index}>
        <img
          className="tool-paper"
          ref={paper}
          src={paperImage(tool.slug)}
          alt=""
          draggable={false}
        />
        <button
          className="tool-nudge"
          type="button"
          aria-label={`Nudge the ${tool.name} glass object`}
          onClick={nudge}
        />
      </div>
      <div className="tool-info" data-air-reveal="">
        <div className="tool-heading">
          <h3 translate="no">
            <a className="tool-name text-link" href={tool.href}>
              <ProductMark src={tool.logo} className="tool-logo" />
              <span>{tool.name}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </h3>
          {tool.status !== "Live" && <span className="tool-status">{tool.status}</span>}
        </div>
        <p className="tool-description">{tool.description}</p>
        <div className="tool-meta">
          <p className="tool-platform">
            {tool.platform}
            <span>{tool.privacy}</span>
          </p>
          <a
            className="air-icon-button air-button--quiet"
            href={tool.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${tool.name} source on GitHub`}
          >
            <GitBranch size={16} aria-hidden="true" />
          </a>
        </div>
        <span className="air-reveal-veil" aria-hidden="true" />
      </div>
    </article>
  );
}
