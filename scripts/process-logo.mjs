import sharp from "sharp";

const SRC = "WhatsApp Image 2026-12-01 at 10.27.35 PM.jpeg";

async function whiteToTransparent(input) {
  const img = sharp(input).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    // Distance from pure white; feather the alpha near the edges of the mark.
    const whiteness = Math.min(r, g, b); // how close to white (all channels high) the pixel is
    if (whiteness > 250) {
      data[i + 3] = 0;
    } else if (whiteness > 225) {
      const t = (250 - whiteness) / (250 - 225);
      data[i + 3] = Math.round(255 * t);
    }
  }
  return sharp(data, { raw: { width, height, channels } });
}

async function main() {
  const full = await whiteToTransparent(SRC);
  const buf = await full.png().toBuffer();

  // Full lockup (icon + wordmark + tagline), trimmed to content.
  await sharp(buf).trim({ threshold: 10 }).png().toFile("public/logo-full.png");

  // Icon mark only: crop the top square portion before the wordmark starts.
  const meta = await sharp(buf).metadata();
  console.log("meta before extract:", meta.width, meta.height);
  const extracted = await sharp(buf)
    .extract({ left: 0, top: 0, width: meta.width, height: Math.round(meta.height * 0.62) })
    .png()
    .toBuffer();
  const iconCrop = await sharp(extracted).trim({ threshold: 10 }).png().toBuffer();
  await sharp(iconCrop).toFile("public/logo-icon.png");

  const iconInfo = await sharp(iconCrop).metadata();
  console.log("full:", meta.width, meta.height);
  console.log("icon:", iconInfo.width, iconInfo.height);

  // Square favicon: the mark centered on a transparent canvas with a little padding.
  const side = Math.max(iconInfo.width, iconInfo.height);
  const pad = Math.round(side * 0.12);
  const canvas = side + pad * 2;
  const composed = await sharp({
    create: { width: canvas, height: canvas, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([
      {
        input: iconCrop,
        left: Math.round((canvas - iconInfo.width) / 2),
        top: Math.round((canvas - iconInfo.height) / 2),
      },
    ])
    .png()
    .toBuffer();
  await sharp(composed).resize(256, 256).png().toFile("src/app/icon.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
