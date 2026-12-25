// Kapalı hâlin sızıntı denetimi (ADR 0011): ürünün yalnız tanıtım sayfası vardır (ADR 0020);
// alt sayfaları, onların görselleri ve ürün eklerinin betiği derlemeye girmez. Açık hâl karşı örnektir: aynı denetim orada
// bulduğu için kapalı hâlde boş dönmesi anlamlıdır.
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { describe, expect, it } from "vitest";
import { ACIK_KLASOR, kapaliKlasor, metinDosyalari, tumDosyalar } from "../obur-hal";

const VARLIK = join(import.meta.dirname, "..", "..", "src", "assets");
/** Uygulama ekran görüntüleri (iki tema; koyular alt klasörde) ve ürünün paylaşım görseli. */
const ekranlar = [
  ...readdirSync(join(VARLIK, "ekran"), { recursive: true, encoding: "utf8" })
    .filter((ad) => ad.endsWith(".png"))
    .map((ad) => join(VARLIK, "ekran", ad)),
  join(VARLIK, "og-cizelge.png"),
].map((yol) => ({ govde: basename(yol, ".png"), ozet: ozet(yol) }));

function ozet(dosya: string): string {
  return createHash("sha256").update(readFileSync(dosya)).digest("hex");
}

/** Adı ya da içeriği bir uygulama ekran görüntüsünden gelen dosyalar. */
function ekranKokenliler(klasor: string): string[] {
  return tumDosyalar(klasor).filter((ad) => {
    const dosya = basename(ad);
    const adiyla = ekranlar.some((e) => dosya.startsWith(`${e.govde}.`));
    return adiyla || ekranlar.some((e) => e.ozet === ozet(join(klasor, ad)));
  });
}

/** Yalnız ürün sayfalarında ya da ürün eklerinde bulunan izler (süzme, konu alanları, ürün adresleri). Tanıtım sayfası
 * kapalı hâlde de vardır (ADR 0020). */
const URUN_IZLERI =
  /data-suz|data-gonder(?!iliyor)|takildim|iletisim-konu|cizelge\.asders\.net|\/(?:tr|en|de)\/(cizelge\/[a-z]|rehber)/;

const izTasiyanlar = (klasor: string): string[] =>
  metinDosyalari(klasor)
    .filter(([, icerik]) => URUN_IZLERI.test(icerik))
    .map(([ad]) => ad);

const urunSayfalari = (klasor: string): string[] =>
  tumDosyalar(klasor).filter((ad) =>
    /^(?:tr|en|de)\/(cizelge\/.+\/|rehber\/)|^(?:tr|en|de)\/rss\.xml$/.test(ad),
  );

/** `_astro` altında olup hiçbir sayfa, stil ya da betiğin adını anmadığı dosyalar. */
function sahipsizler(klasor: string): string[] {
  const metinler = metinDosyalari(klasor).map(([, icerik]) => icerik);
  return tumDosyalar(klasor)
    .filter((ad) => ad.startsWith("_astro/"))
    .filter((ad) => !metinler.some((m) => m.includes(basename(ad))));
}

const kapali = kapaliKlasor();

describe("kapalı hâl sızdırmaz", () => {
  it("ürünün alt sayfası, rehber ve RSS yok; tanıtım sayfası üç dilde var", () => {
    expect(urunSayfalari(kapali)).toEqual([]);
    for (const dil of ["tr", "en", "de"]) {
      expect(tumDosyalar(kapali)).toContain(`${dil}/cizelge/index.html`);
    }
  });

  it("ekran görüntülerinden yalnız tanıtım sayfasınınkiler var", () => {
    const tanitim = ["tr", "en", "de"]
      .map((dil) => readFileSync(join(kapali, dil, "cizelge", "index.html"), "utf8"))
      .join("");
    const kokenli = ekranKokenliler(kapali);
    expect(kokenli.length).toBeGreaterThan(0);
    expect(kokenli.filter((ad) => !tanitim.includes(basename(ad)))).toEqual([]);
  });

  it("ürün eklerinin betiği, stili, ürün adresi ve izi yok", () => {
    expect(izTasiyanlar(kapali)).toEqual([]);
  });

  it("_astro altında sayfaların anmadığı dosya yok (toplu içe aktarma sızıntısı)", () => {
    expect(sahipsizler(kapali)).toEqual([]);
  });
});

describe("karşı örnek: açık hâlde denetim bunları bulur", () => {
  it("ürün sayfaları, ekran görüntüleri ve izler var", () => {
    // Üç dilde beşer alt sayfa; Türkçede ayrıca rehber ve RSS.
    expect(urunSayfalari(ACIK_KLASOR).length).toBeGreaterThanOrEqual(3 * 5 + 5);
    expect(ekranKokenliler(ACIK_KLASOR).length).toBeGreaterThan(40);
    for (const dil of ["tr", "en", "de"]) {
      expect(izTasiyanlar(ACIK_KLASOR)).toContain(`${dil}/cizelge/index.html`);
    }
  });
});
