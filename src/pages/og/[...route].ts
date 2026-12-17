import { OGImageRoute } from "astro-og-canvas";
import type { OGImageOptions } from "astro-og-canvas";
import { ogPages } from "@/lib/og";

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: ogPages,
  getImageOptions: (_path, page): OGImageOptions => ({
    title: page.title,
    description: page.description,
    logo: {
      path: "./public/favicon.png",
      size: [110],
    },
    bgImage: { path: "./src/assets/og/bg.png", fit: "cover" },
    padding: 70,
    font: {
      title: {
        color: [217, 71, 19],
        size: 72,
        weight: "Bold",
        lineHeight: 1.1,
        families: ["Inter"],
      },
      description: {
        color: [214, 214, 220],
        size: 32,
        weight: "Medium",
        lineHeight: 1.4,
        families: ["Inter"],
      },
    },
    fonts: [
      "./src/assets/og/Inter-Bold.ttf",
      "./src/assets/og/Inter-Medium.ttf",
    ],
    format: "PNG",
  }),
});
