import { readdir, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const EMPTY_STATIC_EXPORT_SLUG = "__sin-proyectos__";

export async function removeEmptyProjectSentinel(outputDir = resolve("out")) {
  const projectsDir = join(outputDir, "proyectos");
  await Promise.all([
    rm(join(projectsDir, `${EMPTY_STATIC_EXPORT_SLUG}.html`), { force: true }),
    rm(join(projectsDir, `${EMPTY_STATIC_EXPORT_SLUG}.txt`), { force: true }),
    rm(join(projectsDir, EMPTY_STATIC_EXPORT_SLUG), { recursive: true, force: true }),
  ]);

  try {
    if ((await readdir(projectsDir)).length === 0) {
      await rm(projectsDir, { recursive: true, force: true });
    }
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }
}

async function main() {
  await removeEmptyProjectSentinel();
  console.log("[export] Artefactos técnicos de rutas vacías eliminados.");
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (invokedPath === import.meta.url) {
  main().catch((error) => {
    console.error("[export] No se pudo finalizar la exportación estática.", error);
    process.exitCode = 1;
  });
}
