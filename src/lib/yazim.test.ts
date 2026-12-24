import { describe, expect, it } from "vitest";
import { htmlYazimi } from "./yazim";

const NBSP = "\u00a0";
const WJ = "\u2060";

describe("htmlYazimi", () => {
  it("sayı biriminden, e-posta tiresinden bölünmez", () => {
    expect(htmlYazimi("<p>7 günden sonra e-postayla; 12. sınıf</p>")).toBe(
      `<p>7${NBSP}günden sonra e-${WJ}postayla; 12.${NBSP}sınıf</p>`,
    );
  });

  it("Almanca “E-Mail” de bölünmez; bağlantı adında aynen kalır", () => {
    expect(htmlYazimi("<p>per E-Mail</p><a>E-Mail</a>")).toBe(
      `<p>per E-${WJ}Mail</p><a>E-Mail</a>`,
    );
  });

  it("ürün adı yazıda, bağlantıda ve düğmede bölünmez; nitelikte aynen kalır", () => {
    expect(
      htmlYazimi('<h1>ASDers Çizelge</h1><a title="ASDers Çizelge">ASDers Çizelge’yi açın</a>'),
    ).toBe(
      `<h1>ASDers${NBSP}Çizelge</h1><a title="ASDers Çizelge">ASDers${NBSP}Çizelge’yi açın</a>`,
    );
  });

  it("nitelik, head, betik ve kod aynen kalır", () => {
    const html =
      '<head><title>7 gün</title></head><p title="5 gün > 3 gün"><code>7 gün</code></p><script>"7 gün"</script>';
    expect(htmlYazimi(html)).toBe(html);
  });

  it("bağlantı ve düğmede bağlayıcı konmaz, sayı yine birimine bağlanır", () => {
    expect(htmlYazimi('<a href="#">E-posta, 7 gün</a><button>e-posta</button>')).toBe(
      `<a href="#">E-posta, 7${NBSP}gün</a><button>e-posta</button>`,
    );
  });

  it("dokunulmaz ögeden sonra yazı yine düzelir; kendini kapatan etiket sayılmaz", () => {
    expect(htmlYazimi('<svg/><a href="#">x</a><p>2 saat</p>')).toBe(
      `<svg/><a href="#">x</a><p>2${NBSP}saat</p>`,
    );
  });
});
