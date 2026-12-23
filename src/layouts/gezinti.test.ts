import { describe, expect, it } from "vitest";
import { altBilgiSutunlari, genelSatir, urunSatiri } from "./gezinti";

const adresler = (liste: { href?: string }[]) => liste.map((b) => b.href);

describe("genel satır", () => {
  it("açıkken Ders programı, kapalıyken Ürünler; dar ekrana üç bağlantı sığar", () => {
    expect(genelSatir("tr", true).menu.map((m) => m.ad)).toEqual([
      "Ders programı",
      "Biz kimiz",
      "İletişim",
    ]);
    expect(adresler(genelSatir("tr", true).menu)).toEqual([
      "/tr/cizelge/",
      "/tr/#biz",
      "/tr/iletisim/",
    ]);
    expect(adresler(genelSatir("tr", false).menu)).toEqual([
      "/tr/#urunler",
      "/tr/#biz",
      "/tr/iletisim/",
    ]);
    expect(genelSatir("tr", false).adHref).toBe("/tr/");
  });
});

describe("ürün satırı", () => {
  it("dört bağlantı; düğme ürün ana sayfasında ikincil, öbürlerinde birincil", () => {
    const ana = urunSatiri("tr", "cizelge/");
    expect(ana.ad).toBe("ASDers Çizelge");
    expect(ana.menu.map((m) => m.ad)).toEqual(["Özellikler", "İndir", "Lisans", "Yardım"]);
    expect(ana.eylem).toEqual({
      ad: "Tarayıcıda aç",
      href: "https://cizelge.asders.net/",
      tur: "ikincil",
    });
    expect(urunSatiri("tr", "cizelge/lisans/").eylem.tur).toBe("birincil");
  });
});

describe("alt bilgi", () => {
  it("kapalıyken ürün sözü bağlantısız, rehber sütunu yok", () => {
    const [urun, asders, ...kalan] = altBilgiSutunlari("tr", false);
    expect(urun?.baglantilar).toEqual([{ ad: "ASDers Çizelge: haftalık ders programı" }]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/tr/#biz",
      "/tr/iletisim/",
      "/tr/kunye/",
      "/tr/gizlilik/",
    ]);
    expect(kalan).toEqual([]);
  });

  it("açıkken ürün sayfaları ve rehber", () => {
    const [urun, , rehber] = altBilgiSutunlari("tr", true);
    expect(adresler(urun?.baglantilar ?? [])).toEqual([
      "/tr/cizelge/",
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/indir/",
      "/tr/cizelge/lisans/",
      "/tr/cizelge/yardim/",
      "/tr/cizelge/yenilikler/",
    ]);
    expect(adresler(rehber?.baglantilar ?? [])).toEqual(["/tr/rehber/"]);
  });
});
