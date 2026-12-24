// Çerçevenin içindeki sözler uygulamanınkiyle aynı mı: beklenen kalıplar e2e/cizelge/gercek.json'dadır (ADR 0009).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Birakma } from "../../../demo/cekirdek/birak";
import { dersBul, yerlestir } from "../../../demo/cekirdek/kurallar";
import type { Engel, Yer } from "../../../demo/cekirdek/tipler";
import { BASLANGICLAR, ornekHafta } from "../../../demo/cekirdek/veri";
import { demoTr } from "./demo";

const { sozler } = JSON.parse(readFileSync("e2e/cizelge/gercek.json", "utf8")) as {
  sozler: Record<string, string>;
};
const u = demoTr.uygulama;

/** Uygulamanın kalıbı; {ad} yerine her değer gelebilir. */
const kalip = (ad: string): RegExp =>
  new RegExp(
    `^${(sozler[ad] ?? "yok").replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\w+\}/g, ".+")}$`,
  );

const yer: Yer = { gun: 0, saat: 0 };
const hafta = yerlestir(ornekHafta, "A-AU-1", { gun: 1, saat: 4 });
const ders = dersBul(hafta, "A-AU-1");
const obur = dersBul(yerlestir(ornekHafta, "A-HK-1", yer), "A-HK-1");
const ret = (neden: Engel, gecemeyen = false): string =>
  u.ret({ tur: "engel", yer, neden, ...(gecemeyen ? { gecemeyen: obur } : {}) } as Extract<
    Birakma,
    { tur: "engel" }
  >);
const kapali: Engel = { tur: "kapali", ogretmen: ders.ogretmen, yer };

const sabitli = { ...ders, sabit: true };
const saatler: Yer[] = [
  { gun: 1, saat: 2 },
  { gun: 2, saat: 4 },
];

