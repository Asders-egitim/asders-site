import { describe, expect, it } from "vitest";
import { eposta } from "../lib/site";
import { altBilgiSutunlari, genelSatir, urunSatiri } from "./gezinti";

const adresler = (liste: { href?: string }[]) => liste.map((b) => b.href);

describe("genel satır", () => {
  it("üç bağlantı: Ürünler, Biz kimiz, İletişim; ürünün iki hâlinde de aynı", () => {
    const satir = genelSatir("tr");
    expect(satir.menu.map((m) => m.ad)).toEqual(["Ürünler", "Biz kimiz", "İletişim"]);
    expect(adresler(satir.menu)).toEqual(["/tr/#urunler", "/tr/#biz", "/tr/iletisim/"]);
    expect(satir.adHref).toBe("/tr/");
  });
});

describe("ürün satırı", () => {
  it("dört bağlantı; düğme her sayfada çerçeveli (ikincil)", () => {
    const ana = urunSatiri("tr");
    expect(ana.ad).toBe("ASDers Çizelge");
    expect(ana.menu.map((m) => m.ad)).toEqual(["Özellikler", "İndir", "Lisans", "Yardım"]);
    expect(ana.eylem).toEqual({
      ad: "Tarayıcıda aç",
      href: "https://cizelge.asders.net/",
      tur: "ikincil",
    });
  });
});

describe("alt bilgi", () => {
  it("kapalıyken ürün sözü bağlantısız, rehber yok; e-posta son sütunda", () => {
    const [urun, asders, yazin, ...kalan] = altBilgiSutunlari("tr", false);
    expect(urun?.baglantilar).toEqual([{ ad: "ASDers Çizelge: haftalık ders programı" }]);
    expect(adresler(asders?.baglantilar ?? [])).toEqual([
      "/tr/#biz",
      "/tr/iletisim/",
      "/tr/kunye/",
      "/tr/gizlilik/",
    ]);
    expect(adresler(yazin?.baglantilar ?? [])).toEqual([`mailto:${eposta}`]);
    expect(kalan).toEqual([]);
  });

  it("açıkken ürün sayfaları; rehber ASDers sütununda Biz kimiz bağlantısının hemen altında", () => {
    const [urun, asders, yazin] = altBilgiSutunlari("tr", true);
    expect(adresler(urun?.baglantilar ?? [])).toEqual([
      "/tr/cizelge/",
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/indir/",
      "/tr/cizelge/lisans/",
      "/tr/cizelge/yardim/",
      "/tr/cizelge/yenilikler/",
    ]);
    expect(adresler(asders?.baglantilar ?? [])[1]).toBe("/tr/rehber/");
    expect(yazin?.baslik).toBe("E-posta");
  });
});
