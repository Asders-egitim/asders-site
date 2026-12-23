import { describe, expect, it } from "vitest";
import { birakmaSonucu, isaret } from "./birak";
import { diz } from "./diz";
import type { Durum, Yer } from "./tipler";
import { BASLANGICLAR, ornekHafta, SON_SAAT } from "./veri";

/** Yerleşmiş bir haftanın çiğnediği kurallar; kural kodundan bağımsız sayar. */
function ihlaller(durum: Durum): string[] {
  const sonuc: string[] = [];
  const gorulen = new Set<string>();
  const birKez = (anahtar: string): void => {
    if (gorulen.has(anahtar)) sonuc.push(`iki kez: ${anahtar}`);
    gorulen.add(anahtar);
  };
  for (const { id, sinif, ogretmen, yer } of durum.dersler) {
    if (!yer || yer.gun < 0 || yer.gun > 5 || ![0, 2, 4].includes(yer.saat)) {
      sonuc.push(`${id}: yeri yok ya da hafta dışında`);
      continue;
    }
    birKez(`${sinif.ad}, gün ${yer.gun}, saat ${yer.saat}`);
    birKez(`${ogretmen.ad}, gün ${yer.gun}, saat ${yer.saat}`);
    // İki saatlik iki ders dört saat eder: günlük sınır 2 saattir.
    birKez(`${sinif.ad}, ${ogretmen.brans}, gün ${yer.gun}`);
    if (ogretmen.ad === "Ayşe Uçar" && yer.gun === 0) sonuc.push(`${id}: Uçar salı kapalı`);
    if (ogretmen.ad === "Murat Ünal" && yer.gun >= 4) sonuc.push(`${id}: Ünal hafta sonu kapalı`);
  }
  return sonuc;
}

const dizili = (): Durum => {
  const hafta = diz(ornekHafta);
  if (!hafta) throw new Error("örnek dizilemedi");
  return hafta;
};

/** Sınıf başına "gün: soyadlar"; boş göz "-". */
const satir = (durum: Durum, sinif: string): string[] =>
  Array.from({ length: 6 }, (_, gun) =>
    BASLANGICLAR.map(
      (saat) =>
        durum.dersler.find((d) => d.sinif.id === sinif && d.yer?.gun === gun && d.yer.saat === saat)
          ?.ogretmen.soyad ?? "-",
    ).join(" "),
  );

const HER_YER: Yer[] = Array.from({ length: 6 }, (_, gun) =>
  [...BASLANGICLAR, SON_SAAT].map((saat) => ({ gun, saat })),
).flat();

describe("örnek veri", () => {
  it("üç sınıf, sınıf başına 30 saat; hiçbir dersin haftada dörtten çok bloğu yok", () => {
    expect(ornekHafta.dersler).toHaveLength(45);
    for (const { id } of ornekHafta.siniflar) {
      const benim = ornekHafta.dersler.filter((d) => d.sinif.id === id);
      expect(benim).toHaveLength(15);
      const adetler = new Map<string, number>();
      for (const d of benim) adetler.set(d.ogretmen.kod, (adetler.get(d.ogretmen.kod) ?? 0) + 1);
      expect(Math.max(...adetler.values())).toBe(4);
    }
    expect(new Set(ornekHafta.dersler.map((d) => d.id)).size).toBe(45);
  });
});

