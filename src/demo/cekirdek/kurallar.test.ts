import { describe, expect, it } from "vitest";
import { birakmaSonucu, isaret } from "./birak";
import { diz } from "./diz";
import { gecmisKur, geriAl, kaydet } from "./gecmis";
import { arada, bosalt, gozdeki, kapaliGunler, kuralEngeli, nedenBul, yerlestir } from "./kurallar";
import type { Durum, Yer } from "./tipler";
import { ornekSinif } from "./veri";

const [SALI, CARSAMBA, CUMARTESI, PAZAR] = [0, 1, 4, 5];
const matematik = "1-1";
const turkce = "2-1";
const fizik = "3-1";
const goz = (gun: number, saat: number): Yer => ({ gun, saat });

/** Verilen dersleri verilen gözlere yazar. */
const kur = (...yerler: [string, Yer][]): Durum =>
  yerler.reduce((d, [id, yer]) => yerlestir(d, id, yer), ornekSinif);

const carsambaIkiMat = () => kur(["1-1", goz(CARSAMBA, 0)], ["1-2", goz(CARSAMBA, 1)]);

describe("örnek grup", () => {
  it("36 ders saati vardır: ders başına saat, benzersiz kimlik ve renk", () => {
    const sayi = new Map<string, number>();
    for (const d of ornekSinif.dersler) sayi.set(d.ad, (sayi.get(d.ad) ?? 0) + 1);
    expect([...sayi.values()]).toEqual([8, 6, 5, 4, 4, 4, 2, 2, 1]);
    expect(new Set(ornekSinif.dersler.map((d) => d.id)).size).toBe(36);
    expect(new Set(ornekSinif.dersler.map((d) => d.renk)).size).toBe(9);
    expect(ornekSinif.dersler.every((d) => d.yer === null)).toBe(true);
  });
});

describe("kurallar", () => {
  it("Ayşe Hoca salı gelmiyor, Murat Hoca hafta sonu başka kursta", () => {
    expect(kuralEngeli(ornekSinif, matematik, SALI)).toEqual({
      tur: "gelmiyor",
      ogretmen: "Ayşe Hoca",
      gun: SALI,
    });
    expect(kuralEngeli(ornekSinif, fizik, PAZAR)).toEqual({
      tur: "baskaKurs",
      ogretmen: "Murat Hoca",
      gun: PAZAR,
    });
    expect(kuralEngeli(ornekSinif, fizik, SALI)).toBeNull();
    expect(kapaliGunler(ornekSinif, "Ayşe Hoca")).toEqual([SALI]);
    expect(kapaliGunler(ornekSinif, "Murat Hoca")).toEqual([CUMARTESI, PAZAR]);
    expect(kapaliGunler(ornekSinif, "Hasan Hoca")).toEqual([]);
  });

  it("aynı dersten günde en çok 2 saat; dersin kendisi sayılmaz", () => {
    const d = carsambaIkiMat();
    expect(kuralEngeli(d, "1-3", CARSAMBA)).toEqual({ tur: "gunluk", ad: "Matematik", sinir: 2 });
    expect(kuralEngeli(d, "1-2", CARSAMBA)).toBeNull();
    expect(kuralEngeli(kur(["1-1", goz(CARSAMBA, 0)]), "1-3", CARSAMBA)).toBeNull();
  });

  it("nedenBul: boş göz uygun, dolu göz dolu, kendi gözü uygun", () => {
    const d = kur([turkce, goz(CARSAMBA, 0)]);
    expect(nedenBul(d, matematik, goz(PAZAR, 6))).toEqual({ tur: "uygun" });
    expect(nedenBul(d, matematik, goz(CARSAMBA, 0))).toEqual({ tur: "dolu" });
    expect(nedenBul(d, turkce, goz(CARSAMBA, 0))).toEqual({ tur: "uygun" });
  });

  it("iki engelli gözde söylenen neden: öğretmenin günü, sonra dolu, sonra günlük sınır", () => {
    const dolu = kur([turkce, goz(SALI, 0)], [fizik, goz(PAZAR, 0)]);
    expect(nedenBul(dolu, matematik, goz(SALI, 0)).tur).toBe("gelmiyor");
    expect(nedenBul(dolu, "3-2", goz(PAZAR, 0)).tur).toBe("baskaKurs");
    const sinirli = yerlestir(carsambaIkiMat(), turkce, goz(CARSAMBA, 2));
    expect(nedenBul(sinirli, "1-3", goz(CARSAMBA, 2)).tur).toBe("dolu");
    expect(nedenBul(sinirli, "1-3", goz(CARSAMBA, 3)).tur).toBe("gunluk");
    const salida = kur(["1-1", goz(SALI, 0)], ["1-2", goz(SALI, 1)]);
    expect(kuralEngeli(salida, "1-3", SALI)?.tur).toBe("gelmiyor");
  });

  it("arada: yalnız günün ortasındaki boş göz", () => {
    const d = kur([turkce, goz(CARSAMBA, 0)], [fizik, goz(CARSAMBA, 2)]);
    expect(arada(d, goz(CARSAMBA, 1))).toBe(true);
    expect(arada(d, goz(CARSAMBA, 0))).toBe(false);
    expect(arada(d, goz(CARSAMBA, 3))).toBe(false);
    expect(arada(kur([fizik, goz(CARSAMBA, 2)]), goz(CARSAMBA, 1))).toBe(false);
    expect(arada(d, goz(PAZAR, 1))).toBe(false);
  });

  it("bilinmeyen ders hatadır", () => {
    expect(() => kuralEngeli(ornekSinif, "yok", 0)).toThrow("bilinmeyen ders: yok");
  });

  it("bosalt bütün dersleri bekleyenlere alır, girdiyi bozmaz", () => {
    const dolu = carsambaIkiMat();
    expect(bosalt(dolu)).toEqual(ornekSinif);
    expect(dolu.dersler[0]?.yer).not.toBeNull();
  });
});

