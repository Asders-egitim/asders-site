import { describe, expect, it } from "vitest";
import { yaziParcalari } from "./yazi-bolumleri";

describe("yaziParcalari", () => {
  it("girişi, adımları ve sondaki kutuyu ayırır; kutunun h2'si adım sayılmaz", () => {
    const html =
      '<p>Giriş.</p>\n<h2 id="a">A</h2>\n<p>bir</p>\n<h2 id="b">B</h2>\n<p>iki</p>\n<div class="ic-kutu">\n<h2 id="k">K</h2>\n</div>';
    const p = yaziParcalari(html);
    expect(p.giris).toBe("<p>Giriş.</p>\n");
    expect(p.bolumler).toEqual([
      '<h2 id="a">A</h2>\n<p>bir</p>\n',
      '<h2 id="b">B</h2>\n<p>iki</p>\n',
    ]);
    expect(p.kutu).toBe('<div class="ic-kutu">\n<h2 id="k">K</h2>\n</div>');
  });

  it("baştaki Kısaca başlık olur; tablolar paketin sınıfını alır", () => {
    const p = yaziParcalari("<p><strong>Kısaca</strong></p>\n<table><tbody></tbody></table>");
    expect(p.giris).toBe(
      '<h2 class="kart-basligi">Kısaca</h2>\n<table class="as-tablo"><tbody></tbody></table>',
    );
  });

  it("kutu ve adım yoksa her şey giriştir", () => {
    expect(yaziParcalari("<p>x</p>")).toEqual({ giris: "<p>x</p>", bolumler: [], kutu: "" });
  });
});
