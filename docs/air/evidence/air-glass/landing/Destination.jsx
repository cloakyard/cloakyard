import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { productivityTools } from "../../../../../src/data/tools";
import { refract } from "../motion/refraction.mjs";

export function moveSelection(event) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const current = event.currentTarget;
  const marks = Array.from(current.parentElement.querySelectorAll(".paper-grip:enabled"));
  if (!marks.length) return;
  event.preventDefault();
  const step = event.key === "ArrowLeft" ? -1 : 1;
  const next = marks[(marks.indexOf(current) + step + marks.length) % marks.length];
  next.focus({ preventScroll: true });
}

function Label({ app }) {
  const web = app.platformType === "web";
  return (
    <>
      <span>
        <strong>
          {__FAMILY__ ? "Explore" : web ? "Open" : "View"} {app.name}
        </strong>
        <small>{web ? "In your browser" : app.platform}</small>
      </span>
      {__FAMILY__ ? (
        <ArrowRight size={18} aria-hidden="true" />
      ) : (
        <ArrowUpRight size={18} aria-hidden="true" />
      )}
    </>
  );
}

// The static drawing has no physics loop. Place the same six buttons on
// its actual image bounds, once at rest and again only on resize.
export function StaticTargets({ items, active, choose }) {
  const first = useRef(null);
  useLayoutEffect(() => {
    const stage = first.current.parentElement;
    const marks = stage.querySelectorAll("[data-paper-piece]");
    const buttons = stage.querySelectorAll(".still-grip");
    function place() {
      const area = stage.getBoundingClientRect();
      const boxes = Array.from(marks, (node) => node.getBoundingClientRect());
      // Project close neighbours outwards without changing the artwork.
      const size = Math.min(44, area.width / boxes.length);
      let next = 0;
      const lefts = boxes.map((box, i) => {
        const x = Math.min(
          area.width - size * (boxes.length - i),
          Math.max(next, box.left - area.left + (box.width - size) / 2),
        );
        next = x + size;
        return x;
      });
      buttons.forEach((button, i) => {
        const box = boxes[i];
        const width = area.width < 385 ? size : Math.max(size, box.width);
        Object.assign(button.style, {
          width: width + "px",
          height: Math.max(44, box.height) + "px",
          left: lefts[i] - (width - size) / 2 + "px",
          top: box.top - area.top + Math.min(0, (box.height - 44) / 2) + "px",
        });
      });
    }
    place();
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(place);
    observer.observe(stage);
    marks.forEach((mark) => observer.observe(mark));
    return () => observer.disconnect();
  }, [items]);
  return items.map((tool, i) => (
    <button
      key={tool.slug}
      ref={i === 0 ? first : null}
      type="button"
      className="paper-grip still-grip"
      data-paper-grip={tool.slug}
      aria-pressed={tool === active}
      aria-label={"Select " + tool.name}
      tabIndex={tool === (active ?? items[0]) ? 0 : -1}
      onKeyDown={moveSelection}
      onFocus={() => choose(tool.slug)}
      onClick={() => choose(tool.slug)}
    />
  ));
}

// The piece that moves is never a link. Select above and follow from a stable place.
export function Destination({ active }) {
  const caption = useRef(null);
  useEffect(() => refract([caption.current.querySelector(".destination")]), []);
  useEffect(() => {
    if (!active) return;
    // The selection follows the painted disc. The touch rectangle can be
    // larger than the art and can shift sideways on a narrow device.
    const slug = CSS.escape(active.slug);
    const style = document.createElement("style");
    style.textContent =
      `:is([data-paper-piece="` +
      slug +
      `"],[data-paper-transit="` +
      slug +
      `"],[data-paper-slot="` +
      slug +
      `"] .tool-paper) { --chosen: 1; }
      #tool-` +
      slug +
      ` .tool-name { color:var(--air-accent); }`;
    document.head.append(style);
    return () => style.remove();
  }, [active]);
  useEffect(() => {
    const node = caption.current;
    const mobile = node.closest("figure");
    const update = () => {
      const opacity = mobile.style.getPropertyValue("--paper-rig-opacity");
      node.inert = opacity !== "" && Number(opacity) < 0.94 && !node.matches(":focus-within");
    };
    const observer = new MutationObserver(update);
    observer.observe(mobile, { attributes: true, attributeFilter: ["style"] });
    node.addEventListener("focusout", update);
    update();
    return () => {
      observer.disconnect();
      node.removeEventListener("focusout", update);
    };
  }, []);
  return (
    <figcaption ref={caption} className="paper-caption" aria-live="polite" aria-atomic="true">
      <div className="destination">
        {productivityTools.map((app) => (
          <span aria-hidden="true" key={app.slug}>
            <Label app={app} />
          </span>
        ))}
        {active ? (
          <a href={__FAMILY__ ? "#visit-" + active.slug : active.href}>
            <Label app={active} />
          </a>
        ) : (
          <a href="#web-title">
            {__FAMILY__ ? "Choose a mark or scroll" : "Scroll to follow the apps"}{" "}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </figcaption>
  );
}
