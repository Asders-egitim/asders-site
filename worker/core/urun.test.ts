import { describe, expect, it } from "vitest";
import { urunlerBolumu, urunYolununDili } from "./urun";

describe("ürün yolu", () => {
  it("ürünün alt sayfaları ve rehber ürün adresidir", () => {
    for (const yol of [
      "/tr/cizelge/lisans/",
      "/tr/cizelge/lisans",
      "/tr/rehber",
      "/tr/rehber/a-b/",
    ]) {
      expect(urunYolununDili(yol), yol).toBe("tr");
    }
  });

  it("ASDers sayfaları, ürünün hep açık tanıtımı (ADR 0020) ve benzer adlar ürün adresi değildir", () => {
    for (const yol of [
      "/",
      "/tr/",
      "/tr/iletisim/",
      "/tr/cizelge",
      "/tr/cizelge/",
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
