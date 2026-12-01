import { ProductMark } from "./ProductMark";
import { ArrowUpRight, GitBranch } from "lucide-react";
import type { ProductivityTool } from "../data/tools";

export function ToolEntry({ tool }: { tool: ProductivityTool }) {
  return (
    <article className="tool-entry" data-air-reveal="">
      <div className="tool-heading">
        <ProductMark src={tool.logo} className="tool-logo" />
        {tool.status !== "Live" && <span className="tool-status">{tool.status}</span>}
      </div>
      <h3 translate="no">{tool.name}</h3>
      <p className="tool-description">{tool.description}</p>
      <p className="tool-platform">
        {tool.platform}
        <span>{tool.privacy}</span>
      </p>
      <div className="tool-actions">
        <a
          className="text-link"
          href={tool.href}
          aria-label={
            tool.platformType === "web"
              ? `Open in browser: ${tool.name}`
              : `Visit website: ${tool.name}`
          }
        >
          {tool.platformType === "web" ? "Open in browser" : "Visit website"}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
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
    </article>
  );
}
