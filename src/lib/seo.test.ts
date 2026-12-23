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
    expect(sayfaUrl({ kok, dil: "en", yol: "iletisim/" })).toBe(`${kok}/en/iletisim/`);
    expect(sayfaUrl({ kok, dil: "de", yol: "iletisim" })).toBe(`${kok}/de/iletisim/`);
  });
});

describe("alternatifler", () => {
  it("her dil ve x-default ana dilin adresini gösterir", () => {
    const liste = alternatifler({
      kok,
      diller: ["tr", "en", "de"],
      anaDil: "en",
      yol: "iletisim/",
    });
    expect(liste.map((a) => a.hreflang)).toEqual(["tr", "en", "de", "x-default"]);
    expect(liste.at(-1)?.href).toBe(`${kok}/en/iletisim/`);
  });

  it("ana dil sayfada yoksa x-default eklenmez", () => {
    const liste = alternatifler({ kok, diller: ["tr", "de"], anaDil: "en", yol: "" });
    expect(liste.map((a) => a.hreflang)).toEqual(["tr", "de"]);
  });
});

describe("ogYerel", () => {
  it("bilinen dilleri yerel koda çevirir, bilinmeyeni korur", () => {
    expect(ogYerel("tr")).toBe("tr_TR");
    expect(ogYerel("de")).toBe("de_DE");
    expect(ogYerel("fr")).toBe("fr");
  });
});

describe("jsonLd", () => {
  const girdi = { kok, dil: "tr", ad: "Site", baslik: "Başlık", aciklama: "Açıklama" };

  it("ana sayfa WebSite olur", () => {
    const v = jsonLd({ ...girdi, yol: "" });
    expect(v["@type"]).toBe("WebSite");
    expect(v.url).toBe(`${kok}/tr/`);
  });

  it("kuruluş verilirse ana sayfa siteyi ve Organization düğümünü birlikte taşır", () => {
    const kurum = kurumDugumu({
      kok,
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
      adres: `${kok}/tr/urun/`,
      yayinciKimligi: `${kok}/#kurum`,
    });
    const v = jsonLd({ ...girdi, yol: "urun/", ekDugumler: [program] });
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
