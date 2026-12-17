import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { default: init } = await import("canvaskit-wasm/full");
const CanvasKit = await init({
  locateFile: (f) => require.resolve(`canvaskit-wasm/bin/full/${f}`),
});

const W = 1200,
  H = 630;
const surface = CanvasKit.MakeSurface(W, H);
const canvas = surface.getCanvas();
const rect = CanvasKit.XYWHRect(0, 0, W, H);
const fill = (shader) => {
  const p = new CanvasKit.Paint();
  p.setShader(shader);
  canvas.drawRect(rect, p);
  p.delete();
};

fill(
  CanvasKit.Shader.MakeLinearGradient(
    [0, 0],
    [0, H],
    [CanvasKit.Color(20, 12, 9, 1), CanvasKit.Color(8, 7, 9, 1)],
    [0, 1],
    CanvasKit.TileMode.Clamp,
  ),
);

fill(
  CanvasKit.Shader.MakeRadialGradient(
    [70, -30],
    560,
    [CanvasKit.Color(210, 70, 18, 0.5), CanvasKit.Color(210, 70, 18, 0.0)],
    [0, 1],
    CanvasKit.TileMode.Clamp,
  ),
);

fill(
  CanvasKit.Shader.MakeRadialGradient(
    [40, -60],
    300,
    [CanvasKit.Color(238, 108, 42, 0.4), CanvasKit.Color(238, 108, 42, 0.0)],
    [0, 1],
    CanvasKit.TileMode.Clamp,
  ),
);

const fontData = new Uint8Array(fs.readFileSync("src/assets/og/Inter-Bold.ttf"));
const typeface = CanvasKit.Typeface.MakeFreeTypeFaceFromData(fontData.buffer);

const nameFont = new CanvasKit.Font(typeface, 40);
nameFont.setSubpixel(true);
const namePaint = new CanvasKit.Paint();
namePaint.setColor(CanvasKit.Color(255, 255, 255, 1));
namePaint.setAntiAlias(true);
canvas.drawText("KittyCode Creative", 198, 139, namePaint, nameFont);

const urlFont = new CanvasKit.Font(typeface, 36);
urlFont.setSubpixel(true);
const urlPaint = new CanvasKit.Paint();
urlPaint.setColor(CanvasKit.Color(217, 71, 19, 1));
urlPaint.setAntiAlias(true);
canvas.drawText("kittycodecreative.com", 70, H - 58, urlPaint, urlFont);

const img = surface.makeImageSnapshot();
const png = img.encodeToBytes();
fs.writeFileSync("src/assets/og/bg.png", Buffer.from(png));
console.log("wrote src/assets/og/bg.png", png.length, "bytes");
