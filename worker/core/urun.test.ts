import { describe, expect, it } from "vitest";
import { urunlerBolumu, urunYoluMu } from "./urun";

describe("ürün yolu", () => {
  it("cizelge ve rehber altındaki her adres ürün adresidir", () => {
    for (const yol of ["/tr/cizelge", "/tr/cizelge/", "/tr/cizelge/lisans/", "/tr/rehber/a-b/"]) {
      expect(urunYoluMu(yol), yol).toBe(true);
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
      expect(urunYoluMu(yol), yol).toBe(false);
    }
  });

  it("hedef ana sayfadaki Ürünler bölümüdür", () => {
    expect(urunlerBolumu("tr")).toBe("/tr/#urunler");
  });
});