describe("birakmaSonucu", () => {
  it("boş göze taşır, girdiyi bozmaz", () => {
    const once = carsambaIkiMat();
    const kopya = structuredClone(once);
    const sonuc = birakmaSonucu(once, "1-1", goz(PAZAR, 6));
    expect(once).toEqual(kopya);
    if (sonuc.tur !== "tasindi") throw new Error(sonuc.tur);
    expect(gozdeki(sonuc.durum, goz(PAZAR, 6))?.id).toBe("1-1");
    expect(gozdeki(sonuc.durum, goz(CARSAMBA, 0))).toBeUndefined();
  });

  it("dolu göze bırakınca iki ders yer değiştirir", () => {
    const once = kur([matematik, goz(CARSAMBA, 0)], [turkce, goz(PAZAR, 2)]);
    const sonuc = birakmaSonucu(once, matematik, goz(PAZAR, 2));
    if (sonuc.tur !== "takas") throw new Error(sonuc.tur);
    expect(sonuc.obur.id).toBe(turkce);
    expect(gozdeki(sonuc.durum, goz(PAZAR, 2))?.id).toBe(matematik);
    expect(gozdeki(sonuc.durum, goz(CARSAMBA, 0))?.id).toBe(turkce);
  });

  it("tutulan ders oraya giremiyorsa ret onun nedenidir", () => {
    const d = kur([matematik, goz(CARSAMBA, 0)], [turkce, goz(SALI, 0)]);
    expect(birakmaSonucu(d, matematik, goz(SALI, 0))).toMatchObject({
      tur: "engel",
      neden: { tur: "gelmiyor" },
    });
    expect(birakmaSonucu(d, matematik, goz(SALI, 3))).toMatchObject({ tur: "engel" });
  });

  it("öbür ders buraya gelemiyorsa ret öbürünün nedenidir", () => {
    const d = kur([matematik, goz(CARSAMBA, 0)], [turkce, goz(SALI, 0)]);
    expect(birakmaSonucu(d, turkce, goz(CARSAMBA, 0))).toMatchObject({
      tur: "engel",
      neden: { tur: "gelmiyor", ogretmen: "Ayşe Hoca" },
      obur: { ders: { id: matematik }, gun: SALI },
    });
  });

  it("tutulan dersin engelinde öbür ders anılmaz", () => {
    const d = kur([matematik, goz(CARSAMBA, 0)], [turkce, goz(SALI, 0)]);
    expect(birakmaSonucu(d, matematik, goz(SALI, 0))).not.toHaveProperty("obur");
  });

  it("aynı gün içinde yer değiştirme günlük sınıra takılmaz", () => {
    const d = yerlestir(carsambaIkiMat(), turkce, goz(CARSAMBA, 4));
    expect(birakmaSonucu(d, "1-1", goz(CARSAMBA, 4)).tur).toBe("takas");
  });

  it("kendi gözü ve aynı ders hiçbir şey değiştirmez", () => {
    const d = carsambaIkiMat();
    expect(birakmaSonucu(d, "1-1", goz(CARSAMBA, 0))).toEqual({ tur: "kendisi" });
    expect(birakmaSonucu(d, "1-1", goz(CARSAMBA, 1))).toEqual({ tur: "ayniDers" });
  });

  it("bekleyen ders dolu göze konunca oradaki bekleyenlere döner", () => {
    const sonuc = birakmaSonucu(kur([turkce, goz(PAZAR, 0)]), matematik, goz(PAZAR, 0));
    if (sonuc.tur !== "takas") throw new Error(sonuc.tur);
    expect(sonuc.durum.dersler.find((d) => d.id === turkce)?.yer).toBeNull();
  });
});

describe("isaret", () => {
  const d = kur(
    [matematik, goz(CARSAMBA, 0)],
    ["1-2", goz(CARSAMBA, 1)],
    [turkce, goz(SALI, 0)],
    [fizik, goz(PAZAR, 0)],
  );

  it("kaynak, olur, engel ve işaretsiz", () => {
    expect(isaret(d, matematik, goz(CARSAMBA, 0))).toBe("kaynak");
    expect(isaret(d, matematik, goz(CARSAMBA, 1))).toBe("yok");
    expect(isaret(d, matematik, goz(PAZAR, 3))).toBe("olur");
    expect(isaret(d, matematik, goz(PAZAR, 0))).toBe("olur");
    expect(isaret(d, matematik, goz(SALI, 0))).toBe("engel");
    expect(isaret(d, matematik, goz(SALI, 3))).toBe("engel");
    // Türkçe çarşambaya gidebilir ama oradaki Matematik salıya gelemez: işaret yok.
    expect(isaret(d, turkce, goz(CARSAMBA, 0))).toBe("yok");
  });
});

describe("geri alma", () => {
  it("adımları tersine döndürür; adım yoksa null", () => {
    const ilk = diz(ornekSinif)?.durum ?? ornekSinif;
    const ikinci = yerlestir(ilk, matematik, goz(PAZAR, 6));
    const ucuncu = yerlestir(ikinci, turkce, goz(SALI, 6));
    const g = kaydet(kaydet(gecmisKur(ilk), ikinci), ucuncu);
    const geri = geriAl(g);
    expect(geri?.simdi).toBe(ikinci);
    expect(geri && geriAl(geri)?.simdi).toBe(ilk);
    expect(geriAl(gecmisKur(ilk))).toBeNull();
  });
});
