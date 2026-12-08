import { ProductMark } from "./ProductMark";

export function Brand() {
  return (
    <a className="air-page-brand brand" href="/" aria-label="Cloakyard home">
      <ProductMark src="/composer/cloakyard-light.webp" className="air-page-mark" />
      <span className="brand-word" translate="no">
        Cloakyard
      </span>
    </a>
  );
}
