// @ts-check
import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

const PRODUCTION_URL = "https://kittycodecreative.com";
const site =
  process.env.CONTEXT === "production"
    ? PRODUCTION_URL
    : process.env.DEPLOY_PRIME_URL || PRODUCTION_URL;

export default defineConfig({
  site,
  vite: {
    build: { cssMinify: "esbuild" },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/thank-you"),
    }),
  ],
});
