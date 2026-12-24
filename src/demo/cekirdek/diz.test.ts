import { describe, expect, it } from "vitest";
import { birakmaSonucu, isaret } from "./birak";
import { diz } from "./diz";
import type { Durum, Yer } from "./tipler";
import { BASLANGICLAR, ornekHafta } from "./veri";

/** Yerleşmiş bir haftanın çiğnediği kurallar; kural kodundan bağımsız sayar. */
function ihlaller(durum: Durum): string[] {
  const sonuc: string[] = [];
  const gorulen = new Set<string>();
  const birKez = (anahtar: string): void => {
    if (gorulen.has(anahtar)) sonuc.push(`iki kez: ${anahtar}`);
    gorulen.add(anahtar);
  };
  for (const { id, sinif, ogretmen, yer } of durum.dersler) {
    if (!yer || yer.gun < 0 || yer.gun > 5 || ![0, 1, 2, 4, 5].includes(yer.saat)) {
      sonuc.push(`${id}: yeri yok ya da hafta dışında`);
      continue;
    }
    for (const saat of [yer.saat, yer.saat + 1]) {
      birKez(`${sinif.ad}, gün ${yer.gun}, saat ${saat}`);
      birKez(`${ogretmen.ad}, gün ${yer.gun}, saat ${saat}`);
    }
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
  [0, 1, 2, 3, 4, 5, 6].map((saat) => ({ gun, saat })),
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
      "Avcı Kaya -",
      "Uçar Ünal -",
      "Koç Acar Ünal",
      "Uçar Koç -",
      "Acar Kaya Uçar",
      "Avcı Kaya Uçar",
    ]);
    expect(satir(hafta, "B")).toEqual([
      "Koç Ünal -",
      "Acar Uçar -",
      "Kaya Avcı Uçar",
      "Koç Ünal -",
      "Uçar Avcı Kaya",
      "Acar Uçar Kaya",
    ]);
    expect(satir(hafta, "E")).toEqual([
      "Şen Eren -",
      "Esen Kaya Taş",
      "Acar Taş Esen",
      "Şen Taş -",
      "Kaya Esen Taş",
      "Eren Acar -",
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

/** Boş saat komşu dersi oynatmaz: iki saat sığmıyorsa reddedilir, göz de konamaz görünür. */
function doluTutarli(hafta: Durum, id: string, yer: Yer): boolean {
  const ders = hafta.dersler.find((d) => d.id === id);
  const saatler = hafta.dersler
    .filter((d) => d.id !== id && d.sinif.id === ders?.sinif.id && d.yer?.gun === yer.gun)
    .flatMap((d) => (d.yer ? [d.yer.saat, d.yer.saat + 1] : []));
  const bas = Math.min(yer.saat, 5);
  const komsuDolu = saatler.includes(bas) || saatler.includes(bas + 1);
  return !saatler.includes(yer.saat) && komsuDolu && isaret(hafta, id, yer) === "engel";
}

/** Bir tek elle hamlenin denetimi ile sonucu tutuyor mu; tutmuyorsa sözü. */
function tutarsizlik(hafta: Durum, id: string, yer: Yer): string | null {
  const sonuc = birakmaSonucu(hafta, id, yer);
  const gorunen = isaret(hafta, id, yer);
  const hukum = (tutarli: boolean): string | null =>
    tutarli ? null : `${id} → ${yer.gun}.${yer.saat} ${sonuc.tur}`;
  if (sonuc.tur === "kendisi") {
    return hukum(gorunen === "kaynak");
  }
  if (sonuc.tur === "engel" && sonuc.neden.tur === "dolu") {
    return hukum(doluTutarli(hafta, id, yer));
  }
  // Denetimden bağımsız: ders oraya, oradaki ders bunun yerine zorla konsa ne olurdu.
  const ders = hafta.dersler.find((d) => d.id === id);
  const saatteki = (saat: number) =>
    hafta.dersler.find(
      (d) =>
        d.id !== id &&
        d.sinif.id === ders?.sinif.id &&
        d.yer?.gun === yer.gun &&
        (saat === d.yer.saat || saat - 1 === d.yer.saat),
    );
  const obur = saatteki(yer.saat);
  // Ders dolu yerdeki dersin başına, günün sonunda ise 6. saate iner.
  const inilen = obur?.yer ?? { ...yer, saat: Math.min(yer.saat, 5) };
  const zorla: Durum = {
    ...hafta,
    dersler: hafta.dersler.map((d) => {
      if (d.id === id) return { ...d, yer: inilen };
      return d.id === obur?.id ? { ...d, yer: ders?.yer ?? null } : d;
    }),
  };
  if (sonuc.tur === "engel") {
    return hukum(gorunen === "engel" && ihlaller(zorla).length > 0);
  }
  const dogru = ihlaller(sonuc.durum).length === 0;
  const ayni = JSON.stringify(sonuc.durum) === JSON.stringify(zorla);
  return hukum(dogru && ayni && gorunen === (obur ? "takas" : "olur"));
}

describe("olası bütün tek hamleler", () => {
  it("denetimin izin verdiği hamle kurallara uyar, reddettiği gerçekten bir kuralı çiğner", () => {
    const hafta = dizili();
    const sorunlar = hafta.dersler.flatMap((d) =>
      HER_YER.flatMap((yer) => tutarsizlik(hafta, d.id, yer) ?? []),
    );
    expect(sorunlar).toEqual([]);
  });

  it("ders haftada ortalama on ayrı yere konabilir, en sıkışığı dört yere", () => {
    const hafta = dizili();
    const yerler = hafta.dersler.map((d) => {
      const inilen = HER_YER.flatMap((yer) => {
        const sonuc = birakmaSonucu(hafta, d.id, yer);
        return "durum" in sonuc ? [`${sonuc.yer.gun}.${sonuc.yer.saat}`] : [];
      });
      return new Set(inilen).size;
    });
    expect(yerler.reduce((a, b) => a + b, 0) / yerler.length).toBeGreaterThanOrEqual(10);
    expect(Math.min(...yerler)).toBeGreaterThanOrEqual(4);
  });

  it("ilk denenen ders boşa çıkmaz: göründüğü yarım haftada, salı dersinin salı günü boş bir yeri var", () => {
    const hafta = dizili();
    const bosYer = (ders: string, gunler: readonly number[]): number =>
      HER_YER.filter((yer) => gunler.includes(yer.gun) && isaret(hafta, ders, yer) === "olur")
        .length;
    const sayfa = (gunler: readonly number[]) =>
      hafta.dersler
        .filter((d) => gunler.includes(d.yer?.gun ?? -1))
        .map((d) => [d.id, bosYer(d.id, gunler)] as const);
    const yarim = sayfa([0, 1, 2]);
    expect(yarim).toHaveLength(22);
    for (const dersler of [yarim, sayfa([3, 4, 5]), sayfa([0])]) {
      expect(dersler.filter(([, n]) => n === 0)).toEqual([]);
    }
  });

  it("her dersin gidebileceği en az bir başka yer var", () => {
    const hafta = dizili();
    const sikisan = hafta.dersler.filter(
      (d) => !HER_YER.some((yer) => ["olur", "takas"].includes(isaret(hafta, d.id, yer))),
    );
    expect(sikisan.map((d) => d.id)).toEqual([]);
  });
});
