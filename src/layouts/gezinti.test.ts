import { describe, expect, it } from "vitest";
import { eposta } from "../lib/site";
import { altBilgiSutunlari, dilBaglari, genelSatir, urunUstu } from "./gezinti";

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

describe("dil bağlantıları", () => {
  it("tek dil varken ya da sayfanın karşılığı yokken çizilmez", () => {
    expect(dilBaglari(["tr"], "tr", "iletisim/")).toEqual([]);
    expect(dilBaglari(["tr", "tr"], "tr")).toEqual([]);
  });

  it("birden çok dilde aynı sayfanın karşılığına gider, bulunulan dil işaretlidir", () => {
    expect(dilBaglari(["tr", "tr"], "tr", "iletisim/")[0]).toEqual({
      kisa: "TR",
      ad: "Türkçe",
      href: "/tr/iletisim/",
      hreflang: "tr",
      acik: true,
    });
  });
});
