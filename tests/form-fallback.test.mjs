import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("el formulario exportado conserva un fallback nativo acorde al proveedor", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  const provider = process.env.NEXT_PUBLIC_FORM_PROVIDER || "none";
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

  if (provider === "formspree" && endpoint) {
    assert.match(html, new RegExp(`<form[^>]+action="${endpoint.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`));
    assert.doesNotMatch(html, /name="form-name"/);
  } else {
    assert.match(html, /<form[^>]+action="\/__forms\.html"/);
  }
});
