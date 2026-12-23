import { describe, expect, it } from "vitest";
import { birakmaSonucu } from "./birak";
import { diz } from "./diz";
import { ogretmenProgrami } from "./program";
import type { Durum } from "./tipler";
import { ornekSinif, telefonOgretmeni } from "./veri";

const dizilmis = (): Durum => {
  const hafta = diz(ornekSinif);
  if (!hafta) throw new Error("dizilemedi");
  return hafta.durum;
};

const saatSayisi = (durum: Durum, ogretmen: string): number =>
  ogretmenProgrami(durum, ogretmen)
    .flatMap((g) => g.bloklar)
    .reduce((toplam, { bas, son }) => toplam + son - bas + 1, 0);

describe("öğretmenin programı", () => {
  it("dizilmemiş haftada boştur", () => {
    expect(ogretmenProgrami(ornekSinif, telefonOgretmeni)).toEqual([]);
  });

  it("dizilmiş haftada öğretmenin bütün saatleri vardır ve gelmediği gün yoktur", () => {
    const durum = dizilmis();
    expect(saatSayisi(durum, telefonOgretmeni)).toBe(8);
    expect(ogretmenProgrami(durum, telefonOgretmeni).map((g) => g.gun)).not.toContain(0);
  });

  it("art arda saatler tek blok, ayrık saatler ayrı blok olur", () => {
    const ders = (id: string, gun: number, saat: number) => ({
      id,
      ad: "Matematik",
      ogretmen: "Ayşe Hoca",
      renk: 8,
      yer: { gun, saat },
    });
    const durum = { ...ornekSinif, dersler: [ders("a", 2, 5), ders("b", 2, 0), ders("c", 2, 1)] };
    expect(ogretmenProgrami(durum, "Ayşe Hoca")).toEqual([
      {
        gun: 2,
        bloklar: [
          { bas: 0, son: 1 },
          { bas: 5, son: 5 },
        ],
      },
    ]);
  });

  it("taşınan ders programa yansır", () => {
    const durum = dizilmis();
    const ders = durum.dersler.find((d) => d.ogretmen === telefonOgretmeni);
    if (!ders) throw new Error("ders yok");
    // Son saat her gün boştur (dizimSaati en çok 7, örnekte 7. saat yalnız iki gün dolar).
    const bos = { gun: 5, saat: 6 };
    const sonuc = birakmaSonucu(durum, ders.id, bos);
    if (sonuc.tur !== "tasindi") throw new Error(sonuc.tur);
    expect(ogretmenProgrami(sonuc.durum, telefonOgretmeni)).not.toEqual(
      ogretmenProgrami(durum, telefonOgretmeni),
    );
    expect(saatSayisi(sonuc.durum, telefonOgretmeni)).toBe(8);
  });
});
