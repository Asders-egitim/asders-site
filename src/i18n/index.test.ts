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

  it("tek kesme biçimi; kurucuya sahiplik sözü ve bırakılan ad yok", () => {
    for (const metin of degerler(ceviri("tr"))) {
      expect(metin).not.toMatch(/(?<=[\p{L}\p{N}])'(?=\p{L})|‘/u);
      expect(metin).not.toMatch(/dershane sahibi|dershaneci|derzaman/i);
    }
  });

  it("marka okulları da kapsar; ürün sözü kendi dar kapsamını yazar", () => {
    const { ana, altBilgi, semaAciklama } = ceviri("tr");
    for (const soz of [ana.ilkEkran.baslik, ana.seoBaslik, altBilgi.imza, semaAciklama]) {
      expect(soz).toMatch(/okullar, kurslar ve dershaneler/i);
    }
    expect(site.urunler[0]?.kapsam).toContain(
      "Okullarda, seçmeli ders, grup bölme, derse özel salon ya da nöbet gerekmiyorsa kullanılır",
    );
  });

  it("hiçbir söz bırakılan adı ya da ayrı bir ürün sitesini anmaz", () => {
    for (const metin of [...degerler(ceviri("tr")), ...site.urunler.flatMap(degerler)]) {
      expect(metin).not.toMatch(/sitesinden|kendi sitesi|sitesine gidin|derzaman\.com/i);
    }
  });

  it("ürünün kısa adı tam adının içindedir", () => {
    for (const urun of site.urunler) expect(urun.ad).toContain(urun.kisaAd);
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
