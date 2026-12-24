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

  it("dersin başladığı saat dakikasıyla yazar, hiçbiri yinelenmez", () => {
    expect(BASLANGICLAR.map(u.zilBasi)).toEqual(["10:00", "11:50", "14:20"]);
    expect(demoTr.telefon.saatler(5)).toBe("15:15–16:55");
  });
});

describe("konacak yer görünmeyen gündeyse", () => {
  it("ilk söz ne yapılacağıdır: öbür gün, yer değişecek ders ya da hiç yer olmadığı", () => {
    const soz = demoTr.eklenen.noktaYok;
    const gunler = "› Cum 3, Cmt 3";
    expect(soz({ gunler, takas: false })).toBe("Öbür günlere geçin: › Cum 3, Cmt 3.");
    expect(soz({ gunler, takas: true })).toBe(
      "Öbür günlere geçin: › Cum 3, Cmt 3. Ya da “!” olan dersle yer değiştirin.",
    );
    expect(soz({ gunler: "", takas: true })).toMatch(/^“!” olan dersle yer değiştirin/);
    expect(soz({ gunler: "", takas: false })).toBe(u.yerYok);
  });
});

describe("ekran ile ileti aynı adı söyler", () => {
  it("ders iletide de kartındaki soyadla anılır, kısa kod yazmaz", () => {
    expect(u.alindi(ders)).toBe("Mezun Sayısal A · Uçar (Matematik, Çarşamba 5–6. saat) alındı.");
    expect(u.yerlesti(ders)).toBe(
      "Mezun Sayısal A · Uçar (Matematik) yerleşti: Çarşamba 5–6. saat.",
    );
    expect(u.takasOldu(ders, obur)).toBe(
      "Uçar (Matematik, Çarşamba 5–6. saat) ile Kaya (Türkçe, Salı 1–2. saat) yer değiştirdi.",
    );
    expect(ret({ tur: "dolu", ders: obur })).toBe(
      "2 saatlik ders buraya sığmıyor: yanında Kaya (Türkçe, Salı 1–2. saat) var",
    );
  });

  it("çubuktaki işaret adı açıklamadakiyle birebir", () => {
    const olur = demoTr.site.isaretler.find((i) => i.im === "olur")?.metin ?? "";
    expect(olur).toMatch(/^Noktalı kutu:/);
    for (const kip of ["fare", "dokunma"] as const) {
      expect(u.nereye(kip)).toContain("noktalı kutu");
    }
  });
});
