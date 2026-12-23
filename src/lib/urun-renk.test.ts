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
});
