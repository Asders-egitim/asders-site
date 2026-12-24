import { describe, expect, it } from "vitest";
import { birakmaSonucu } from "./birak";
import { degisenler, gecmisKur, geriAl, kaydet } from "./gecmis";
import { bosalt, dersBul, engelBul, gozdeki, sabitle, yerlestir } from "./kurallar";
import { ogretmenBul, ogretmenProgrami } from "./program";
import type { Durum, Yer } from "./tipler";
import { bosBaslangiclar, bosNeden } from "./uygun";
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

  it("boş saate iki saat sığmıyorsa komşu dersle yer değiştirir ve onun başladığı saate iner", () => {
    const d = hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 4]);
    const sonuc = birakmaSonucu(d, "A-KA-1", yer(2, 6));
    expect(sonuc).toMatchObject({ tur: "takas", yer: yer(2, 4), obur: { id: "A-ZK-1" } });
    expect(sonuc.tur === "takas" && dersBul(sonuc.durum, "A-ZK-1").yer).toEqual(yer(1, 0));
  });

  it("elle konan ders ve yer değiştiren iki ders sabitlenir; geri kalanı sabitlenmez", () => {
    const d = hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 2], ["A-EA-1", 3, 0]);
    const sabitler = (nereye: Yer) => {
      const sonuc = birakmaSonucu(d, "A-KA-1", nereye);
      return "durum" in sonuc ? sonuc.durum.dersler.filter((x) => x.sabit).map((x) => x.id) : [];
    };
    expect(sabitler(yer(2, 0))).toEqual(["A-KA-1"]);
    expect(sabitler(yer(2, 2)).sort()).toEqual(["A-KA-1", "A-ZK-1"]);
  });

  it("sabitlenmiş dersin yerine, yanından da olsa, ders konmaz", () => {
    const d = sabitle(hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 4]), ["A-ZK-1"], true);
    for (const saat of [4, 6]) {
      expect(birakmaSonucu(d, "A-KA-1", yer(2, saat))).toMatchObject({
        tur: "engel",
        neden: { tur: "sabit", yer: yer(2, 4) },
      });
    }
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

describe("uygun saatler", () => {
  it("kimseyi oynatmayan başlangıçlar, bir saat kaydırma dahil; dersin kendi yeri sayılmaz", () => {
    const d = hafta(["B-AU-1", 1, 4]);
    const yerler = bosBaslangiclar(d, "B-AU-1");
    expect(yerler.filter((y) => y.gun === 1).map((y) => y.saat)).toEqual([0, 1, 2, 5]);
    // Ayşe Uçar salı kapalıdır.
    expect(yerler.some((y) => y.gun === 0)).toBe(false);
  });

  it("boş görünen saatlerin çoğu neden almıyorsa o söylenir", () => {
    const derste = hafta(["A-HK-1", 1, 0], ["B-HK-1", 0, 0], ["E-HK-1", 0, 2], ["B-HK-2", 0, 4]);
    expect(bosNeden(derste, "A-HK-1", [0])).toBe("derste");
    expect(bosNeden(hafta(["A-AU-1", 1, 0]), "A-AU-1", [0])).toBe("gelmiyor");
    const dolu = hafta(["A-KA-1", 0, 0], ["A-ZK-1", 0, 2], ["A-EA-1", 0, 4]);
    expect(bosNeden(dolu, "A-KA-1", [0])).toBe("sigmaz");
    const gunluk = hafta(["A-HK-1", 1, 0], ["A-HK-2", 0, 0]);
    expect(bosNeden(gunluk, "A-HK-1", [0])).toMatchObject({ tur: "gunluk" });
    expect(bosNeden(dolu, "A-KA-1", [])).toBeNull();
  });
});

describe("geçmiş", () => {
  it("dizme de taşıma da birer adımdır; boş yığında null", () => {
    const bos = gecmisKur(ornekHafta);
    const bir = kaydet(bos, hafta(["A-KA-1", 1, 0]));
    const iki = kaydet(bir, hafta(["A-KA-1", 2, 0]));
    expect(geriAl(iki)?.simdi).toEqual(bir.simdi);
    expect(geriAl(bir)?.simdi).toEqual(bos.simdi);
    expect(geriAl(bos)).toBeNull();
  });

  it("yeri değişen dersler yeni yerleriyle verilir; değişen yoksa boş", () => {
    const once = hafta(["A-KA-1", 1, 0], ["A-ZK-1", 2, 0]);
    const sonra = yerlestir(once, "A-KA-1", yer(1, 4));
    expect(degisenler(once, sonra)).toEqual([dersBul(sonra, "A-KA-1")]);
    expect(degisenler(once, once)).toEqual([]);
  });
});

describe("ogretmenProgrami", () => {
  it("bütün günler, dersler saat sırasıyla; gelmediği gün kapalı yazılır", () => {
    const d = hafta(["A-HK-1", 4, 4], ["B-HK-1", 4, 0], ["E-HK-1", 1, 2], ["A-KA-1", 0, 0]);
    const ozet = ogretmenProgrami(d, "HK").map((g) =>
      g.dersler.map((x) => `${x.saat} ${x.sinif.id}`),
    );
    expect(ozet).toEqual([[], ["2 E"], [], [], ["0 B", "4 A"], []]);
    const kapali = (kod: string) =>
      ogretmenProgrami(d, kod).flatMap((g) => (g.kapali ? [g.gun] : []));
    expect(kapali("AU")).toEqual([0]);
    expect(kapali("MÜ")).toEqual([4, 5]);
  });

  it("öğretmen kısa adıyla bulunur; bilinmeyen hatadır", () => {
    expect(ogretmenBul(ornekHafta, "AU").ad).toBe("Ayşe Uçar");
    expect(() => ogretmenBul(ornekHafta, "yok")).toThrow("bilinmeyen öğretmen: yok");
  });
});
