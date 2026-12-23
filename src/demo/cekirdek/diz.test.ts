import { describe, expect, it } from "vitest";
import { diz } from "./diz";
import type { Durum } from "./tipler";
import { ornekSinif } from "./veri";

/** Yerleşmiş bir haftanın bütün kuralları sağladığını kural kodundan bağımsız sayar. */
function ihlaller(durum: Durum): string[] {
  const { gelmez, baskaKurs, gunlukSinir } = durum.kurallar;
  const sonuc: string[] = [];
  const dolu = new Set<string>();
  const gunluk = new Map<string, number>();
  for (const { id, ad, ogretmen, yer } of durum.dersler) {
    if (!yer || yer.gun >= durum.gunSayisi || yer.saat >= (durum.dizimSaati[yer.gun] ?? 0)) {
      sonuc.push(`${id}: dizim alanında değil`);
      continue;
    }
    const goz = `${yer.gun}:${yer.saat}`;
    if (dolu.has(goz)) sonuc.push(`${id}: çakışma`);
    dolu.add(goz);
    if ([...gelmez, ...baskaKurs].some((g) => g.ogretmen === ogretmen && g.gun === yer.gun)) {
      sonuc.push(`${id}: öğretmen yok`);
    }
    const anahtar = `${ad}/${yer.gun}`;
    gunluk.set(anahtar, (gunluk.get(anahtar) ?? 0) + 1);
    if ((gunluk.get(anahtar) ?? 0) > gunlukSinir) {
      sonuc.push(`${id}: günlük sınır`);
    }
  }
  return sonuc;
}

/** Sabit tohumlu sözde rastgele sayı (testler her koşuda aynı). */
function uretec(tohum: number) {
  let s = tohum;
  return (n: number): number => {
    s = (s * 48_271) % 2_147_483_647;
    return s % n;
  };
}

function rastgeleDurum(tohum: number): Durum {
  const r = uretec(tohum);
  const ogretmenler = [...new Set(ornekSinif.dersler.map((d) => d.ogretmen))];
  const biri = () => ({ ogretmen: ogretmenler[r(ogretmenler.length)] ?? "", gun: r(6) });
  return { ...ornekSinif, kurallar: { gelmez: [biri()], baskaKurs: [biri()], gunlukSinir: 2 } };
}

describe("diz", () => {
  const sonuc = diz(ornekSinif);
  const dersler = sonuc?.durum.dersler ?? [];

  it("örnek grupta 36 dersin 36'sını kurallara uyarak yerleştirir", () => {
    expect(sonuc).not.toBeNull();
    expect(ihlaller(sonuc?.durum ?? ornekSinif)).toEqual([]);
    expect(dersler.filter((d) => d.yer)).toHaveLength(36);
    expect(dersler.map((d) => d.id)).toEqual(ornekSinif.dersler.map((d) => d.id));
  });

  it("boş 6 göz gün sonlarına dağılır", () => {
    const sayi = [0, 1, 2, 3, 4, 5].map((g) => dersler.filter((d) => d.yer?.gun === g).length);
    expect(sayi).toEqual([6, 7, 7, 6, 5, 5]);
  });

  it("dersleri grup grup sırayla yerleştirir ve sonuç belirlenimcidir", () => {
    expect(sonuc?.sira).toEqual(ornekSinif.dersler.map((d) => d.id));
    expect(diz(ornekSinif)).toEqual(sonuc);
    expect(diz(sonuc?.durum ?? ornekSinif)).toEqual(sonuc);
  });

  it("girdiyi bozmaz", () => {
    const kopya = structuredClone(ornekSinif);
    diz(ornekSinif);
    expect(ornekSinif).toEqual(kopya);
  });

  it("farklı kurallarda da: ya kurallara uyan tam hafta ya da null (özellik testi)", () => {
    let yerlesen = 0;
    for (let tohum = 1; tohum <= 40; tohum++) {
      const dizim = diz(rastgeleDurum(tohum));
      if (!dizim) continue;
      yerlesen++;
      expect(ihlaller(dizim.durum)).toEqual([]);
      expect(dizim.sira).toHaveLength(36);
    }
    expect(yerlesen).toBeGreaterThan(30);
  });

  it("çıkmazda geri döner", () => {
    // Üstteki gözü açgözlü seçim kapar; B aynı dersten ikinci saati koyamayınca geri dönülür.
    const durum: Durum = {
      gunSayisi: 2,
      saatSayisi: 1,
      dizimSaati: [1, 1],
      kurallar: { gelmez: [{ ogretmen: "B", gun: 1 }], baskaKurs: [], gunlukSinir: 1 },
      dersler: [
        { id: "a", ad: "A", ogretmen: "A", renk: 1, yer: null },
        { id: "b", ad: "B", ogretmen: "B", renk: 2, yer: null },
      ],
    };
    expect(diz(durum)?.durum.dersler.map((d) => d.yer?.gun)).toEqual([1, 0]);
  });

  it("sığmayan haftada null döndürür", () => {
    expect(diz({ ...ornekSinif, gunSayisi: 1 })).toBeNull();
    expect(diz({ ...ornekSinif, dizimSaati: [] })).toBeNull();
  });

  it("deneme sınırı dolunca aramayı bırakır", () => {
    // 36 ders 35 göze sığmaz; sınır olmasaydı arama bitmezdi.
    expect(diz({ ...ornekSinif, dizimSaati: [6, 7, 7, 6, 5, 4] })).toBeNull();
  });
});
