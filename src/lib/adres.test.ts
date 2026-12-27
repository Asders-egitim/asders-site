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

  it("ürünün adı her dilde aynı, alt sayfaları çevrili; çapa korunur", () => {
    expect(adres("tr", "cizelge/lisans/#yaz")).toBe("/tr/cizelge/lisans/#yaz");
    expect(adres("en", "cizelge/")).toBe("/en/cizelge/");
    const alt = ["ozellikler", "indir", "lisans", "yardim", "yenilikler"];
    expect(alt.map((a) => adres("en", `cizelge/${a}/`))).toEqual(
      ["features", "download", "licence", "help", "whats-new"].map((a) => `/en/cizelge/${a}/`),
    );
    expect(alt.map((a) => adres("de", `cizelge/${a}/`))).toEqual(
      ["funktionen", "herunterladen", "lizenz", "hilfe", "neuigkeiten"].map(
        (a) => `/de/cizelge/${a}/`,
      ),
    );
  });

  it("o dilde olmayan ve tabloda olmayan sayfaya adres verilmez", () => {
    expect(adres("tr", "rehber/bir-yazi/")).toBe("/tr/rehber/bir-yazi/");
    expect(() => adres("en", "rehber/bir-yazi/")).toThrow("en dilinde yok");
    expect(() => adres("tr", "cizelge/lisnas/")).toThrow("yol tablosunda yok");
    expect(() => adres("en", "tarz/")).toThrow("en dilinde yok");
  });
});

describe("sayfaDilleri", () => {
  it("marka sayfaları üç dilde, tarz ile kvkk yalnız Türkçe; ürünün alt sayfaları verilen dillerde", () => {
    for (const yol of MARKA_SAYFALARI) {
      const yalnizTurkce = ["tarz/", "kvkk/"].includes(yol);
      expect(sayfaDilleri(yol, ["tr"]), yol).toEqual(yalnizTurkce ? ["tr"] : ["tr", "en", "de"]);
    }
    expect(sayfaDilleri("cizelge/yardim/", ["tr"])).toEqual(["tr"]);
    expect(sayfaDilleri("cizelge/lisans/", ["tr", "en", "de"])).toEqual(["tr", "en", "de"]);
    expect(sayfaDilleri("cizelge/", [])).toEqual(["tr", "en", "de"]);
    expect(sayfaDilleri("cizelge/lisans/", [])).toEqual([]);
    expect(sayfaDilleri("rehber/", ["tr", "en", "de"])).toEqual(["tr"]);
    expect(sayfaDilleri("rehber/", [])).toEqual([]);
  });
});
