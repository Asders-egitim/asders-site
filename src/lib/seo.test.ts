import { describe, expect, it } from "vitest";
import {
  alternatifler,
  jsonLd,
  jsonLdMetni,
  kurumDugumu,
  ogYerel,
  sayfaUrl,
  tamBaslik,
  urunDugumu,
} from "./seo";

const kok = "https://ornek.example.com";

describe("sayfaUrl", () => {
  it("ana sayfa ve alt sayfa adresleri eğik çizgiyle biter", () => {
    expect(sayfaUrl({ kok, dil: "tr", yol: "" })).toBe(`${kok}/tr/`);
    expect(sayfaUrl({ kok, dil: "en", yol: "iletisim/" })).toBe(`${kok}/en/contact/`);
    expect(sayfaUrl({ kok, dil: "de", yol: "kunye/" })).toBe(`${kok}/de/impressum/`);
  });
});

describe("alternatifler", () => {
  const diller = ["tr", "en", "de"] as const;

  it("her dil o dildeki adresiyle; x-default İngilizcesi, ana sayfada dili seçen kök", () => {
    const liste = alternatifler({ kok, diller, yol: "iletisim/" });
    expect(liste.map((a) => a.hreflang)).toEqual([...diller, "x-default"]);
    expect(liste.map((a) => a.href.replace(kok, ""))).toEqual([
      "/tr/iletisim/",
      "/en/contact/",
      "/de/kontakt/",
      "/en/contact/",
    ]);
    expect(alternatifler({ kok, diller, yol: "" }).at(-1)?.href).toBe(`${kok}/`);
  });

  it("yalnız Türkçe sayfada x-default Türkçesidir", () => {
    const liste = alternatifler({ kok, diller: ["tr"], yol: "cizelge/" });
    expect(liste.map((a) => a.href)).toEqual([`${kok}/tr/cizelge/`, `${kok}/tr/cizelge/`]);
  });
});

describe("ogYerel", () => {
  it("dilleri yerel koda çevirir", () => {
    expect(ogYerel("tr")).toBe("tr_TR");
    expect(ogYerel("de")).toBe("de_DE");
    expect(ogYerel("en")).toBe("en_GB");
  });
});

describe("jsonLd", () => {
  const girdi = { kok, dil: "tr" as const, ad: "Site", baslik: "Başlık", aciklama: "Açıklama" };

  it("ana sayfa WebSite olur", () => {
    const v = jsonLd({ ...girdi, yol: "" });
    expect(v["@type"]).toBe("WebSite");
    expect(v.url).toBe(`${kok}/tr/`);
  });

  it("kuruluş verilirse ana sayfa siteyi ve Organization düğümünü birlikte taşır", () => {
    const kurum = kurumDugumu({
      kok,
      dil: "tr",
      ad: "Site",
      aciklama: "Açıklama",
      eposta: "adres",
      kurucular: ["Bir Kişi"],
    });
    const v = jsonLd({ ...girdi, yol: "", ekDugumler: [kurum] });
    const [siteDugumu, org] = v["@graph"] as Record<string, unknown>[];
    expect(siteDugumu?.["@type"]).toBe("WebSite");
    expect(org?.["@type"]).toBe("Organization");
    expect(org?.founder).toEqual([{ "@type": "Person", name: "Bir Kişi" }]);
    expect(Object.keys(org ?? {})).not.toContain("telephone");
  });

  it("ürün sayfasında WebPage yanında program; yayıncı yalnız kimliğiyle, fiyat ve puan yok", () => {
    const program = urunDugumu({
      ad: "Ürün",
      eskiAd: "Eski",
      aciklama: "Açıklama",
      adres: `${kok}/tr/cizelge/`,
      yayinciKimligi: `${kok}/#kurum`,
    });
    const v = jsonLd({ ...girdi, yol: "cizelge/", ekDugumler: [program] });
    const dugumler = v["@graph"] as Record<string, unknown>[];
    expect(dugumler.map((d) => d["@type"])).toEqual(["WebPage", "SoftwareApplication"]);
    expect(dugumler[1]?.publisher).toEqual({ "@id": `${kok}/#kurum` });
    expect(dugumler[1]?.alternateName).toBe("Eski");
    expect(JSON.stringify(v)).not.toMatch(/offers|price|aggregateRating|review/i);
  });

  it("alt sayfa WebPage olur ve siteye bağlanır", () => {
    const v = jsonLd({ ...girdi, yol: "iletisim/" });
    expect(v["@type"]).toBe("WebPage");
    expect(v.url).toBe(`${kok}/tr/iletisim/`);
    expect((v.isPartOf as { "@type": string })["@type"]).toBe("WebSite");
  });
});

describe("jsonLdMetni", () => {
  it("geçerli JSON üretir ve script etiketini kapatamaz", () => {
    const metin = jsonLdMetni({ a: "</script><b>&x", b: "\u2028" });
    expect(metin).not.toContain("<");
    expect(metin).not.toContain(">");
    expect(JSON.parse(metin)).toEqual({ a: "</script><b>&x", b: "\u2028" });
  });
});

describe("tamBaslik", () => {
  it("markayı ekler; başlık markayı zaten söylüyorsa yinelemez", () => {
    expect(tamBaslik("İletişim", "ASDers")).toBe("İletişim | ASDers");
    expect(tamBaslik("ASDers tarzı: masa ve kâğıt", "ASDers")).toBe("ASDers tarzı: masa ve kâğıt");
  });
});
