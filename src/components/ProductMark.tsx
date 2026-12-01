/** The fixed dark source also repaints immediately when WebKit switches appearance. */
export function ProductMark({ src, className }: { src: string; className: string }) {
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={src.replace(/\.svg$/, "-dark.svg")} />
      <img src={src} className={className} alt="" width="36" height="36" />
    </picture>
  );
}
