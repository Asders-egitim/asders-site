// Çerçevenin içindeki sözler uygulamanınkiyle aynı mı: beklenen kalıplar e2e/cizelge/gercek.json'dadır (ADR 0009).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Birakma } from "../../../demo/cekirdek/birak";
import { dersBul, yerlestir } from "../../../demo/cekirdek/kurallar";
import type { Engel, Yer } from "../../../demo/cekirdek/tipler";
import { ornekHafta } from "../../../demo/cekirdek/veri";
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

describe("çerçevenin içindeki sözler", () => {
  it.each([
    ["geriAl", u.geriAl],
    ["diz", u.diz],
    ["bitti", u.bitti],
    ["tamam", u.tamam],
    ["vazgec", u.vazgec],
    ["kapat", u.kapat],
    ["bekliyor", u.bekliyor(90)],
    ["sonuc", u.sonuc(90)],
    ["ipucuFare", u.ipucu.fare],
    ["alindi", u.alindi(ders)],
    ["nereyeFare", u.nereye("fare")],
    ["nereyeDokunma", u.nereye("dokunma")],
    ["nereyeKlavye", u.nereye("klavye")],
    ["yerYok", u.yerYok],
    ["birakilabilir", u.birakilabilir],
    ["satirDisi", u.satirDisi(ders.sinif.ad)],
    ["kapali", ret(kapali)],
    ["mesgul", ret({ tur: "mesgul", ogretmen: ders.ogretmen, yer, sinif: ders.sinif })],
    ["ara", ret({ tur: "ara", gun: 2 })],
    ["gunluk", ret({ tur: "gunluk", ders, gun: 1, sinir: 2, olan: 4 })],
    ["takasOlmaz", ret(kapali, true)],
    ["takasOlmazKisa", u.kisaRet({ tur: "engel", yer, neden: kapali, gecemeyen: obur })],
    ["takasOlacak", u.takasOlacak(ders, obur)],
    ["takasOldu", u.takasOldu(ders, obur).replace(/\.$/, "")],
    ["takasSor", u.takasSor],
    ["tasinmadi", u.tasinmadi("neden")],
    ["vazgecildi", u.vazgecildi],
    ["gunSecici", u.gunSecici],
    ["oncekiGun", u.onceki.gun],
    ["oncekiGunler", u.onceki.yarim],
    ["sonrakiGun", u.sonraki.gun],
    ["sonrakiGunler", u.sonraki.yarim],
    ["sinif", u.sinif],
  ])("%s uygulamadaki gibi", (ad, soz) => {
    expect(soz).toMatch(kalip(ad));
  });

  it("sekmeler ve reddin iki cümlesi", () => {
    expect(u.sekmeler.map((s) => s.ad)).toEqual([1, 2, 3, 4, 5, 6].map((n) => sozler[`sekme${n}`]));
    const bas = (sozler.retElde ?? "").replace("{sebep}", "neden");
    expect(u.retBildirimi("neden", "fare")).toBe(`${bas} ${sozler.retFare}`);
    expect(u.retBildirimi("neden", "dokunma")).toBe(`${bas} ${sozler.retDokunma}`);
  });

  it("satır başı uzun adın ilk ve son sözcüğüdür; saatler zilden gelir", () => {
    expect(ornekHafta.siniflar.map((s) => u.satirBasi(s.ad))).toEqual([
      "Mezun A",
      "Mezun B",
      "Mezun Ağırlık",
    ]);
    expect(u.satirBasi("12 Sayısal")).toBe("12 Sayısal");
    expect([0, 1, 2, 3, 4, 5, 6].map(u.zilSaati).join(" ")).toBe("10 10 11 12 14 15 16");
    expect(demoTr.telefon.saatler(5)).toBe("15:15–16:55");
  });
});

describe("konacak yer görünmeyen gündeyse", () => {
  it("öbür günü, yer değişecek dersi ya da hiç yer olmadığını söyler", () => {
    const soz = demoTr.eklenen.noktaYok;
    expect(soz(true, { baskaGunde: true, takas: false })).toBe(
      "Bu günde noktalı kutu yok. Öbür günlere geçin.",
    );
    expect(soz(false, { baskaGunde: true, takas: true })).toContain("“!” olan dersle");
    expect(soz(false, { baskaGunde: false, takas: true })).toContain("“!” olan dersle");
    expect(soz(false, { baskaGunde: false, takas: false })).toBe(u.yerYok);
  });
});
