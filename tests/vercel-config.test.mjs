import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

/** `_headers` (Cloudflare) → { ruta: { cabecera: valor } }, con la sintaxis de rutas de Vercel. */
function parseHeadersFile(text) {
  const rules = {};
  let current;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    if (/^\S/.test(line)) {
      current = rules[line.trim().replaceAll("*", "(.*)")] = {};
    } else {
      const separator = line.indexOf(":");
      current[line.slice(0, separator).trim().toLowerCase()] = line.slice(separator + 1).trim();
    }
  }
  return rules;
}

test("vercel.json publica el export estático con rutas sin .html", async () => {
  const config = JSON.parse(await read("vercel.json"));

  // Sin preset: Vercel sirve `out/` tal como lo deja el postbuild.
  assert.equal(config.framework, null);
  assert.equal(config.buildCommand, "npm run build");
  assert.equal(config.outputDirectory, "out");
  assert.equal(config.cleanUrls, true);
  assert.equal(config.trailingSlash, false);
});

test("vercel.json y _headers declaran las mismas cabeceras", async () => {
  const config = JSON.parse(await read("vercel.json"));
  const fromVercel = Object.fromEntries(
    config.headers.map(({ source, headers }) => [
      source,
      Object.fromEntries(headers.map(({ key, value }) => [key.toLowerCase(), value])),
    ]),
  );
  const fromHeadersFile = parseHeadersFile(await read("public/_headers"));

  assert.ok(Object.keys(fromHeadersFile).length > 0);
  assert.equal(config.headers.length, Object.keys(fromVercel).length, "hay rutas repetidas");
  assert.deepEqual(fromVercel, fromHeadersFile);
});
