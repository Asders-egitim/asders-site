import { describe, expect, it } from "vitest";
import { birakmaSonucu } from "./birak";
import { gecmisKur, geriAl, kaydet } from "./gecmis";
import { bekleyenSaat, bosalt, dersBul, engelBul, gozdeki, yerlestir } from "./kurallar";
import { ogretmenProgrami } from "./program";
import type { Durum, Yer } from "./tipler";
import { ornekHafta } from "./veri";

/** Boş haftaya verilen dersleri koyar. */
const hafta = (...yerler: [string, number, number][]): Durum =>
  yerler.reduce<Durum>((d, [id, gun, saat]) => yerlestir(d, id, { gun, saat }), bosalt(ornekHafta));
const yer = (gun: number, saat: number): Yer => ({ gun, saat });

describe("engelBul", () => {
  it("boş haftada olur; iki saatlik ders uzun teneffüsü bölmez", () => {
    for (const saat of [0, 1, 2, 4, 5]) {
      expect(engelBul(ornekHafta, "A-HK-1", yer(0, saat))).toBeNull();
    }
    expect(engelBul(ornekHafta, "A-HK-1", yer(0, 3))).toEqual({ tur: "ara", gun: 0 });
  });

  it("öğretmenin öbür sınıftaki dersi yalnız bir saat örtüşse de engeldir; çakışan saati söyler", () => {
    const d = hafta(["B-HK-1", 2, 5]);
    expect(engelBul(d, "A-HK-1", yer(2, 4))).toMatchObject({ tur: "mesgul", yer: yer(2, 5) });
  });

  it("öğretmenin kapalı günü yalnız ona kapalıdır", () => {
    const neden = engelBul(ornekHafta, "B-AU-1", yer(0, 2));
    expect(neden).toMatchObject({ tur: "kapali", yer: yer(0, 2), ogretmen: { ad: "Ayşe Uçar" } });
    expect(engelBul(ornekHafta, "B-AU-1", yer(1, 2))).toBeNull();
    expect(engelBul(ornekHafta, "E-OT-1", yer(0, 2))).toBeNull();
    for (const gun of [4, 5]) {
      expect(engelBul(ornekHafta, "A-MÜ-1", yer(gun, 0))?.tur).toBe("kapali");
    }
  });

  it("öğretmen aynı saatte başka sınıftaysa hangi sınıfta olduğunu söyler", () => {
    const d = hafta(["B-HK-1", 2, 4]);
    expect(engelBul(d, "A-HK-1", yer(2, 4))).toMatchObject({
      tur: "mesgul",
      sinif: { ad: "Mezun Sayısal B" },
    });
    expect(engelBul(d, "A-HK-1", yer(2, 2))).toBeNull();
    expect(engelBul(d, "A-KA-1", yer(2, 4))).toBeNull();
  });

  it("aynı dersten günde en çok 2 saat; dersin kendi eski yeri sayılmaz", () => {
    const d = hafta(["A-HK-1", 3, 0]);
    expect(engelBul(d, "A-HK-2", yer(3, 4))).toMatchObject({
      tur: "gunluk",
      gun: 3,
      sinir: 2,
      olan: 4,
    });
    expect(engelBul(d, "A-HK-1", yer(3, 4))).toBeNull();
    expect(engelBul(d, "B-HK-1", yer(3, 4))).toBeNull();
  });

  it("bilinmeyen ders hatadır", () => {
    expect(() => dersBul(ornekHafta, "yok")).toThrow("bilinmeyen ders: yok");
  });
});

