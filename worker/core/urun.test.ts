import { describe, expect, it } from "vitest";
import { urunlerBolumu, urunYolununDili } from "./urun";

describe("ürün yolu", () => {
  it("cizelge ve rehber altındaki her adres ürün adresidir", () => {
    for (const yol of ["/tr/cizelge", "/tr/cizelge/", "/tr/cizelge/lisans/", "/tr/rehber/a-b/"]) {
      expect(urunYolununDili(yol), yol).toBe("tr");
    }
  });

  it("ASDers sayfaları ve benzer adlar ürün adresi değildir", () => {
    for (const yol of [
      "/",
      "/tr/",
      "/tr/iletisim/",
      "/tr/cizelgeler/",
      "/tr/rehberlik/",
      "/cizelge/",
    ]) {
      expect(urunYolununDili(yol), yol).toBeUndefined();
    }
  });

  it("hedef ana sayfadaki Ürünler bölümüdür", () => {
    expect(urunYolununDili("/en/cizelge/features/")).toBe("en");
    expect(urunlerBolumu("tr")).toBe("/tr/#urunler");
  });
});