describe("çerçevenin içindeki sözler", () => {
  it.each([
    ["dosya", u.dosya],
    ["geriAl", u.geriAl],
    ["ileriAl", u.ileriAl],
    ["ayarlar", u.ayarlar],
    ["ogretmen", u.ogretmen],
    ["sinif", u.sinif],
    ["diz", u.diz],
    ["bastanDiz", u.bastanDiz],
    ["kurallar", u.kurallar],
    ["dahaFazla", u.dahaFazla],
    ["dizilmedi", u.dizilmedi(90)],
    ["hazir", u.hazir],
    ["yerineSabitle", u.yerineSabitle],
    ["sabitlemeyiKaldir", u.sabitlemeyiKaldir],
    ["haftadanCikar", u.haftadanCikar],
    ["dersiDuzenle", u.dersiDuzenle],
    ["vazgec", u.vazgec],
    ["kapat", u.kapat],
    ["yesilBasin", u.yesil("fare", saatler)],
    ["yesilDokunun", u.yesil("dokunma", saatler)],
    ["otekiGunler", u.otekiGunler(saatler)],
    ["yerYok", u.yerYok(ders, null)],
    ["bosDerste", u.yerYok(ders, "derste")],
    ["bosGelmiyor", u.yerYok(ders, "gelmiyor")],
    ["sigmaz", u.yerYok(ders, "sigmaz")],
    ["kapali", u.yerYok(ders, kapali)],
    ["sabitlenmis", u.sabitlenmis(sabitli)],
    ["birakilabilir", u.birakilabilir],
    ["satirDisi", u.satirDisi(ders.sinif.ad)],
    ["kapali", ret(kapali)],
    ["mesgul", ret({ tur: "mesgul", ogretmen: ders.ogretmen, yer, sinif: ders.sinif })],
    ["ara", ret({ tur: "ara", gun: 2 })],
    ["sabitDers", ret({ tur: "sabit", ders, yer })],
    ["gunluk", ret({ tur: "gunluk", ders, gun: 1, sinir: 2, olan: 4 })],
    ["takasOlmaz", ret(kapali, true)],
    ["takasOlmazKisa", u.kisaRet({ tur: "engel", yer, neden: kapali, gecemeyen: obur })],
    ["takasOlacak", u.takasOlacak(ders, obur)],
    ["takasBaslik", u.soru.baslik],
    ["takasEvet", u.soru.evet],
    ["takasSabit", u.takasOldu(ders, obur)],
    ["dizildi", u.dizildi(ders)],
    ["dersSabitlendi", u.dersSabitlendi],
    ["sabitlemeKalkti", u.sabitlemeKalkti],
    ["vazgecildi", u.vazgecildi],
    ["gunSecici", u.gunSecici],
    ["oncekiGun", u.onceki.gun],
    ["oncekiGunler", u.onceki.yarim],
    ["sonrakiGun", u.sonraki.gun],
    ["sonrakiGunler", u.sonraki.yarim],
    ["derslik", u.derslik("101")],
    ["dersYok", demoTr.telefon.dersYok([0])],
    ["dizilmeyenler", u.dizilmeyenler(90)],
  ])("%s uygulamadaki gibi", (ad, soz) => {
    expect(soz).toMatch(kalip(ad));
  });

  it("sekmeler, reddin okunan cümlesi ve klavyenin yönergesi", () => {
    expect(u.sekmeler).toEqual([1, 2, 3, 4, 5, 6].map((n) => sozler[`sekme${n}`]));
    expect(u.retBildirimi("neden")).toBe((sozler.retElde ?? "").replace("{sebep}", "neden"));
    expect(u.alindi(ders)).toBe(
      `Mezun Sayısal A · AU Matematik (Çarşamba 5–6. saat) alındı. ${sozler.nereyeKlavye}`,
    );
  });

  it("geri ve ileri alınan adımın adı uygulamadaki gibi", () => {
    const geri = [
      [{ tur: "dizildi", saat: 90 }, "geriDizme", "90 saat dizildi"],
      [{ tur: "tasindi", dersler: [ders] }, "geriTasima", "Mezun Sayısal A · AU Matematik taşındı"],
      [{ tur: "tasindi", dersler: [ders, obur] }, "geriTakas", "dersler yer değiştirdi"],
      [{ tur: "sabitlendi", dersler: [ders] }, "geriSabit", "2 saat sabitlendi"],
      [{ tur: "cozuldu", dersler: [ders] }, "geriCozme", "2 saatin sabitlemesi kaldırıldı"],
    ] as const;
    for (const [adim, ad, ileri] of geri) {
      expect(u.geriAlindi(adim)).toMatch(kalip(ad));
      expect(u.ileriAlindi(adim)).toBe(`İleri alındı: ${ileri}`);
    }
  });

  it("en çok üç saat adıyla yazar", () => {
    const cok = [0, 1, 2, 3].map((gun) => ({ gun, saat: 4 }));
    expect(u.yesil("fare", saatler)).toBe("Yeşil saate basın: Çar 3, Per 5");
    expect(u.otekiGunler(cok)).toBe("Uygun: Sal 5, Çar 5, Per 5…");
  });

  it("neden öğretmenin adıyla başlar; sarı işaretlerin anlamı aynı satırdadır", () => {
    expect(u.yerYok(ders, "gelmiyor")).toBe("Ayşe Uçar boş görünen saatlerde gelmiyor");
    expect(u.isaretEki(["HK", "⇄", "AU"])).toBe(
      ` · ${(sozler.isaretEki ?? "").replace("{isaret}", "HK, ⇄")}`,
    );
    expect(u.isaretEki([])).toBe("");
  });

  it("satır başında uzun ad ayırt eden harfi kalarak kısalır", () => {
    expect(ornekHafta.siniflar.map((s) => u.kisaSinif(s.ad))).toEqual([
      "Mezun Say\u00a0A",
      "Mezun Say\u00a0B",
      "Mezun Eşit Ağırlık",
    ]);
  });

  it("dersin başladığı saat dakikasıyla yazar", () => {
    expect(BASLANGICLAR.map(u.zilBasi)).toEqual(["10:00", "11:50", "14:20"]);
    expect(demoTr.telefon.saatler(5)).toBe("15:15–16:55");
  });
});

describe("öğretmenin PDF’i", () => {
  it("dersi olmayan günler yazar; her gün geliyorsa yazmaz", () => {
    expect(demoTr.telefon.dersYok([0, 1, 2, 4, 5])).toBe("Ders yok: Cuma");
    expect(demoTr.telefon.dersYok([1, 2, 4, 5])).toBe("Ders yok: Salı, Cuma");
    expect(demoTr.telefon.dersYok([0, 1, 2, 3, 4, 5])).toBe("");
  });
});

describe("çerçevenin altındaki sözler", () => {
  it("işaret açıklaması şeritte yazmayanları söyler", () => {
    const metin = (im: string) => demoTr.site.isaretler.find((i) => i.im === im)?.metin;
    expect(metin("takas")).toContain("⇄");
    expect(metin("engel")).toMatch(/^Kırmızı/);
  });

  it("uygulamadan kalkan sözler önizlemede hiç geçmez", () => {
    const sozluk = JSON.stringify([demoTr.site, demoTr.eklenen, demoTr.telefon, u]);
    expect(sozluk).not.toMatch(/havuz|yerleş|bekliyor|Yeniden yap/i);
  });
});
