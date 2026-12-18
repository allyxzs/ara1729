import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("trilingual dictionaries share the same keys", () => {
  const m = PAGINA.match(/const I18N = (\{.*\});/);
  assert.ok(m, "I18N dictionary present");
  const i18n = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(i18n.pt).sort(), Object.keys(i18n.en).sort());
  assert.deepEqual(Object.keys(i18n.es).sort(), Object.keys(i18n.en).sort());
  assert.ok(PAGINA.includes("localStorage"));
  assert.ok(PAGINA.includes('data-lang="pt"'));
  assert.ok(PAGINA.includes('|| "en"'));
});

test("three READMEs exist and link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(other), name + " links " + other);
    }
  }
});
