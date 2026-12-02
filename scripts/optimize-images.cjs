/* eslint-disable @typescript-eslint/no-require-imports */

const sharp = require("sharp");
const fs = require("fs");

const images = [
  {
    input: "public/logos/natraj-logo.png",
    output: "public/logos/natraj-logo.webp",
    width: 600,
    quality: 90,
  },
  {
    input: "public/logos/audiotrack-logo.png",
    output: "public/logos/audiotrack-logo.webp",
    width: 600,
    quality: 90,
  },
  {
    input: "public/images/hero.png",
    output: "public/images/hero-optimized.webp",
    width: 1920,
    quality: 75,
  },
];

async function optimizeImages() {
  for (const image of images) {
    await sharp(image.input)
      .resize({
        width: image.width,
        withoutEnlargement: true,
      })
      .webp({
        quality: image.quality,
        alphaQuality: 100,
        effort: 6,
      })
      .toFile(image.output);

    const before = fs.statSync(image.input).size / 1024;
    const after = fs.statSync(image.output).size / 1024;

    const savings = ((before - after) / before) * 100;

    console.log(`\n${image.output}`);
    console.log(`Before: ${before.toFixed(2)} KB`);
    console.log(`After: ${after.toFixed(2)} KB`);
    console.log(`Saved: ${savings.toFixed(2)}%`);
  }

  console.log("\nImage optimization completed.");
}

optimizeImages().catch(console.error);