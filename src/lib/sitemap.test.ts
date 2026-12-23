import { describe, expect, it } from "vitest";
import { haritaGirdileri, NOINDEX_SAYFALAR, sitemapXml, urlKayitlari } from "./sitemap";

const diller = ["tr", "en", "de"];
const sayfalar = [
  "./[dil]/index.astro",
  "./[dil]/iletisim.astro",
  "./[dil]/kunye.astro",
  "./[dil]/gizlilik.astro",
];
const bos = { sayfalar: [], urun: [], blog: [], diller };

describe("haritaGirdileri", () => {
  it("noindex sayfalar (kunye, gizlilik, tarz) haritaya girmez", () => {
    const yollar = haritaGirdileri({ ...bos, sayfalar }).map((g) => g.yol);
    expect(yollar).toEqual(["", "iletisim/"]);
    expect(NOINDEX_SAYFALAR).toEqual(["kunye", "gizlilik", "tarz"]);
  });

  it("alt klasördeki ürün sayfaları kendi yoluyla girer; ana sayfa ile karışmaz", () => {
    const urun = [
      { yol: "cizelge/", dosya: "src/urun/sayfalar/cizelge/index.astro" },
      { yol: "rehber/", dosya: "r.astro", kaynaklar: ["src/content/blog"] },
    ];
    const girdiler = haritaGirdileri({ ...bos, sayfalar, urun });
    expect(girdiler.map((g) => g.yol)).toEqual(["", "cizelge/", "iletisim/", "rehber/"]);
    expect(girdiler.at(-1)?.gitYollari).toEqual([
      "r.astro",
      "src/i18n/tr/cizelge",
      "src/content/blog",
    ]);
  });

  it("rehber yazıları dil başına gruplanır; yazı yoksa yazı girdisi çıkmaz", () => {
    const blog = [
      "../content/blog/tr/ilk-yazi.md",
      "../content/blog/en/ilk-yazi.md",
      "../content/blog/tr/ikinci.md",
    ];
    const girdiler = haritaGirdileri({ ...bos, blog });
    expect(girdiler.map((g) => g.yol)).toEqual(["rehber/ikinci/", "rehber/ilk-yazi/"]);
    expect(girdiler[0]?.diller).toEqual(["tr"]);
    expect(girdiler[1]?.diller).toEqual(["en", "tr"]);
    expect(haritaGirdileri(bos)).toEqual([]);
  });
});

describe("lastmod kaynakları", () => {
  it("her sayfa kendi sözlerine bakar: birinin değişmesi öbürünün tarihini oynatmaz", () => {
    const [ana, iletisim] = haritaGirdileri({ ...bos, sayfalar });
    expect(ana?.gitYollari).toEqual([
      "src/pages/[dil]/index.astro",
      "src/i18n/tr/ana.ts",
      "src/components/ana",
    ]);
    expect(iletisim?.gitYollari).toEqual([
      "src/pages/[dil]/iletisim.astro",
      "src/i18n/tr/iletisim.ts",
    ]);
  });
});

describe("urlKayitlari ve sitemapXml", () => {
  const girdiler = haritaGirdileri({ ...bos, sayfalar });
  const kok = "https://ornek.example.com";

  it("lastmod git'ten gelir; yol {dil} yer tutucusunu doldurur", () => {
    const sorulan: string[][] = [];
    const kayitlar = urlKayitlari(haritaGirdileri({ ...bos, blog: ["../content/blog/tr/a.md"] }), {
      kok,
      anaDil: "tr",
      lastmod: (yollar) => {
        sorulan.push(yollar);
        return "2026-05-06";
      },
    });
    expect(sorulan).toContainEqual(["src/content/blog/tr/a.md"]);
    expect(kayitlar.every((k) => k.lastmod === "2026-05-06")).toBe(true);
  });

  it("tarihçe yoksa lastmod hiç yazılmaz", () => {
    const xml = sitemapXml(urlKayitlari(girdiler, { kok, anaDil: "tr", lastmod: () => undefined }));
    expect(xml).not.toContain("<lastmod>");
    expect(xml).toContain(`<loc>${kok}/tr/</loc>`);
  });

  it("her URL için hreflang ve x-default alternatifleri yazılır; noindex sayfa yok", () => {
    const xml = sitemapXml(
      urlKayitlari(girdiler, { kok, anaDil: "en", lastmod: () => "2026-01-01" }),
    );
    expect(xml).toContain('hreflang="x-default" href="https://ornek.example.com/en/iletisim/"');
    expect(xml).toContain("<lastmod>2026-01-01</lastmod>");
    expect(xml).not.toContain("kunye");
    expect(xml).not.toContain("gizlilik");
    expect(xml.match(/<url>/g)).toHaveLength(6);
  });

  it("özel karakterler XML'de kaçışlanır", () => {
    const xml = sitemapXml([{ loc: "https://x.example.com/?a=1&b=2", alternatifler: [] }]);
    expect(xml).toContain("a=1&amp;b=2");
  });
});
