import { describe, expect, it } from "vitest";
import { eposta } from "../lib/site";
import { altBilgiSutunlari, dilBaglari, genelSatir, urunUstu } from "./gezinti";

const adresler = (liste: { href?: string }[]) => liste.map((b) => b.href);

describe("üst bilginin tek satırı", () => {
  it("ürün listesi: Çizelge kendi sayfasına, hazırlananlar ana sayfadaki yerlerine", () => {
    for (const acik of [false, true]) {
      expect(genelSatir("tr", acik).urunler.map((u) => [u.ad, u.not, u.href])).toEqual([
        ["ASDers Çizelge", "Haftalık ders programı", "/tr/cizelge/"],
        ["Akıllı tahta uygulaması", "Hazırlanıyor", "/tr/#urun-tahta"],
        ["Soru üretim atölyesi", "Hazırlanıyor", "/tr/#urun-soru"],
      ]);
    }
  });

  it("kapalıyken Biz kimiz ve İletişim, açıkken Yardım ve İletişim", () => {
    const kapali = genelSatir("tr", false);
    expect(kapali.menu.map((m) => m.ad)).toEqual(["Biz kimiz", "İletişim"]);
    expect(adresler(kapali.menu)).toEqual(["/tr/#biz", "/tr/iletisim/"]);
    expect(kapali.adHref).toBe("/tr/");
    expect(adresler(genelSatir("tr", true).menu)).toEqual(["/tr/cizelge/yardim/", "/tr/iletisim/"]);
  });

  it("bulunulan sayfa işaretli; ürünün alt sayfasında Çizelge bölüm olarak, Yardım kendi bağlantısıyla", () => {
    const etkin = (yol?: string) => {
      const { urunler, menu } = genelSatir("tr", true, yol);
      return [...urunler, ...menu].filter((m) => m.etkin).map((m) => [m.ad, m.etkin]);
    };
    expect(etkin("cizelge/")).toEqual([["ASDers Çizelge", "page"]]);
    expect(etkin("cizelge/lisans/")).toEqual([["ASDers Çizelge", "true"]]);
    expect(etkin("cizelge/yardim/")).toEqual([["Yardım", "page"]]);
    expect(etkin("iletisim/")).toEqual([["İletişim", "page"]]);
    for (const yol of ["", "rehber/", undefined]) expect(etkin(yol)).toEqual([]);
    expect(urunUstu("tr")).toMatchObject({ ad: "Çizelge", href: "/tr/cizelge/" });
  });
});

describe("alt bilgi", () => {
  it("kapalıyken üç ürün, rehber yok; e-posta son sütunda", () => {
    const [urun, asders, yazin, ...kalan] = altBilgiSutunlari("tr", false);
    expect(urun?.baglantilar).toEqual([
      { ad: "ASDers Çizelge", href: "/tr/cizelge/" },
      { ad: "Akıllı tahta uygulaması", href: "/tr/#urun-tahta" },
      { ad: "Soru üretim atölyesi", href: "/tr/#urun-soru" },
    ]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/tr/#biz",
      "/tr/kunye/",
      "/tr/gizlilik/",
      "/tr/kvkk/",
    ]);
    expect(JSON.stringify(altBilgiSutunlari("de", false))).not.toContain("kvkk");
    expect(adresler(yazin?.baglantilar ?? [])).toEqual([`mailto:${eposta}`]);
    expect(kalan).toEqual([]);
  });

  it("açıkken ürün sayfaları; rehber ASDers sütununda Biz kimiz bağlantısının hemen altında", () => {
    const [urun, asders, yazin] = altBilgiSutunlari("tr", true);
    expect(adresler(urun?.baglantilar ?? [])).toEqual([
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/indir/",
      "/tr/cizelge/lisans/",
      "/tr/cizelge/yenilikler/",
      "/tr/cizelge/yardim/",
    ]);
    expect(adresler(asders?.baglantilar ?? [])[1]).toBe("/tr/rehber/");
    expect(yazin?.baslik).toBe("E-posta");
  });
});

describe("dil bağlantıları", () => {
  it("tek dildeki ya da karşılığı olmayan sayfada çizilmez", () => {
    expect(dilBaglari("tr", "tarz/")).toEqual([]);
    expect(dilBaglari("tr", "cizelge/", ["tr"])).toEqual([]);
    expect(dilBaglari("en")).toEqual([]);
  });

  it("aynı sayfanın karşılığına gider, bulunulan dil işaretlidir", () => {
    const baglar = dilBaglari("en", "iletisim/");
    expect(baglar.map((b) => [b.kisa, b.ad, b.href, b.acik])).toEqual([
      ["TR", "Türkçe", "/tr/iletisim/", false],
      ["EN", "English", "/en/contact/", true],
      ["DE", "Deutsch", "/de/kontakt/", false],
    ]);
  });
});

describe("İngilizce ve Almanca gezinti", () => {
  it("ürün açıkken adresler ve adlar o dilde; Türkçe rehbere bağlanmaz", () => {
    expect(genelSatir("de", true).menu.map((m) => [m.ad, m.href])).toEqual([
      ["Hilfe", "/de/cizelge/hilfe/"],
      ["Kontakt", "/de/kontakt/"],
    ]);
    const [urun, asders] = altBilgiSutunlari("en", true);
    expect(urun?.baglantilar.map((b) => [b.ad, b.href])).toEqual([
      ["Features", "/en/cizelge/features/"],
      ["Download", "/en/cizelge/download/"],
      ["Licence", "/en/cizelge/licence/"],
      ["What’s new", "/en/cizelge/whats-new/"],
      ["Help", "/en/cizelge/help/"],
    ]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/en/#biz",
      "/en/legal-notice/",
      "/en/privacy/",
    ]);
  });

  it("kapalıyken adresler ve adlar o dildedir; üründen yalnız tanıtım sayfası", () => {
    expect(genelSatir("en", false).menu.map((m) => [m.ad, m.href])).toEqual([
      ["Who we are", "/en/#biz"],
      ["Contact", "/en/contact/"],
    ]);
    const [urun, asders] = altBilgiSutunlari("de", false);
    expect(adresler(urun?.baglantilar ?? [])).toEqual([
      "/de/cizelge/",
      "/de/#urun-tahta",
      "/de/#urun-soru",
    ]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/de/#biz",
      "/de/impressum/",
      "/de/datenschutz/",
    ]);
  });
});
