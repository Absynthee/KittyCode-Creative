export type ProductKind = "hoodie" | "mug" | "stickers" | "cap" | "deskmat";

export interface ProductColour {
  id: string;
  label: string;
  hex: string;
}

export interface ProductSize {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  kind: ProductKind;
  name: string;
  tagline: string;
  description: string;
  tile: string;
  colourLabel?: string;
  colours: ProductColour[];
  sizeLabel: string;
  sizes: ProductSize[];
  defaultSize: string;
  highlights: string[];
  story: { title: string; text: string };
  specs: { label: string; value: string }[];
  care: string;
}

const sized = (price: number, labels: string[]): ProductSize[] =>
  labels.map((label) => ({ label, price }));

export const products: Product[] = [
  {
    id: "clowder-hoodie",
    kind: "hoodie",
    name: "The Clowder Hoodie",
    tagline: "Twelve cats, one very comfy hoodie.",
    description:
      "A clowder is the proper word for a group of cats, and this hoodie has twelve of them. It's a soft everyday pullover for late-night deploys, early dog walks and everything in between.",
    tile: "oklch(0.91 0.055 65)",
    colourLabel: "Colour",
    colours: [
      { id: "black", label: "Black", hex: "#1b1b1b" },
      { id: "charcoal", label: "Charcoal", hex: "#4a4c50" },
      { id: "grey", label: "Grey", hex: "#b9babd" },
      { id: "white", label: "White", hex: "#f3f2ef" },
      { id: "sand", label: "Sand", hex: "#d8c7a6" },
      { id: "pink", label: "Pink", hex: "#efbfcb" },
      { id: "red", label: "Red", hex: "#bc2a22" },
      { id: "maroon", label: "Maroon", hex: "#5e1a2b" },
      { id: "purple", label: "Purple", hex: "#4b2f7d" },
      { id: "navy", label: "Navy", hex: "#1f2a47" },
      { id: "royal", label: "Royal Blue", hex: "#2450a4" },
      { id: "forest", label: "Forest Green", hex: "#1f4433" },
    ],
    sizeLabel: "Size",
    sizes: sized(30, ["S", "M", "L", "XL", "2XL"]),
    defaultSize: "M",
    highlights: [
      "Unisex fit, roomy enough to layer",
      "Front pocket for cold paws",
      "Drawstring hood",
      "Twelve cats printed across the chest",
    ],
    story: {
      title: "No Two Cats Alike",
      text: "Look closely and you'll spot big ones, small ones and a few giving you the side-eye. The orange eyes stand out on every colour, from black right through to pink.",
    },
    specs: [
      { label: "Fit", value: "Unisex, regular" },
      { label: "Material", value: "Cotton blend" },
      { label: "Print", value: "Front chest" },
      { label: "Sizes", value: "S to 2XL" },
    ],
    care: "Wash inside out at 30 degrees, skip the tumble dryer and don't iron over the cats.",
  },
  {
    id: "debugging-mug",
    kind: "mug",
    name: "Debugging Mug",
    tagline: "For the tea that goes cold while you fix one last thing.",
    description:
      "Every developer knows the best debugging tool is a hot drink and a cat who listens. This one never walks across the keyboard, and it's always on your side.",
    tile: "oklch(0.89 0.045 184)",
    colourLabel: "Inside colour",
    colours: [
      { id: "orange", label: "Orange", hex: "#e8622a" },
      { id: "black", label: "Black", hex: "#2a2523" },
      { id: "teal", label: "Teal", hex: "#2f8f86" },
      { id: "blue", label: "Blue", hex: "#3f74c4" },
      { id: "pink", label: "Pink", hex: "#e79aae" },
    ],
    sizeLabel: "Size",
    sizes: [
      { label: "11oz", price: 12 },
      { label: "15oz", price: 15 },
    ],
    defaultSize: "11oz",
    highlights: [
      "Glossy white ceramic",
      "Pop of colour on the inside",
      "The coding cat, hard at work",
      "Two sizes, for tea or serious coffee",
    ],
    story: {
      title: "Always Hard at Work",
      text: "This is the same cat you'll find typing away on our website. Paws on the keyboard, eyes full of code and absolutely no intention of taking a break.",
    },
    specs: [
      { label: "Material", value: "Ceramic" },
      { label: "Finish", value: "Gloss" },
      { label: "Capacity", value: "11oz or 15oz" },
      { label: "Print", value: "Coding cat" },
    ],
    care: "Wash by hand to keep the print looking its best.",
  },
  {
    id: "laptop-stickers",
    kind: "stickers",
    name: "Laptop Stickers",
    tagline: "Four ways to improve any laptop lid.",
    description:
      "A set of four stickers for laptops, notebooks, water bottles and anything else that needs more cat. You get the face, the coding cat, a meow tag and a tiny cat made of brackets.",
    tile: "oklch(0.89 0.045 248)",
    colours: [],
    sizeLabel: "Pack",
    sizes: [
      { label: "1 set", price: 6 },
      { label: "2 sets", price: 10 },
    ],
    defaultSize: "1 set",
    highlights: [
      "Four different designs in each set",
      "Cut to shape with a white border",
      "Made for laptops, bottles and notebooks",
      "Two sets work out cheaper, so you can share",
    ],
    story: {
      title: "Spot the Hidden Cat",
      text: "Two curly brackets and a caret make a surprisingly good cat. It's a small nod to anyone who spends their day staring at code.",
    },
    specs: [
      { label: "In each set", value: "4 stickers" },
      { label: "Material", value: "Vinyl" },
      { label: "Shape", value: "Cut to shape" },
      { label: "Best on", value: "Smooth, clean surfaces" },
    ],
    care: "Wipe the surface clean first, then press down from the middle outwards.",
  },
  {
    id: "lookout-cap",
    kind: "cap",
    name: "The Lookout Cap",
    tagline: "One stitched cat, keeping watch.",
    description:
      "A relaxed cap with our cat embroidered on the front. Good for sunny days, bad hair days and video calls that start in two minutes.",
    tile: "oklch(0.89 0.06 90)",
    colourLabel: "Colour",
    colours: [
      { id: "cream", label: "Cream", hex: "#f0e6d8" },
      { id: "white", label: "White", hex: "#fafafa" },
      { id: "pink", label: "Pink", hex: "#efbfcb" },
      { id: "sky", label: "Sky Blue", hex: "#a9c8ea" },
      { id: "sage", label: "Sage", hex: "#a9bfa4" },
    ],
    sizeLabel: "Size",
    sizes: sized(20, ["One size"]),
    defaultSize: "One size",
    highlights: [
      "Embroidered, not printed",
      "Adjustable strap at the back",
      "Contrasting orange peak",
      "Soft, relaxed shape",
    ],
    story: {
      title: "Stitched, Whiskers and All",
      text: "The cat is embroidered straight onto the front panel, so it has a bit of texture and won't crack or peel. The lighter colours help those black ears stand out.",
    },
    specs: [
      { label: "Fit", value: "One size, adjustable" },
      { label: "Material", value: "Cotton" },
      { label: "Decoration", value: "Embroidery" },
      { label: "Peak", value: "Curved" },
    ],
    care: "Spot clean with a damp cloth and leave to dry naturally.",
  },
  {
    id: "clowder-desk-mat",
    kind: "deskmat",
    name: "Clowder Desk Mat",
    tagline: "Twelve supervisors for your workspace.",
    description:
      "A smooth desk mat with room for your keyboard, your mouse and a full team of cats checking your work. It's the closest you'll get to a cat on your desk without losing the Enter key.",
    tile: "oklch(0.9 0.045 20)",
    colourLabel: "Colour",
    colours: [
      { id: "orange", label: "Orange", hex: "#ee7436" },
      { id: "cream", label: "Cream", hex: "#f1e4cf" },
      { id: "teal", label: "Teal", hex: "#58aaa1" },
      { id: "sky", label: "Sky Blue", hex: "#8fb6e3" },
      { id: "lilac", label: "Lilac", hex: "#b7a3dc" },
    ],
    sizeLabel: "Size",
    sizes: [
      { label: "Medium", price: 24 },
      { label: "Large", price: 30 },
    ],
    defaultSize: "Medium",
    highlights: [
      "Smooth surface for easy mouse movement",
      "Non-slip base that stays where you put it",
      "Same cats as the Clowder Hoodie",
      "Two sizes for small and large desks",
    ],
    story: {
      title: "A Full Team on Your Desk",
      text: "The scattered cats match the ones on the hoodie, so you can coordinate your outfit with your office. We won't judge, but the cats might.",
    },
    specs: [
      { label: "Surface", value: "Smooth fabric" },
      { label: "Base", value: "Non-slip rubber" },
      { label: "Print", value: "Edge to edge" },
      { label: "Sizes", value: "Medium or Large" },
    ],
    care: "Wipe down with a damp cloth and mild soap, then dry flat.",
  },
];

export const priceFrom = (product: Product) =>
  Math.min(...product.sizes.map((size) => size.price));

export const hasPriceRange = (product: Product) =>
  product.sizes.some((size) => size.price !== product.sizes[0].price);
