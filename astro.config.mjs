// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

const PRODUCTION_URL = "https://kittycodecreative.com";
const site =
  process.env.CONTEXT === "production"
    ? PRODUCTION_URL
    : process.env.DEPLOY_PRIME_URL || PRODUCTION_URL;

const shopPreview = {
  name: "shop-preview",
  hooks: {
    /** @type {import("astro").AstroIntegration["hooks"]["astro:config:setup"]} */
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command !== "dev") return;
      injectRoute({ pattern: "/shop", entrypoint: "./src/shop/index.astro" });
      injectRoute({ pattern: "/shop/[id]", entrypoint: "./src/shop/[id].astro" });
    },
  },
};

export default defineConfig({
  site,
  vite: {
    build: { cssMinify: "esbuild" },
  },
  integrations: [
    shopPreview,
    sitemap({
      filter: (page) => !page.includes("/thank-you"),
    }),
  ],
});
