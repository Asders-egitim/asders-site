// Dillerin derlenmiş hâli (ADR 0017), kapalı ve açık derlemede: çevrilmeyen ürün sayfasına hiçbir İngilizce ya da Almanca
// sayfadan bağlanılmaz, sayfada Türkçe söz kalmaz, form o dilin sayfasına döner. Worker `src/` içe aktarmadığı için
// formun dönüş adresi burada sitenin yol tablosuyla karşılaştırılır.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { adres, type Dil } from "../../src/lib/adres";
import { donusYolu } from "../../worker/core/iletisim";
import { ACIK_KLASOR, duzYazi, kapaliKlasor, tumDosyalar } from "../obur-hal";

/** Türkçe harf taşıyan izinli adlar: ürün ve sahnenin öğretmenleri. */
const ADLAR =
  /ASDers Çizelge|Çizelge|Türkçe|Ayşe Uçar|Murat Ünal|Zeynep Koç|Elif Avcı|Orhan Taş|Serkan Şen|Uçar|Ünal|Koç|Avcı|Taş|Şen|Işık|Ateş|Türkiye|\bMÜ\b|\bSŞ\b/g;
const TURKCE_HARF = { en: /[çğıİöşüÇĞÖŞÜ]/, de: /[çğıİşÇĞŞ]/ };
/** Türkçe harf taşımayan sık sözler ve paketin öntanımları. */
const TURKCE_SOZ =
  /\b(ve|bir|ile|ya da|sayfa|ders(ler)?|robot|slayt|gonder|renk|dil|ana|alt bilgi|kapat|urunler)\b/i;

/** Okunan her şey: yazı, erişilebilir ad, açıklama ve betiğe verilen sözler. */
function okunanlar(html: string): string[] {
  const govde = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, "");
  const yazilar = govde.split(/<[^>]*>/).map((m) => m.trim());
  const nitelikler = [
    ...govde.matchAll(
      /\s(?:aria-label|aria-roledescription|title|alt|content|placeholder|data-(?:soz|bos|yanlis|ozet|bekleme|tamamlanmadi|gonderiliyor|konu|mesaj))="([^"]*)"/g,
    ),
  ].map((e) => e[1] ?? "");
  return [...yazilar, ...nitelikler].filter((m) => m !== "");
}

const sayfalari = (klasor: string, dil: Dil): string[] =>
  tumDosyalar(klasor).filter((ad) => ad.startsWith(`${dil}/`) && ad.endsWith(".html"));
const oku = (klasor: string, ad: string): string => duzYazi(readFileSync(join(klasor, ad), "utf8"));

describe.each([
  ["kapalı", kapaliKlasor()],
  ["açık", ACIK_KLASOR],
])("%s derleme", (_hal, klasor) => {
  it.each(["en", "de"] as const)(
    "%s: tam sayfa kümesi; ürün sayfası ve ürüne bağlantı yok",
    (dil) => {
      const beklenen = ["", "iletisim/", "kunye/", "gizlilik/"].map((yol) =>
        `${adres(dil, yol)}index.html`.slice(1),
      );
      expect(sayfalari(klasor, dil).sort()).toEqual([...beklenen, `${dil}/404.html`].sort());
      for (const ad of sayfalari(klasor, dil)) {
        const html = oku(klasor, ad);
        expect(html, ad).toContain(`<html lang="${dil}"`);
        expect(html, ad).not.toMatch(/href="[^"]*\/(cizelge|rehber)\b|cizelge\.asders\.net/);
        // Dil bağlantıları dışında başka dile gidilmez.
        const govde = html.slice(html.indexOf("<body"));
        const yabanci = [...govde.matchAll(/<a\b[^>]*href="\/(\w\w)\/[^>]*>/g)].filter(
          ([a, d]) => d !== dil && !a.includes("hreflang="),
        );
        expect(
          yabanci.map(([a]) => a),
          ad,
        ).toEqual([]);
      }
    },
  );

  it.each(["en", "de"] as const)("%s: Türkçe söz kalmaz", (dil) => {
    const kalan = sayfalari(klasor, dil).flatMap((ad) =>
      okunanlar(oku(klasor, ad))
        .filter((m) => !/^https?:|^\/|@/.test(m))
        .map((m) => m.replace(ADLAR, ""))
        .filter((m) => TURKCE_HARF[dil].test(m) || TURKCE_SOZ.test(m.replace(/“ders”|„ders“/, "")))
        .map((m) => `${ad}: ${m.slice(0, 80)}`),
    );
    expect(kalan).toEqual([]);
  });
});

it("formun betiksiz dönüş adresi yol tablosundakiyle aynı", () => {
  for (const dil of ["tr", "en", "de"] as const) {
    expect(donusYolu({ tur: "iletisim", dil })).toBe(adres(dil, "iletisim/"));
  }
  expect(donusYolu({ tur: "lisans", dil: "tr" })).toBe(adres("tr", "cizelge/lisans/"));
});
