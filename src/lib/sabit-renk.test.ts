// Sitenin kendi stillerinde belirteçsiz renk olmaz: koyu görünümde beyaz ada ya da okunmayan yazı kalırdı.
// Renk yalnız iki belirteç dosyasında yazılır: önizlemenin (src/demo/cz-belirtec.css) ve sitenin yüzünün (ADR 0019).
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const KOK = join(import.meta.dirname, "..");
const SERBEST = ["demo/cz-belirtec.css", "styles/yuz-belirtec.css"];
/** `#abc`, `rgb()`, `hsl()` ve adıyla beyaz ya da siyah (`white-space` değil). */
const SABIT = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?)\(|:[^;{}]*\b(?:white|black)\b(?!-)/i;

const stiller = readdirSync(KOK, { recursive: true, encoding: "utf8" })
  .map((yol) => relative(KOK, join(KOK, yol)).replaceAll("\\", "/"))
  .filter((yol) => yol.endsWith(".css") && !SERBEST.includes(yol));

describe("belirteçsiz renk", () => {
  it("stil dosyaları taranır", () => {
    expect(stiller.length).toBeGreaterThan(15);
  });

  it.each(stiller)("%s", (yol) => {
    const css = readFileSync(join(KOK, yol), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    expect(css.match(SABIT)?.[0]).toBeUndefined();
  });
});
