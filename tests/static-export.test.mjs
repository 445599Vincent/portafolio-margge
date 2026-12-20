import assert from "node:assert/strict";
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { removeEmptyProjectSentinel } from "../scripts/finalize-static-export.mjs";

test("el postbuild elimina solo el slug técnico usado cuando no hay casos visibles", async (t) => {
  const outDir = await mkdtemp(join(tmpdir(), "margge-export-"));
  t.after(() => rm(outDir, { recursive: true, force: true }));

  const projectsDir = join(outDir, "proyectos");
  await mkdir(join(projectsDir, "__sin-proyectos__"), { recursive: true });
  await writeFile(join(projectsDir, "__sin-proyectos__.html"), "404");
  await writeFile(join(projectsDir, "__sin-proyectos__.txt"), "404");
  await writeFile(join(projectsDir, "__sin-proyectos__", "payload.txt"), "404");
  await writeFile(join(projectsDir, "caso-real.html"), "caso real");

  await removeEmptyProjectSentinel(outDir);

  await assert.rejects(access(join(projectsDir, "__sin-proyectos__.html")));
  await assert.rejects(access(join(projectsDir, "__sin-proyectos__.txt")));
  await assert.rejects(access(join(projectsDir, "__sin-proyectos__")));
  await access(join(projectsDir, "caso-real.html"));
});

test("el export contiene los artefactos estáticos requeridos", async () => {
  const outDir = new URL("../out/", import.meta.url);
  const required = [
    "index.html",
    "404.html",
    "sitemap.xml",
    "robots.txt",
    "icon.svg",
    "opengraph-image",
    "twitter-image",
    "_headers",
  ];

  await Promise.all(required.map((file) => access(new URL(file, outDir))));
  await assert.rejects(access(new URL("proyectos/__sin-proyectos__.html", outDir)));

  const html = await readFile(new URL("index.html", outDir), "utf8");
  assert.match(html, /imageSrcSet="\/_img\/[^\"]+\.webp/);
  assert.match(html, /src="\/_img\/[^\"]+\.webp"/);
  if (process.env.SITE_NOINDEX === "true") {
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  }
  if (process.env.SHOW_PLACEHOLDERS === "true") {
    await Promise.all(
      ["01", "02", "03", "04", "05"].map((id) =>
        access(new URL(`proyectos/proyecto-${id}.html`, outDir)),
      ),
    );
  }

  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47]);
  assert.deepEqual((await readFile(new URL("opengraph-image", outDir))).subarray(0, 4), pngSignature);
  assert.deepEqual((await readFile(new URL("twitter-image", outDir))).subarray(0, 4), pngSignature);
});
