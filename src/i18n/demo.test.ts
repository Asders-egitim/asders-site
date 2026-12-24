// İngilizce ve Almanca sahnenin çerçevesindeki sözler uygulamanınkiyle aynı mı: kalıplar gercek.en.json ve
// gercek.de.json'dadır (Türkçesi tr/cizelge/demo.test.ts). Ayrıca örnek hafta ve ekran okuyucu sözleri.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Birakma } from "../demo/cekirdek/birak";
import { dersBul, yerlestir } from "../demo/cekirdek/kurallar";
import type { Engel, Yer } from "../demo/cekirdek/tipler";
import { demo } from "./demo";

const TURKCE_BRANSLAR =
  "Matematik Türkçe Fizik Geometri Kimya Biyoloji Edebiyat Tarih Coğrafya".split(" ");
const GUNLER = "Pazartesi Salı Çarşamba Perşembe Cuma".split(" ");

describe.each(["en", "de"] as const)("%s sahnesi", (dil) => {
  const { sozler } = JSON.parse(readFileSync(`e2e/cizelge/gercek.${dil}.json`, "utf8")) as {
    sozler: Record<string, string>;
  };
  const t = demo(dil);
  const u = t.uygulama;
  const kalip = (ad: string): RegExp =>
    new RegExp(
      `^${(sozler[ad] ?? "yok").replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\w+\}/g, ".+")}$`,
    );
  const yer: Yer = { gun: 0, saat: 0 };
  const ders = dersBul(yerlestir(t.hafta, "A-AU-1", { gun: 1, saat: 4 }), "A-AU-1");
  const obur = dersBul(yerlestir(t.hafta, "A-HK-1", yer), "A-HK-1");
  const kapali: Engel = { tur: "kapali", ogretmen: ders.ogretmen, yer };
  const nedenler: Record<string, Engel> = {
    kapali,
    mesgul: { tur: "mesgul", ogretmen: ders.ogretmen, yer, sinif: ders.sinif },
    ara: { tur: "ara", gun: 2 },
    sabitDers: { tur: "sabit", ders, yer },
    gunluk: { tur: "gunluk", ders, gun: 1, sinir: 2, olan: 4 },
  };
  const ret = (neden: Engel, gecemeyen = false) =>
    ({ tur: "engel", yer, neden, ...(gecemeyen ? { gecemeyen: obur } : {}) }) as Extract<
      Birakma,
      { tur: "engel" }
    >;
  const saatler: Yer[] = [0, 1, 2, 3].map((gun) => ({ gun, saat: 4 }));

  it("çerçevenin içindeki sözler uygulamadaki gibi", () => {
    const beklenen: [string, string][] = [
      ["geriAl", u.geriAl],
      ["sinif", u.sinif],
      ["diz", u.diz],
      ["diziliyor", u.diziliyor],
      ["bastanDizildi", u.bastanDizildi],
      ["hazir", u.hazir],
      ["vazgec", u.vazgec],
      ["otekiGunler", u.otekiGunler(saatler)],
      ["yerYok", u.yerYok(ders, null)],
      ["bosDerste", u.yerYok(ders, "derste")],
      ["bosGelmiyor", u.yerYok(ders, "gelmiyor")],
      ["sigmaz", u.yerYok(ders, "sigmaz")],
      ["kapali", u.yerYok(ders, kapali)],
      ["birakilabilir", u.birakilabilir],
      ["satirDisi", u.satirDisi(ders.sinif.ad)],
      ...Object.entries(nedenler).map(([ad, n]): [string, string] => [ad, u.ret(ret(n))]),
      ["takasOlmaz", u.ret(ret(kapali, true))],
      ["takasOlmazKisa", u.kisaRet(ret(kapali, true))],
      ["takasOlacak", u.takasOlacak(ders, obur)],
      ["takasBaslik", u.soru.baslik],
      ["takasEvet", u.soru.evet],
      ["vazgecildi", u.vazgecildi],
      ["gunSecici", u.gunSecici],
      ["oncekiGun", u.onceki.gun],
      ["oncekiGunler", u.onceki.yarim],
      ["sonrakiGun", u.sonraki.gun],
      ["sonrakiGunler", u.sonraki.yarim],
      ["derslik", u.derslik("101")],
      ["bransOgretmeni", t.telefon.brans("X")],
    ];
    for (const [ad, soz] of beklenen) expect(soz, ad).toMatch(kalip(ad));
    expect(u.sekmeler).toEqual([1, 2, 3, 4, 5, 6].map((n) => sozler[`sekme${n}`]));
    expect(u.retBildirimi("X")).toBe((sozler.retElde ?? "").replace("{sebep}", "X"));
    expect(u.alindi(ders).endsWith(` ${sozler.nereyeKlavye}`)).toBe(true);
  });

  it("hafta pazartesiden cumaya, sınıflar 12-A, 12-B, 12-C; gün ve branş adları uygulamadaki gibi", () => {
    expect(t.gunler).toEqual(GUNLER.map((g) => sozler[g]));
    expect(t.gunlerKisa).toHaveLength(t.hafta.gunSayisi);
    expect(t.hafta.siniflar.map((s) => s.ad)).toEqual(["12-A", "12-B", "12-C"]);
    expect(TURKCE_BRANSLAR.map(t.bransAdi)).toEqual(TURKCE_BRANSLAR.map((b) => sozler[b]));
    const branslar = new Set(t.hafta.dersler.map((d) => d.ogretmen.brans));
    for (const b of branslar) expect(t.kisaltma(b), b).toMatch(/^\p{L}{3}$/u);
  });

  it("anahtarlar Türkçesiyle aynı; konamayan saatin nedeni okunur, noktasız biter", () => {
    const anahtarlar = (n: object): string[] =>
      Object.entries(n).flatMap(([ad, d]) =>
        typeof d === "object" && !Array.isArray(d) && ad !== "hafta" ? anahtarlar(d) : [ad],
      );
    expect(anahtarlar(t).sort()).toEqual(anahtarlar(demo("tr")).sort());
    for (const n of Object.values(nedenler)) {
      for (const gecemeyen of [false, true]) {
        const ad = t.okuyucu.gozAdi(yer, undefined, t.okuyucu.konamaz(ret(n, gecemeyen)));
        expect(ad).toMatch(
          /^(Empty, Monday, period 1, does not fit|Leer, Montag, 1\. Stunde, passt nicht): .+[^.]$/,
        );
      }
    }
  });

  it("ders alınınca en çok üç saat okunur, kalanı sayıyla", () => {
    const secenek = { yerler: saatler, yerYok: "X", klavye: false };
    expect(t.okuyucu.alindi(ders, secenek)).toBe(
      dil === "en"
        ? "Ayşe Uçar picked up. Fits: Monday, period 5; Tuesday, period 5; Wednesday, period 5; and 1 more."
        : "Stunde von Ayşe Uçar aufgenommen. Passt: Montag, 5. Stunde; Dienstag, 5. Stunde; Mittwoch, 5. Stunde; und 1 weitere.",
    );
    expect(t.okuyucu.alindi(ders, { ...secenek, yerler: [] })).toMatch(/ X\.$/);
  });

  it("Türkçe söz sızmaz (öğretmen adları dışında)", () => {
    const metin = JSON.stringify([t.site, t.telefon, u, t.solukSiniflar, t.gunler]);
    expect(metin).not.toMatch(dil === "en" ? /[çğıİöşüÇĞÖŞÜ]/ : /[çğıİşÇĞŞ]/);
  });
});
