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

  it("nitelik, head, betik, kod, bağlantı ve düğme aynen kalır", () => {
    const html =
      '<head><title>7 gün</title></head><p title="5 gün > 3 gün"><code>7 gün</code></p><script>"7 gün"</script><a href="#">E-posta 7 gün</a><button>e-posta</button>';
    expect(htmlYazimi(html)).toBe(html);
  });

  it("dokunulmaz ögeden sonra yazı yine düzelir; kendini kapatan etiket sayılmaz", () => {
    expect(htmlYazimi('<svg/><a href="#">x</a><p>2 saat</p>')).toBe(
      `<svg/><a href="#">x</a><p>2${NBSP}saat</p>`,
    );
  });
});
