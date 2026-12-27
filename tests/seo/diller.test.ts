// Dillerin derlenmiş hâli (ADR 0017, 0018), kapalı ve açık derlemede: kapalıyken hiçbir dilde ürünün alt sayfasına bağlanılmaz, Türkçe
// kalan rehbere İngilizce ya da Almanca sayfadan gidilmez, sayfada Türkçe söz kalmaz, form o dilin sayfasına döner. Worker `src/` içe aktarmadığı için
// formun dönüş adresi burada sitenin yol tablosuyla karşılaştırılır.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { adres, type Dil } from "../../src/lib/adres";
import { donusYolu } from "../../worker/core/iletisim";
import { ACIK_KLASOR, duzYazi, kapaliKlasor, tumDosyalar } from "../obur-hal";

/** Türkçe harf taşıyan izinli adlar: ürün ve sahnenin öğretmenleri. */
const ADLAR =
  /ASDers Çizelge|Çizelge|Türkçe|Ayşe Yılmaz|Ayşe Uçar|Murat Ünal|Zeynep Koç|Elif Avcı|Orhan Taş|Serkan Şen|Uçar|Ünal|Koç|Avcı|Taş|Şen|Işık|Ateş|Türkiye|\bMÜ\b|\bSŞ\b/g;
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

const MARKA = ["", "cizelge/", "iletisim/", "kunye/", "gizlilik/"];
const ALT = ["ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"].map(
  (y) => `cizelge/${y}`,
);
const URUN = ["cizelge/", ...ALT];
/** Türkçe kalan adlar: yedek klasörü (uygulama çevirmez), lisans dosyasının eki ve depo adı. */
const DOSYA_ADLARI =
  /Ders Programı|ders-programi-tumu\.json|\.cizelge-lisans|„lisans“|“lisans”|com\.dersprogrami\.arac/g;

describe.each([
  ["kapalı", kapaliKlasor(), MARKA],
  ["açık", ACIK_KLASOR, [...MARKA, ...ALT]],
] as const)("%s derleme", (hal, klasor, sayfaListesi) => {
  it.each(["en", "de"] as const)(
    "%s: tam sayfa kümesi; bağlantılar o dilde kalır, Türkçe rehbere gidilmez",
    (dil) => {
      const beklenen = sayfaListesi.map((yol) => `${adres(dil, yol)}index.html`.slice(1));
      expect(sayfalari(klasor, dil).sort()).toEqual([...beklenen, `${dil}/404.html`].sort());
      for (const ad of sayfalari(klasor, dil)) {
        const html = oku(klasor, ad);
        expect(html, ad).toContain(`<html lang="${dil}"`);
        expect(html, ad).not.toMatch(/href="[^"]*\/(rehber|rss\.xml)\b/);
        if (hal === "kapalı") {
          expect(html, ad).not.toMatch(/href="[^"]*\/cizelge\/[a-z]|cizelge\.asders\.net/);
        }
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
        .map((m) => m.replace(DOSYA_ADLARI, "").replace(ADLAR, ""))
        .filter((m) => TURKCE_HARF[dil].test(m) || TURKCE_SOZ.test(m.replace(/“ders”|„ders“/, "")))
        .map((m) => `${ad}: ${m.slice(0, 80)}`),
    );
    expect(kalan).toEqual([]);
  });
});

describe("İngilizce ve Almanca ürün sayfaları (açık derleme)", () => {
  /** Görüntüsü olan sayfalar: Türkçe arayüz notu bir kez. */
  const GORUNTULU = ["cizelge/", "cizelge/ozellikler/", "cizelge/yardim/"];
  const NOT = {
    en: "Screenshots show the Turkish interface.",
    de: "Die Screenshots zeigen die türkische Oberfläche.",
  };

  it.each(["en", "de"] as const)("%s: görüntü notu yalnız görüntülü sayfada ve bir kez", (dil) => {
    for (const yol of URUN) {
      const html = oku(ACIK_KLASOR, `${adres(dil, yol)}index.html`.slice(1));
      expect(html.split(NOT[dil]).length - 1, yol).toBe(GORUNTULU.includes(yol) ? 1 : 0);
      if (!GORUNTULU.includes(yol)) expect(html, yol).not.toContain('class="ekran');
    }
  });

  it.each(["en", "de"] as const)("%s: çapalar Türkçesiyle aynıdır", (dil) => {
    const capalar = (d: Dil, yol: string) =>
      [
        ...oku(ACIK_KLASOR, `${adres(d, yol)}index.html`.slice(1)).matchAll(/\sid="([a-z\d-]+)"/g),
      ].map((e) => e[1]);
    for (const yol of URUN) expect(capalar(dil, yol), yol).toEqual(capalar("tr", yol));
  });

  it("sekme başlığı '| ASDers Çizelge'; paylaşım görseli ve tarifi o dilin", () => {
    for (const dil of ["en", "de"] as const) {
      for (const yol of URUN) {
        const html = oku(ACIK_KLASOR, `${adres(dil, yol)}index.html`.slice(1));
        expect(html, yol).toMatch(/<title>[^<]* \| ASDers Çizelge<\/title>/);
        expect(html, yol).toContain(`/_astro/og-cizelge-${dil}.`);
      }
    }
  });
});

it("formun betiksiz dönüş adresi yol tablosundakiyle aynı", () => {
  for (const dil of ["tr", "en", "de"] as const) {
    expect(donusYolu({ tur: "iletisim", dil })).toBe(adres(dil, "iletisim/"));
    expect(donusYolu({ tur: "lisans", dil })).toBe(adres(dil, "cizelge/lisans/"));
  }
});
