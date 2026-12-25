import { describe, expect, it } from "vitest";
import yapilandirma from "../../site.config.json";
import { site } from "../lib/site";
import { ceviri, ceviriler, urunCevirileri, urunSozleri } from "./index";
import { okulKapsami } from "./tr/cizelge/yapmaz";
import { tarz } from "./tr/sayfalar";

function degerler(nesne: object): string[] {
  return Object.values(nesne).flatMap((v) =>
    typeof v === "object" && v !== null ? degerler(v) : [String(v)],
  );
}

const turkce = [...degerler(ceviri("tr")), ...degerler(urunSozleri("tr")), ...degerler(tarz)];

describe("i18n", () => {
  it("site.config.json'daki diller çeviri tablosuyla birebir aynı", () => {
    expect(Object.keys(ceviriler).sort()).toEqual([...site.diller].sort());
    expect(site.diller).toContain(site.anaDil);
  });

  it("ürün sayfaları tam olarak sözleri yazılmış dillerde yayımlanır", () => {
    expect(Object.keys(urunCevirileri).sort()).toEqual([...yapilandirma.cizelgeDilleri].sort());
  });

  it("hiçbir söz boş değil ve yer tutucu taşımıyor", () => {
    for (const metin of turkce) {
      expect(metin.trim()).not.toBe("");
      expect(metin).not.toContain("‹");
    }
  });

  it("tek kesme biçimi; kurucuya sahiplik sözü ve bırakılan ad yok", () => {
    for (const metin of turkce) {
      expect(metin).not.toMatch(/(?<=[\p{L}\p{N}])'(?=\p{L})|‘/u);
      expect(metin).not.toMatch(/dershane sahibi|dershaneci|derzaman/i);
    }
  });

  it("marka okulları da kapsar; ürün sözü kendi dar kapsamını yazar", () => {
    const { ana, altBilgi, semaAciklama } = ceviri("tr");
    for (const soz of [ana.seoBaslik, ana.acilis.metin, altBilgi.imza, semaAciklama]) {
      expect(soz).toMatch(/okullar(a|ın)?, kurslar(a|ın)? ve dershaneler(e|in)?/i);
    }
    expect(urunSozleri("tr").programTarifi).toContain(okulKapsami);
  });

  it("okulun kapsamı her yerde aynı cümledir; 25 sözcüğü geçen cümle ve yasak söz yok", () => {
    const hepsi = [...turkce, ...site.urunler.flatMap(degerler)];
    const kapsam = hepsi.filter((m) => /okullar(da)? da? ?(kullan|uyar)/i.test(m));
    const urun = urunSozleri("tr");
    // Cümle iki yerdedir: Yardım'ın "Kurumuma uyar mı?" bölümü ve yapısal verideki program tarifi (ADR 0015).
    expect(kapsam).toEqual(
      expect.arrayContaining([urun.programTarifi, urun.yardim.bolumler[0]?.giris]),
    );
    for (const m of kapsam) expect(m).toContain(okulKapsami);
    for (const m of hepsi) {
      for (const cumle of m.split(/(?<=[.?!:])\s+/)) {
        expect(cumle.split(/\s+/).length, cumle).toBeLessThanOrEqual(25);
      }
      expect(m).not.toMatch(/—|ücretsiz|KVKK|WCAG|Fiyat için yazın|uydurmadır/);
    }
  });

  it("hiçbir söz bırakılan adı ya da ayrı bir ürün sitesini anmaz", () => {
    for (const metin of [...turkce, ...site.urunler.flatMap(degerler)]) {
      expect(metin).not.toMatch(/sitesinden|kendi sitesi|sitesine gidin|derzaman\.com/i);
    }
  });

  it("ürünün kısa adı tam adının içindedir", () => {
    for (const urun of site.urunler) expect(urun.ad).toContain(urun.kisaAd);
  });

  it("her ürünün bütün alanları dolu", () => {
    for (const urun of site.urunler) {
      for (const alan of degerler(urun)) expect(alan.trim()).not.toBe("");
    }
  });
});
