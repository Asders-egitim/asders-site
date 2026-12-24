// Görüntü klasörü ile sözleri eşleşir: sözü olmayan dosya da dosyası olmayan söz de yok; uygulama ekranının koyu
// hâli aynı ölçüde yanında durur, kâğıt ve PDF'in koyusu yoktur. Uygulamanın eski adının okunduğu görüntüler klasörde
// durmaz (açık derlemedeki denetim: e2e/cizelge/gorsel.spec.ts).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { gorseller } from "./gorseller";

const KLASOR = join(import.meta.dirname, "..", "..", "..", "assets", "ekran");
const pngler = (klasor: string) => readdirSync(klasor).filter((d) => d.endsWith(".png"));
const dosyalar = pngler(KLASOR);
const koyular = pngler(join(KLASOR, "koyu"));
const sahneler = Object.keys(gorseller.sahneler);
const sahnesi = (dosya: string) => dosya.replace(/-(adim|dar|genis|tam)\.png$/, "");
/** PNG'nin eni ve boyu (IHDR). */
const olcu = (yol: string) => {
  const b = readFileSync(yol);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

describe("ekran görüntüleri", () => {
  it("her dosyanın bir sahnesi, her sahnenin bir dosyası var", () => {
    expect([...new Set(dosyalar.map(sahnesi))].sort()).toEqual([...sahneler].sort());
  });

  it("uygulama ekranının her dosyasının koyusu var; kâğıdın ve PDF'in yok", () => {
    const ekranSahnesi = (d: string) =>
      Object.entries(gorseller.sahneler).some(
        ([ad, s]) => ad === sahnesi(d) && s.cerceve === "ekran",
      );
    expect([...koyular].sort()).toEqual(dosyalar.filter(ekranSahnesi).sort());
  });

  it("açık ve koyu dosya aynı ölçüdedir", () => {
    for (const d of koyular)
      expect(olcu(join(KLASOR, "koyu", d)), d).toEqual(olcu(join(KLASOR, d)));
  });

  it("adlar kısadır ve yinelenmez", () => {
    const adlar = Object.values(gorseller.sahneler).map((s) => s.ad);
    expect(new Set(adlar).size).toBe(adlar.length);
    for (const ad of adlar) expect(ad.length).toBeLessThanOrEqual(40);
  });
});
