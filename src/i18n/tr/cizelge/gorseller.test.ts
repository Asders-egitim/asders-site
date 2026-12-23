// Görüntü klasörü ile sözleri eşleşir: sözü olmayan dosya da dosyası olmayan söz de yok. Uygulamanın eski
// adının okunduğu görüntüler klasörde durmaz (açık derlemedeki denetim: e2e/cizelge/gorsel.spec.ts).
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { gorseller } from "./gorseller";

const KLASOR = join(import.meta.dirname, "..", "..", "..", "assets", "ekran");
const dosyalar = readdirSync(KLASOR);
const sahneler = Object.keys(gorseller.sahneler);

describe("ekran görüntüleri", () => {
  it("her dosyanın bir sahnesi, her sahnenin bir dosyası var", () => {
    const dosyaninSahnesi = dosyalar.map((d) => d.replace(/-(dar|genis|tam)\.png$/, ""));
    expect([...new Set(dosyaninSahnesi)].sort()).toEqual([...sahneler].sort());
  });

  it("adlar kısadır ve yinelenmez", () => {
    const adlar = Object.values(gorseller.sahneler).map((s) => s.ad);
    expect(new Set(adlar).size).toBe(adlar.length);
    for (const ad of adlar) expect(ad.length).toBeLessThanOrEqual(40);
  });
});
