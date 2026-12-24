import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { kapsanmisVurgu, urunSinifi } from "./urun-renk";

describe("kapsanmisVurgu", () => {
  it("kök seçicileri ürün sınıfıyla kapsar, yorumu atar", () => {
    const css =
      '/* :root yorumu */\n:root {\n  --as-vurgu: #111;\n}\n\n:root[data-tema="koyu"] {\n  --as-vurgu: #eee;\n}\n';
    expect(kapsanmisVurgu(css, "x")).toBe(
      '.urun--x {\n  --as-vurgu: #111;\n}\n\n:root[data-tema="koyu"] .urun--x {\n  --as-vurgu: #eee;\n}',
    );
    expect(urunSinifi("x")).toBe("urun--x");
  });

  it("paketin gerçek ürün dosyasında kapsamsız kök seçici kalmaz; koyu eşi de kapsanır", () => {
    const dosya = join(import.meta.dirname, "../../node_modules/@asders/tarz/css/urun/cizelge.css");
    const css = kapsanmisVurgu(readFileSync(dosya, "utf8"), "cizelge");
    expect(css).not.toMatch(/(^|[},]\s*):root\s*[,{]/);
    expect(css).toContain(':root[data-tema="koyu"] .urun--cizelge {');
    expect(css).toContain("@media screen");
  });
});
