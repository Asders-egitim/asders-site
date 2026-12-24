import { describe, expect, it } from "vitest";
import { SOLUK_SINIFLAR, solukDers } from "./devam";
import { BASLANGICLAR, ornekHafta } from "./veri";

const gunler = Array.from({ length: ornekHafta.gunSayisi }, (_, gun) => gun);

describe("soluk satırlar", () => {
  it("bir öğretmen aynı saatte iki sınıfta görünmez", () => {
    for (const gun of gunler) {
      for (const saat of BASLANGICLAR) {
        const adlar = SOLUK_SINIFLAR.flatMap(
          (_, satir) => solukDers(satir, gun, saat)?.soyad ?? [],
        );
        expect(new Set(adlar).size, `${gun}, ${saat}`).toBe(adlar.length);
      }
    }
  });

  it("örnekteki öğretmenlerden biri değildir: taşınan dersle çakışmaz", () => {
    const ornek = new Set(ornekHafta.dersler.map((d) => d.ogretmen.soyad));
    for (const gun of gunler) {
      for (const saat of BASLANGICLAR) expect(ornek).not.toContain(solukDers(0, gun, saat)?.soyad);
    }
  });

  it("ders yalnız 1., 3. ve 5. saatte başlar; hafta tıka basa dolu değildir", () => {
    expect([1, 3, 5, 6].map((saat) => solukDers(0, 0, saat))).toEqual(Array(4).fill(undefined));
    const bos = gunler.flatMap((gun) => BASLANGICLAR.filter((saat) => !solukDers(1, gun, saat)));
    expect(bos.length).toBeGreaterThan(0);
    expect(bos.length).toBeLessThan(gunler.length * 2);
  });
});