describe("diz", () => {
  it("bütün dersler yerleşir ve hiçbir kural çiğnenmez", () => {
    expect(ihlaller(dizili())).toEqual([]);
  });

  it("her çalıştırmada aynı hafta; dizilmiş haftadan başlansa da aynı", () => {
    expect(dizili()).toEqual(dizili());
    expect(diz(dizili())).toEqual(dizili());
    expect(ornekHafta.dersler.every((d) => d.yer === null)).toBe(true);
  });

  it("beklenen yerleşim: gün içinde boş ders arası ve tek dersli gün yok", () => {
    const hafta = dizili();
    expect(satir(hafta, "A")).toEqual([
      "Kaya Ünal Koç",
      "Uçar Kaya Avcı",
      "Uçar Ünal Avcı",
      "Uçar Acar -",
      "Uçar Acar -",
      "Kaya Koç -",
    ]);
    expect(satir(hafta, "B")).toEqual([
      "Ünal Kaya Avcı",
      "Kaya Uçar Koç",
      "Ünal Uçar -",
      "Acar Uçar Avcı",
      "Kaya Koç -",
      "Uçar Acar -",
    ]);
    expect(satir(hafta, "E")).toEqual([
      "Taş Esen Şen",
      "Taş Acar Şen",
      "Taş Kaya -",
      "Taş Kaya -",
      "Esen Eren Acar",
      "Esen Eren -",
    ]);
  });

  it("her sınıfın günü 1. saatten başlar, iki dersin arasında boş yer kalmaz", () => {
    const hafta = dizili();
    for (const { id } of hafta.siniflar) {
      for (const gun of satir(hafta, id)) {
        expect(gun).toMatch(/^[^-]+$|^[^-]+( -)+$/);
      }
    }
  });

  it("50 ms'den kısa sürer", () => {
    dizili();
    const bas = performance.now();
    dizili();
    expect(performance.now() - bas).toBeLessThan(50);
  });

  /**
   * Yerleştirici geri dönmediği için sıraya duyarlıdır: dersler karışık sırayla verilince arada bir çözülemez.
   * Sayfada bu olamaz: sıra `veri.ts`'te sabittir, dizmede rastgelelik yoktur, girdi hep aynı 45 derstir;
   * yukarıdaki testler o tek sıranın sonucunu birebir sabitler.
   */
  it("karışık sırada ya bütün kurallara uyan bir hafta çıkar ya da null; yarım hafta çıkmaz", () => {
    let tohum = 1;
    const rastgele = (sinir: number): number => {
      tohum = (tohum * 16_807) % 2_147_483_647;
      return tohum % sinir;
    };
    let cozulen = 0;
    for (let deneme = 0; deneme < 300; deneme++) {
      const dersler = [...ornekHafta.dersler];
      for (let i = dersler.length - 1; i > 0; i--) {
        const j = rastgele(i + 1);
        [dersler[i], dersler[j]] = [dersler[j] as never, dersler[i] as never];
      }
      const hafta = diz({ ...ornekHafta, dersler });
      if (hafta) {
        cozulen++;
        expect(ihlaller(hafta)).toEqual([]);
      }
    }
    expect(cozulen).toBeGreaterThan(250);
  });

  it("çözüm yoksa null döner", () => {
    const kapali = Array.from({ length: 6 }, (_, gun) => ({ ogretmen: "HK", gun }));
    expect(diz({ ...ornekHafta, kapali })).toBeNull();
  });
});

/** Bir tek elle hamlenin denetimi ile sonucu tutuyor mu; tutmuyorsa sözü. */
function tutarsizlik(hafta: Durum, id: string, yer: Yer): string | null {
  const sonuc = birakmaSonucu(hafta, id, yer);
  const gorunen = isaret(hafta, id, yer);
  const ad = `${id} → ${yer.gun}.${yer.saat} ${sonuc.tur}`;
  if (sonuc.tur === "kendisi") {
    return gorunen === "kaynak" ? null : ad;
  }
  // Denetimden bağımsız: ders oraya, oradaki ders bunun yerine zorla konsa ne olurdu.
  const ders = hafta.dersler.find((d) => d.id === id);
  const obur = hafta.dersler.find(
    (d) => d.sinif.id === ders?.sinif.id && d.yer?.gun === yer.gun && d.yer.saat === yer.saat,
  );
  const zorla: Durum = {
    ...hafta,
    dersler: hafta.dersler.map((d) => {
      if (d.id === id) return { ...d, yer };
      return d.id === obur?.id ? { ...d, yer: ders?.yer ?? null } : d;
    }),
  };
  if (sonuc.tur === "engel") {
    return gorunen === "engel" && ihlaller(zorla).length > 0 ? null : ad;
  }
  const dogru = ihlaller(sonuc.durum).length === 0;
  const ayni = JSON.stringify(sonuc.durum) === JSON.stringify(zorla);
  return dogru && ayni && gorunen === (obur ? "takas" : "olur") ? null : ad;
}

describe("olası bütün tek hamleler", () => {
  it("denetimin izin verdiği hamle kurallara uyar, reddettiği gerçekten bir kuralı çiğner", () => {
    const hafta = dizili();
    const sorunlar = hafta.dersler.flatMap((d) =>
      HER_YER.flatMap((yer) => tutarsizlik(hafta, d.id, yer) ?? []),
    );
    expect(sorunlar).toEqual([]);
  });

  it("her dersin gidebileceği en az bir başka yer var", () => {
    const hafta = dizili();
    const sikisan = hafta.dersler.filter(
      (d) => !HER_YER.some((yer) => ["olur", "takas"].includes(isaret(hafta, d.id, yer))),
    );
    expect(sikisan.map((d) => d.id)).toEqual([]);
  });
});
