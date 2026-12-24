import { describe, expect, it } from "vitest";
import { adres, MARKA_SAYFALARI, sayfaDilleri } from "./adres";

describe("adres", () => {
  it("sayfanın o dildeki adresini yazar; çapa ve sorgu korunur", () => {
    expect(adres("tr", "iletisim/")).toBe("/tr/iletisim/");
    expect(adres("en", "iletisim/?konu=haber")).toBe("/en/contact/?konu=haber");
    expect(adres("de", "kunye/")).toBe("/de/impressum/");
    expect(adres("de", "")).toBe("/de/");
    expect(adres("en", "#biz")).toBe("/en/#biz");
  });

  it("ürün ve rehber yolları olduğu gibi kalır; o dilde olmayan sayfaya adres verilmez", () => {
    expect(adres("tr", "cizelge/lisans/#yaz")).toBe("/tr/cizelge/lisans/#yaz");
    expect(() => adres("en", "tarz/")).toThrow("en dilinde yok");
  });
});

describe("sayfaDilleri", () => {
  it("marka sayfaları üç dilde, tarz yalnız Türkçe; ürün sayfaları verilen dillerde", () => {
    for (const yol of MARKA_SAYFALARI) {
      expect(sayfaDilleri(yol, ["tr"]), yol).toEqual(yol === "tarz/" ? ["tr"] : ["tr", "en", "de"]);
    }
    expect(sayfaDilleri("cizelge/", ["tr"])).toEqual(["tr"]);
    expect(sayfaDilleri("rehber/", [])).toEqual([]);
  });
});
