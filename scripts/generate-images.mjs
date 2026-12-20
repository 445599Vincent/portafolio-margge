import { readdir, rm, mkdir } from "node:fs/promises";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { imageVariantUrl, imageWidths } from "../image-loader.mjs";

const RASTER_EXTENSIONS = new Set([".avif", ".jpeg", ".jpg", ".png", ".tif", ".tiff", ".webp"]);

async function findRasterImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return findRasterImages(path);
      return entry.isFile() && RASTER_EXTENSIONS.has(extname(entry.name).toLowerCase()) ? [path] : [];
    }),
  );
  return nested.flat();
}

export async function generateImageVariants({
  sourceDir = resolve("public/assets"),
  outputDir = resolve("public/_img"),
  widths = imageWidths,
} = {}) {
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });

  const images = await findRasterImages(sourceDir);
  let variants = 0;

  for (const sourcePath of images) {
    const relativeSource = relative(sourceDir, sourcePath).split(sep).join("/");
    const publicSource = `/assets/${relativeSource}`;

    for (const width of widths) {
      const variantUrl = imageVariantUrl(publicSource, width);
      const relativeOutput = variantUrl.replace(/^\/_img\//, "");
      const outputPath = join(outputDir, ...relativeOutput.split("/"));
      await mkdir(dirname(outputPath), { recursive: true });
      await sharp(sourcePath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(outputPath);
      variants += 1;
    }
  }

  return { sourceImages: images.length, variants };
}

async function main() {
  const result = await generateImageVariants();
  console.log(`[imágenes] ${result.variants} variantes WebP generadas desde ${result.sourceImages} archivos.`);
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (invokedPath === import.meta.url) {
  main().catch((error) => {
    console.error("[imágenes] No se pudieron generar las variantes WebP.", error);
    process.exitCode = 1;
  });
}
