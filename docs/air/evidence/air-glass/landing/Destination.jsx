import { useEffect, useRef } from "react";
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

// The piece that moves is never a link. Select above and follow from a stable place.
export function Destination({ active }) {
  const caption = useRef(null);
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

// Set up the shared study lens once, after React has mounted the first caption.
const watch = new MutationObserver(() => {
  const surface = document.querySelector(".destination");
  if (!surface) return;
  watch.disconnect();
  refract([surface]);
});
watch.observe(document.getElementById("root"), { childList: true, subtree: true });
