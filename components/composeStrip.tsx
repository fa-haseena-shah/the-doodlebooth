export type ColorMode = "color" | "bw";

// Strip layout, in canvas pixels
const SLOT_W = 520;
const SLOT_H = 390; // 4:3 slots
const PAD = 40;
const GAP = 24;
const FOOTER = 130;
const PAPER = "#ebe9e4";
const INK = "#292524";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image"));
    img.src = src;
  });
}

// Draw an image so it fills the box and crops the overflow (like object-cover)
function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = w / scale;
  const sh = h / scale;
  ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
}

// Done per pixel because ctx.filter isn't reliable in Safari
function toGrayscale(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const data = ctx.getImageData(x, y, w, h);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const gray = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
    px[i] = px[i + 1] = px[i + 2] = gray;
  }
  ctx.putImageData(data, x, y);
}

/** Takes photo URLs (data URLs or object URLs) and returns the finished strip as a JPEG data URL. */
export async function composeStrip(photos: string[], colorMode: ColorMode): Promise<string> {
  const images = await Promise.all(photos.map(loadImage));

  const canvas = document.createElement("canvas");
  canvas.width = SLOT_W + PAD * 2;
  canvas.height = PAD * 2 + images.length * SLOT_H + (images.length - 1) * GAP + FOOTER;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  images.forEach((img, i) => {
    const y = PAD + i * (SLOT_H + GAP);
    drawCover(ctx, img, PAD, y, SLOT_W, SLOT_H);
    if (colorMode === "bw") toGrayscale(ctx, PAD, y, SLOT_W, SLOT_H);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.strokeRect(PAD, y, SLOT_W, SLOT_H);
  });

  ctx.fillStyle = INK;
  ctx.font = "28px sans-serif";
  ctx.textAlign = "center";
  const date = new Date().toLocaleDateString();
  ctx.fillText(`doodlebooth · ${date}`, canvas.width / 2, canvas.height - PAD - FOOTER / 2 + 10);

  return canvas.toDataURL("image/jpeg", 0.92);
}