import { describe, expect, it } from "vitest";
import { eposta } from "../lib/site";
import { altBilgiSutunlari, dilBaglari, genelSatir, sadeBaglar, urunUstu } from "./gezinti";

const adresler = (liste: { href?: string }[]) => liste.map((b) => b.href);

describe("üst bilginin tek satırı", () => {
  it("kapalıyken Ürünler, Biz kimiz, İletişim; ürüne bağlantı yok", () => {
    const satir = genelSatir("tr", false);
    expect(satir.menu.map((m) => m.ad)).toEqual(["Ürünler", "Biz kimiz", "İletişim"]);
    expect(adresler(satir.menu)).toEqual(["/tr/#urunler", "/tr/#biz", "/tr/iletisim/"]);
    expect(satir.adHref).toBe("/tr/");
  });

  it("açıkken Çizelge, Yardım, İletişim", () => {
    const satir = genelSatir("tr", true);
    expect(satir.menu.map((m) => m.ad)).toEqual(["Çizelge", "Yardım", "İletişim"]);
    expect(adresler(satir.menu)).toEqual(["/tr/cizelge/", "/tr/cizelge/yardim/", "/tr/iletisim/"]);
  });

  it("ürünün alt sayfasında Çizelge bölüm olarak işaretli; Yardım'ın kendi bağlantısı var", () => {
    const etkin = (yol: string) =>
      genelSatir("tr", true, yol).menu.filter((m) => "etkin" in m && m.etkin);
    for (const yol of ["cizelge/", "cizelge/ozellikler/", "cizelge/lisans/"]) {
      expect(etkin(yol).map((m) => m.ad)).toEqual(["Çizelge"]);
    }
    for (const yol of ["", "cizelge/yardim/", "rehber/", "iletisim/"])
      expect(etkin(yol)).toEqual([]);
    expect(urunUstu("tr")).toMatchObject({ ad: "Çizelge", href: "/tr/cizelge/" });
  });
});

describe("alt bilgi", () => {
  it("kapalıyken ürün sözü bağlantısız, rehber yok; e-posta son sütunda", () => {
    const [urun, asders, yazin, ...kalan] = altBilgiSutunlari("tr", false);
    expect(urun?.baglantilar).toEqual([{ ad: "ASDers Çizelge: haftalık ders programı" }]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/tr/#biz",
      "/tr/kunye/",
      "/tr/gizlilik/",
    ]);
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

describe("ana sayfanın sade alt bilgisi", () => {
  it("yalnız yasal sayfalar ve e-posta, sayfanın dilinde", () => {
    expect(adresler(sadeBaglar("tr"))).toEqual(["/tr/kunye/", "/tr/gizlilik/", `mailto:${eposta}`]);
    expect(adresler(sadeBaglar("de")).slice(0, 2)).toEqual(["/de/impressum/", "/de/datenschutz/"]);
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
      ["Çizelge", "/de/cizelge/"],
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

  it("kapalıyken adresler ve adlar o dildedir; ürün sayfasına bağlanmaz", () => {
    expect(genelSatir("en", false).menu.map((m) => [m.ad, m.href])).toEqual([
      ["Products", "/en/#urunler"],
      ["Who we are", "/en/#biz"],
      ["Contact", "/en/contact/"],
    ]);
    const [urun, asders] = altBilgiSutunlari("de", false);
    expect(adresler(urun?.baglantilar ?? [])).toEqual([undefined]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/de/#biz",
      "/de/impressum/",
      "/de/datenschutz/",
    ]);
  });
});
