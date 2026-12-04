import { privacyPage } from "./scripts/privacy-build";
import { gzipSync } from "node:zlib";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Header } from "./src/components/Header";
import { Footer } from "./src/components/Footer";
import { defaultExclude, defineConfig } from "vite-plus";

export default defineConfig({
  test: { exclude: [...defaultExclude, ".agents/skills/**", ".claude/skills/**"] },
  build: {
    rollupOptions: {
      input: { main: "index.html", privacy: "privacy/index.html", recovery: "404.html" },
    },
  },
  plugins: [
    react(),
    privacyPage(),
    {
      name: "yard-recovery-navigation",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          if (!html.includes("<!--air-recovery-header-->")) return;
          return html
            .replace("<!--air-recovery-header-->", () =>
              renderToStaticMarkup(createElement(Header, { reading: true })),
            )
            .replace("<!--air-recovery-footer-->", () =>
              renderToStaticMarkup(createElement(Footer)),
            );
        },
      },
    },
    {
      name: "air-home-asset-budgets",
      generateBundle(_options, bundle) {
        const chunks = Object.values(bundle).filter((asset) => asset.type === "chunk");
        const entry = chunks.find((chunk) => chunk.isEntry && chunk.name === "main");
        if (!entry || gzipSync(entry.code).byteLength > 85_000)
          this.error("Home entry exceeds 85 kB gzip");
      },
    },
  ],
  fmt: {
    ignorePatterns: [
      ".agents/**",
      ".claude/skills/**",
      "design/air/assets/**",
      "docs/air/assets/**",
    ],
  },
  lint: {
    ignorePatterns: [
      ".agents/**",
      ".claude/skills/**",
      "design/air/assets/**",
      "docs/air/assets/**",
    ],
  },
});
