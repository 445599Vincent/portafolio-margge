import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import sharp from "sharp";
import imageLoader, { imageSizes } from "../image-loader.mjs";
import { generateImageVariants } from "../scripts/generate-images.mjs";

test("el loader elige el ancho configurado más cercano", () => {
  assert.equal(imageLoader({ src: "/assets/demo/foto.png", width: 70 }), "/_img/assets/demo/foto-64.webp");
  assert.equal(imageLoader({ src: "/icon.svg", width: 64 }), "/icon.svg");
  assert.ok(imageSizes.includes(64));
});

test("el generador crea WebP sin ampliar el original", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "margge-images-"));
  t.after(() => rm(root, { recursive: true, force: true }));

  const sourceDir = join(root, "public", "assets");
  const outputDir = join(root, "public", "_img");
  const source = join(sourceDir, "demo", "foto.png");
  await mkdir(join(sourceDir, "demo"), { recursive: true });
  await sharp({ create: { width: 96, height: 60, channels: 4, background: "#9a4a2e" } })
    .png()
    .toFile(source);
  await writeFile(join(sourceDir, "demo", "ignorar.svg"), "<svg xmlns=\"http://www.w3.org/2000/svg\"/>");

  const result = await generateImageVariants({ sourceDir, outputDir, widths: [32, 128] });

  assert.deepEqual(result, { sourceImages: 1, variants: 2 });
  const small = await readFile(join(outputDir, "assets", "demo", "foto-32.webp"));
  const large = await readFile(join(outputDir, "assets", "demo", "foto-128.webp"));
  assert.equal((await sharp(small).metadata()).width, 32);
  assert.equal((await sharp(large).metadata()).width, 96);
});
