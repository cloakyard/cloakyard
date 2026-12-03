import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Hand } from "lucide-react";
import type { ProductivityTool } from "../../data/tools";
import { ProductMark } from "../ProductMark";
import { makeLayout, paperBranches, project } from "./armature";
import { anchorStyle, hardwarePaths, stageViewBox } from "./artwork";
import { GlassCutout, GlassPigments } from "./GlassPigments";
import { paperMaterial } from "./paper-material";
import { paperMotionRestriction, watchPaperMotionRestriction } from "./motion-preferences";
import "./paper-mobile.css";

export function PaperMobile({ tools }: { tools: readonly ProductivityTool[] }) {
  const branches = useMemo(() => paperBranches(tools), [tools]);
  const [selectedBranch, selectBranch] = useState(0);
  const branch = Math.min(selectedBranch, Math.max(0, branches.length - 1));
  const items = branches[branch];
  const materials = useMemo(() => items?.map((tool) => paperMaterial(tool.slug)) ?? [], [items]);
  const layout = useMemo(() => makeLayout(materials), [materials]);
  const rest = useMemo(
    () => project(layout, Array(1 + layout.arms.length + 2 * materials.length).fill(0)),
    [layout, materials],
  );
  const paths = useMemo(() => hardwarePaths(rest), [rest]);
  const [motion, setMotion] = useState(paperMotionRestriction);
  const [activeSlug, selectPiece] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const active = items?.find((tool) => tool.slug === activeSlug);
  const interactive = motion === null;
  const caption = active
    ? `${active.name} · ${paperMaterial(active.slug).label}`
    : "Tug a piece, then follow it down.";

  useEffect(() => watchPaperMotionRestriction(setMotion), []);
  useEffect(() => {
    const select = (event: Event) => {
      const slug = (event as CustomEvent<unknown>).detail;
      const index = branches.findIndex((group) => group.some((tool) => tool.slug === slug));
      if (index !== -1 && typeof slug === "string") {
        selectBranch(index);
        selectPiece(slug);
      }
    };
    document.addEventListener("paper-select", select);
    return () => document.removeEventListener("paper-select", select);
  }, [branches]);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    node.dispatchEvent(new CustomEvent("paper-branch-change", { bubbles: true }));
    if (!interactive || !items?.length) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void import("./interaction")
      .then(({ mountMobile }) => {
        if (!cancelled)
          destroy = mountMobile(node, layout, materials, (i) => selectPiece(items[i].slug));
      })
      .catch(() => {
        if (!cancelled) setMotion("unsupported");
      });
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [branch, interactive, items, layout, materials]);

  if (!items?.length) return null;
  function changeBranch(n: number) {
    if (n < 0 || n >= branches.length || n === branch) return;
    const figure = stage.current?.closest("figure");
    if (figure) {
      const bounds = figure.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.13) {
        const inset = Math.max(16, (window.innerHeight - bounds.height) / 2);
        window.scrollBy({ top: bounds.top - inset, behavior: "instant" });
      }
    }
    selectPiece("");
    selectBranch(n);
  }
  return (
    <figure className="paper-mobile" aria-label="The Cloakyard frosted glass mobile">
      <div
        ref={stage}
        className="paper-stage"
        role={interactive ? "group" : "img"}
        aria-label={
          interactive
            ? "Interactive balancing sculpture"
            : "A wire mobile balancing " +
              materials.map((material) => material.label.toLowerCase()).join(", ")
        }
        data-paper-hero=""
        data-paper-branch={branch}
        data-paper-motion={motion ?? "interactive"}
      >
        <GlassPigments tools={tools} />
        <div key={`${branch}-${interactive}`} className="paper-art">
          <svg
            className="paper-wires"
            viewBox={stageViewBox}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {Object.entries(paths).map(([key, d]) => (
              <path key={key} data-wire={key} d={d} />
            ))}
          </svg>
          {items.map((tool, i) => {
            const material = materials[i];
            const style = {
              ...anchorStyle(rest.pieces[i]),
              "--paper-width": String(material.width / 16.06) + "cqw",
              "--paper-pin-x": String((-100 * material.pinX) / material.width) + "%",
              "--paper-pin-y": String((-100 * material.pinY) / material.height) + "%",
            } as CSSProperties;
            return (
              <div className="paper-leaf" key={tool.slug} style={style}>
                <GlassCutout
                  tool={tool}
                  data-paper-piece={tool.slug}
                  width={material.width}
                  height={material.height}
                />
              </div>
            );
          })}
          {interactive
            ? items.map((tool, i) => (
                <button
                  key={tool.slug}
                  type="button"
                  className="paper-grip"
                  data-paper-grip={tool.slug}
                  aria-label={`Nudge ${tool.name} ${materials[i].label.toLowerCase()}`}
                />
              ))
            : null}
        </div>
      </div>
      {interactive ? (
        <figcaption className="paper-caption">
          {active ? (
            <ProductMark src={active.logo} className="paper-caption-mark" />
          ) : (
            <Hand size={16} aria-hidden="true" />
          )}
          <span role="status">{caption}</span>
        </figcaption>
      ) : null}
      {branches.length > 1 ? (
        <nav className="paper-branches" aria-label="Sculpture branches">
          <button
            type="button"
            className="air-icon-button"
            aria-label="Previous branch"
            aria-disabled={branch === 0}
            onClick={() => changeBranch(branch - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span aria-live="polite">
            Branch {branch + 1} of {branches.length}
          </span>
          <button
            type="button"
            className="air-icon-button"
            aria-label="Next branch"
            aria-disabled={branch === branches.length - 1}
            onClick={() => changeBranch(branch + 1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </figure>
  );
}
