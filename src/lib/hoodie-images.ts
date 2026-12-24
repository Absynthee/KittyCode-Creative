import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/shop/hoodie/clowder-*.webp",
  { eager: true },
);

export const hoodieImages: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [
    path.replace(/^.*clowder-(.+)\.webp$/, "$1"),
    file.default,
  ]),
);
