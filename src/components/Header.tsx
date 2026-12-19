import { watchNavigationFocus, closeNavigationMenu } from "../../docs/air/motion.mjs";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";

const navigation = [
  { href: "#tools", label: "The tools" },
  { href: "#experiments", label: "Curiosity" },
  { href: "#principles", label: "Our approach" },
];

export function Header({ reading = false }: { reading?: boolean }) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  useEffect(() => watchNavigationFocus(disclosure.current), []);
  return (
    <>
      <a className="air-page-skip air-button" href="#main">
        Skip to content
      </a>
      <header
        data-air-navigation={reading ? undefined : ""}
        className="air-page-header site-header site-frame"
      >
        <Brand />
        <nav className="air-page-nav desktop-navigation" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={reading ? `/${item.href}` : item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="desktop-source text-link"
          href="https://github.com/cloakyard/cloakyard"
          target="_blank"
          rel="noreferrer"
        >
          Source <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
        </a>
        <details
          className="mobile-navigation"
          ref={disclosure}
          onKeyDown={(event) => {
            if (event.key === "Escape" && disclosure.current?.open) {
              disclosure.current.open = false;
              disclosure.current.querySelector("summary")?.focus();
              event.preventDefault();
            }
          }}
        >
          <summary
            className="air-icon-button air-button--quiet"
            data-air-header-action="menu"
            aria-label="Menu"
            title="Menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M2 7h16" />
              <path d="M2 13h16" />
            </svg>
          </summary>
          <nav
            className="air-page-nav"
            aria-label="Primary navigation"
            onClick={(event) => {
              const link = (event.target as Element).closest("a");
              if (link && disclosure.current) closeNavigationMenu(disclosure.current, link);
            }}
          >
            {navigation.map((item) => (
              <a key={item.href} href={reading ? `/${item.href}` : item.href}>
                {item.label}
              </a>
            ))}
            <a href="https://github.com/cloakyard/cloakyard" target="_blank" rel="noreferrer">
              Source <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </nav>
        </details>
      </header>
    </>
  );
}