describe("birakmaSonucu", () => {
  it("boş göze taşır, girdiyi değiştirmez", () => {
    const d = hafta(["A-KA-1", 1, 0]);
    const sonuc = birakmaSonucu(d, "A-KA-1", yer(2, 2));
    expect(sonuc.tur).toBe("tasindi");
    expect(sonuc.tur === "tasindi" && dersBul(sonuc.durum, "A-KA-1").yer).toEqual(yer(2, 2));
    expect(dersBul(d, "A-KA-1").yer).toEqual(yer(1, 0));
    for (const saat of [0, 1]) {
      expect(birakmaSonucu(d, "A-KA-1", yer(1, saat))).toEqual({
        tur: "kendisi",
        yer: yer(1, 0),
      });
    }
  });

  it("günün son saatine bırakılan ders 6. saatten başlar; kendi eski saatiyle örtüşebilir", () => {
    const d = hafta(["A-KA-1", 1, 4]);
    for (const saat of [5, 6]) {
      expect(birakmaSonucu(d, "A-KA-1", yer(2, saat))).toMatchObject({
        tur: "tasindi",
        yer: yer(2, 5),
      });
    }
    expect(birakmaSonucu(d, "A-KA-1", yer(1, 6))).toMatchObject({ tur: "tasindi", yer: yer(1, 5) });
  });

  it("yanındaki boş saatten dolu saate taşan ders oradaki dersle, onun başladığı saatte yer değiştirir", () => {
    const d = hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 4]);
    const sonuc = birakmaSonucu(d, "A-KA-1", yer(2, 6));
    expect(sonuc).toMatchObject({ tur: "takas", yer: yer(2, 4), obur: { id: "A-ZK-1" } });
    expect("durum" in sonuc && dersBul(sonuc.durum, "A-ZK-1").yer).toEqual(yer(1, 0));
  });

  it("dolu gözde iki ders yer değiştirir; öbür sınıfın aynı saatteki dersi yerinde kalır", () => {
    const d = hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 2], ["B-EA-1", 2, 2]);
    const sonuc = birakmaSonucu(d, "A-KA-1", yer(2, 2));
    expect(sonuc).toMatchObject({ tur: "takas", obur: { id: "A-ZK-1" } });
    if (sonuc.tur !== "takas") return;
    expect(gozdeki(sonuc.durum, "A", yer(2, 2))?.id).toBe("A-KA-1");
    expect(gozdeki(sonuc.durum, "A", yer(1, 0))?.id).toBe("A-ZK-1");
    expect(gozdeki(sonuc.durum, "B", yer(2, 2))?.id).toBe("B-EA-1");
  });

  it("yer değiştirmede takılan tutulan dersse yalnız nedeni, öbürüyse hangisi olduğunu da verir", () => {
    const d = hafta(["A-AU-1", 1, 0], ["A-HK-1", 0, 0]);
    const kendi = birakmaSonucu(d, "A-AU-1", yer(0, 0));
    expect(kendi).toMatchObject({ tur: "engel", neden: { tur: "kapali" } });
    expect(kendi).not.toHaveProperty("gecemeyen");
    expect(birakmaSonucu(d, "A-HK-1", yer(1, 0))).toMatchObject({
      tur: "engel",
      neden: { tur: "kapali", yer: yer(0, 0) },
      gecemeyen: { id: "A-AU-1" },
    });
  });

  it("öbür ders eski yerde başka sınıftaki dersiyle çakışıyorsa yer değişmez", () => {
    const d = hafta(["A-KA-1", 1, 0], ["A-HK-1", 2, 0], ["B-HK-1", 1, 0]);
    expect(birakmaSonucu(d, "A-KA-1", yer(2, 0))).toMatchObject({
      tur: "engel",
      neden: { tur: "mesgul", sinif: { id: "B" } },
      gecemeyen: { id: "A-HK-1" },
    });
  });
});

describe("geçmiş", () => {
  it("dizme de taşıma da birer adımdır; boş yığında null", () => {
    const bos = gecmisKur(ornekHafta);
    const bir = kaydet(bos, hafta(["A-KA-1", 1, 0]));
    const iki = kaydet(bir, hafta(["A-KA-1", 2, 0]));
    expect(geriAl(iki)).toEqual(bir);
    expect(geriAl(bir)).toEqual(bos);
    expect(geriAl(bos)).toBeNull();
  });

  it("bekleyen saat yerleştikçe azalır", () => {
    expect(bekleyenSaat(ornekHafta)).toBe(90);
    expect(bekleyenSaat(hafta(["A-KA-1", 1, 0], ["B-HK-1", 1, 0]))).toBe(86);
  });
});

describe("ogretmenProgrami", () => {
  it("üç sınıftaki dersleri gün gün, saat sırasıyla verir; boş gün yazılmaz", () => {
    const d = hafta(["A-HK-1", 4, 4], ["B-HK-1", 4, 0], ["E-HK-1", 1, 2], ["A-KA-1", 0, 0]);
    const ozet = ogretmenProgrami(d, "HK").map((g) => [
      g.gun,
      g.dersler.map((x) => `${x.saat} ${x.sinif.id}`),
    ]);
    expect(ozet).toEqual([
      [1, ["2 E"]],
      [4, ["0 B", "4 A"]],
    ]);
    expect(ogretmenProgrami(ornekHafta, "HK")).toEqual([]);
  });
});
