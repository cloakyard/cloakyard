import { landingMark } from "./GlassMark";
import { ProductMark } from "./ProductMark";
export function Brand({ landing = false }: { landing?: boolean }) {
  return (
    <a className="air-page-brand brand" href="/" aria-label="Cloakyard home">
      {landing ? (
        <picture>
          {/* Distinct cache keys repaint the selected glass disc on live WebKit theme changes. */}
          <source
            media="(prefers-color-scheme: dark)"
            srcSet={`${landingMark}?appearance=dark#night`}
          />
          <img
            src={`${landingMark}?appearance=light#day`}
            className="air-page-mark"
            alt=""
            width="36"
            height="36"
          />
        </picture>
      ) : (
        <ProductMark src="/cloakyard-mark.svg" className="air-page-mark" />
      )}
      <span className="brand-word" translate="no">
        Cloakyard
      </span>
    </a>
  );
}
