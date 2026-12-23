import { describe, expect, it } from "vitest";
import { site } from "../lib/site";
import { ceviri, ceviriler } from "./index";

function degerler(nesne: object): string[] {
  return Object.values(nesne).flatMap((v) =>
    typeof v === "object" && v !== null ? degerler(v) : [String(v)],
  );
}

describe("i18n", () => {
  it("site.config.json'daki diller çeviri tablosuyla birebir aynı", () => {
    expect(Object.keys(ceviriler).sort()).toEqual([...site.diller].sort());
    expect(site.diller).toContain(site.anaDil);
  });

  it("hiçbir söz boş değil ve yer tutucu taşımıyor", () => {
    for (const metin of degerler(ceviri("tr"))) {
      expect(metin.trim()).not.toBe("");
      expect(metin).not.toContain("‹");
    }
  });

  it("tek kesme biçimi; okullar için söz verilmez", () => {
    for (const metin of degerler(ceviri("tr"))) {
      expect(metin).not.toMatch(/(?<=[\p{L}\p{N}])'(?=\p{L})|‘/u);
      expect(metin).not.toMatch(/okullar/i);
    }
  });

  it("ara dönem sözleri (metinSitesiz ve eşleri) derzaman.com'a yollamaz", () => {
    const { ana, iletisim, gizlilik, yok } = ceviri("tr");
    const sitesiz = [
      ana.urunler.sitesiYok,
      ana.urunler.sitesiYokGuven,
      ana.urunler.sitesiYokSoru,
      ana.yaz.metinSitesiz,
      iletisim.derzamanSitesiz,
      ...degerler(yok.metinSitesiz),
    ];
    for (const bolum of gizlilik.bolumler)
      if ("metinSitesiz" in bolum) sitesiz.push(bolum.metinSitesiz);
    expect(sitesiz).toHaveLength(8);
    for (const metin of sitesiz) expect(metin).not.toMatch(/derzaman\.com|sitesinden/);
  });

  it("örnek hafta kural satırıyla tutar: Ayşe Hoca'nın dersi salı sütununda yok", () => {
    const { dersler, satirlar, gunler } = ceviri("tr").ana.ornek;
    expect(gunler[0]?.ad).toBe("Salı");
    for (const satir of satirlar) {
      expect(satir).toHaveLength(gunler.length);
      for (const kimlik of satir) expect(Object.keys(dersler)).toContain(kimlik);
      expect(dersler[satir[0] as keyof typeof dersler].hoca).not.toBe("Ayşe Hoca");
    }
  });

  it("her ürünün bütün alanları dolu", () => {
    for (const urun of site.urunler) {
      for (const alan of degerler(urun)) expect(alan.trim()).not.toBe("");
    }
  });
});
