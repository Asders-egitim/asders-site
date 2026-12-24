import { describe, expect, it } from "vitest";
import { yaziParcalari } from "./yazi-bolumleri";

describe("yaziParcalari", () => {
  it("baştaki Kısaca listesi ayrılır ve başlık olur; yazı kaynaktaki sırasıyla kalır", () => {
    const p = yaziParcalari(
      '<p><strong>Kısaca</strong></p>\n<ul>\n<li>bir</li>\n</ul>\n<p>Giriş.</p>\n<h2 id="a">A</h2>\n<ul><li>iki</li></ul>',
    );
    expect(p.kisaca).toBe('<h2 class="kart-basligi">Kısaca</h2><ul>\n<li>bir</li>\n</ul>');
    expect(p.metin).toBe(
      '<p>Giriş.</p>\n<section class="ic-yazi__bolum"><h2 id="a">A</h2><div>\n<ul><li>iki</li></ul></div></section>',
    );
  });

  it("tablolar paketin sınıfını alır; sondaki ürün bölümü kart değildir", () => {
    const p = yaziParcalari(
      '<table><tbody></tbody></table>\n<div class="ic-kutu as-kagit">\n<h2>K</h2>\n</div>',
    );
    expect(p.metin).toBe(
      '<table class="as-tablo"><tbody></tbody></table>\n<div class="ic-kutu">\n<h2>K</h2>\n</div>',
    );
  });

  it("her adım sarılır; ürün bölümü adım sayılmaz", () => {
    const p = yaziParcalari(
      '<h2>A</h2><p>a</p><h2>B</h2><p>b</p><div class="ic-kutu"><h2>K</h2></div>',
    );
    expect(p.metin.match(/ic-yazi__bolum/g)).toHaveLength(2);
    expect(p.metin.endsWith('<div class="ic-kutu"><h2>K</h2></div>')).toBe(true);
  });

  it("Kısaca yoksa her şey yazıdır", () => {
    expect(yaziParcalari("<p>x</p>")).toEqual({ kisaca: "", metin: "<p>x</p>" });
  });
});

describe("yazı tablosu", () => {
  const tablo = (basliklar: string[], satirlar: string) =>
    `<table><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join("")}</tr></thead><tbody>${satirlar}</tbody></table>`;

  it("geniş tabloda her hücre sütun adını taşır, boş satır işaretlenir", () => {
    const { metin } = yaziParcalari(
      tablo(
        ["Öğretmen", "Gelemem", "İstemem", "Onay"],
        "<tr><td>Ayşe</td><td>Salı</td><td></td><td>Tamam</td></tr><tr><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td></tr>",
      ),
    );
    expect(metin).toContain('<table class="as-tablo kutulanir">');
    expect(metin).toContain(
      '<td data-etiket="Öğretmen">Ayşe</td><td data-etiket="Gelemem">Salı</td>',
    );
    expect(metin).toContain('<tr class="bos"><td data-etiket="Öğretmen">');
  });

  it("üç sütuna kadar tablo olduğu gibi kalır", () => {
    const { metin } = yaziParcalari(tablo(["a", "b", "c"], "<tr><td>1</td></tr>"));
    expect(metin).toContain('<table class="as-tablo"><thead>');
    expect(metin).not.toContain("data-etiket");
  });
});
