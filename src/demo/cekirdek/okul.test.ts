import { describe, expect, it } from "vitest";
import { birakmaSonucu, isaret } from "./birak";
import { okulHaftasi } from "./okul";
import { BASLANGICLAR, ILK_OGRETMEN } from "./veri";

const hafta = okulHaftasi(["12-A", "12-B", "12-C"], (b) => `${b}!`);
const gunler = [0, 1, 2, 3, 4];

describe("pazartesiden cumaya örnek hafta", () => {
  it("beş gün, üç sınıf, sınıf başına 12 ders; hepsi dizili, adlar verilen dilde", () => {
    expect(hafta.gunSayisi).toBe(5);
    expect(hafta.dersler).toHaveLength(36);
    expect(hafta.dersler.every((d) => d.yer !== null && d.ogretmen.brans.endsWith("!"))).toBe(true);
    expect(new Set(hafta.dersler.map((d) => d.sinif.ad))).toEqual(
      new Set(["12-A", "12-B", "12-C"]),
    );
  });

  it("öğretmen aynı saatte iki sınıfta değildir, gelmediği güne ders konmaz", () => {
    const yerler = hafta.dersler.map((d) => `${d.ogretmen.kod} ${d.yer?.gun}.${d.yer?.saat}`);
    expect(new Set(yerler).size).toBe(yerler.length);
    for (const { ogretmen, gun } of hafta.kapali) {
      expect(yerler.filter((y) => y.startsWith(`${ogretmen} ${gun}.`))).toEqual([]);
    }
  });

  it("her sınıfın günü 1. saatten başlar, iki dersin arasında boş yer yoktur", () => {
    for (const { id } of hafta.siniflar) {
      for (const gun of gunler) {
        const saatler = hafta.dersler
          .filter((d) => d.sinif.id === id && d.yer?.gun === gun)
          .map((d) => d.yer?.saat ?? -1)
          .sort();
        expect(saatler.length).toBeGreaterThanOrEqual(2);
        expect(saatler).toEqual(BASLANGICLAR.slice(0, saatler.length));
      }
    }
  });

  it("ilk denenen ders boşa çıkmaz: göründüğü günlerde (telefonda pazartesi) boş bir yeri var", () => {
    for (const sayfa of [[0, 1, 2], [2, 3, 4], [0]]) {
      for (const d of hafta.dersler.filter((x) => sayfa.includes(x.yer?.gun ?? -1))) {
        const uygun = sayfa.some((gun) =>
          [0, 1, 2, 3, 4, 5, 6].some(
            (saat) => isaret(birakmaSonucu(hafta, d.id, { gun, saat })) === "olur",
          ),
        );
        expect(uygun, `${d.id}, ${sayfa}`).toBe(true);
      }
    }
  });

  it("telefonda ilk görünen öğretmen pazartesinin ilk dersini verir", () => {
    const ilk = hafta.dersler.find(
      (d) => d.sinif.id === "A" && d.yer?.gun === 0 && d.yer.saat === 0,
    );
    expect(ilk?.ogretmen.kod).toBe(ILK_OGRETMEN);
  });
});
