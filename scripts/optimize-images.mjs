// Makes every size the site serves from the originals in assets/images.
// Run `npm run images` after adding or replacing a picture there.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import widths from "../src/data/image-widths.json" with { type: "json" };

const SOURCE = "assets/images";
const OUTPUT = "public/images";

await mkdir(OUTPUT, { recursive: true });

for (const file of await readdir(SOURCE)) {
  const { name } = path.parse(file);
  const quality = name === "logo" ? 90 : 72;

  await Promise.all(
    widths.map((width) =>
      sharp(path.join(SOURCE, file))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 6 })
        .toFile(path.join(OUTPUT, `${name}-${width}.webp`)),
    ),
  );
  console.log(`${name}: ${widths.join(", ")}`);
}

// Browser tab and phone icons, cut from the round emblem on the left of the logo.
const emblem = await sharp(path.join(SOURCE, "logo.png"))
  .extract({ left: 0, top: 0, width: 1200, height: 1200 })
  .toBuffer();
await sharp(emblem).resize(96).png().toFile("src/app/icon.png");
await sharp(emblem)
  .resize(160)
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile("src/app/apple-icon.png");
