// Kurulu sürüme bağlanan sözler iki hâlde: dosyalar yayımlanmadan "(7.1 ile gelecek)" diye yazar, yayımlanınca
// hiçbiri görünmez. İkinci hâl deneme sürüm verisiyle sınanır.
import { describe, expect, it, vi } from "vitest";
import gercek from "../../../veri/surum.json";
// Sözlerin ağacı dosya toplanırken bir kez derlenir: onlarca dosyanın soğuk dönüşümü süreli testin içine
// kalırsa yük altında 5 sn'yi aşıyordu. Testler modülü yine baştan yükler (`resetModules`).
import "./index";

const BEKLIYOR = { ...gercek, surum: "", tarih: "" };
/** Yenilikler listesinin ilki: sürüm çıktıkça test yeniden yazılmaz. */
const SIRADAKI = gercek.gecmis[0]?.surum ?? "";
const DENEME = { ...gercek, surum: `${SIRADAKI}.0`, tarih: "2027-01-15" };
/** Sayfanın yalnız yayımlanmamış hâlde bastığı sözler (koşulu şablonda). */
const SABLON_KOSULLU = /\.(bekliyor|ozetBekliyor|tekDosyaBekliyor|bekleyenNot)$/;
const GELECEK =
  /ile gelecek|sürümüyle gelecek|henüz yayında değil|henüz yayımlanmadı|İndireceğiniz/;

/** Ağaçtaki bütün sözler: [yol, söz]. */
function sozler(deger: unknown, yol = ""): [string, string][] {
  if (typeof deger === "string") return [[yol, deger]];
  if (!deger || typeof deger !== "object") return [];
  return Object.entries(deger).flatMap(([ad, d]) => sozler(d, yol ? `${yol}.${ad}` : ad));
}

async function yukle(veri: typeof gercek) {
  vi.resetModules();
  vi.doMock("../../../veri/surum.json", () => ({ default: veri }));
  const { cizelge } = await import("./index");
  return cizelge;
}

describe("sürüm yayımlanmadan", () => {
  it("sıradaki sürüm her sayfada yalnız girişteki notta anılır, satır içinde yinelenmez", async () => {
    const t = await yukle(BEKLIYOR);
    // Lisans'ta not yoktur: sayfa lisansı anlatır, kurulum İndir'dedir.
    expect(sozler(t.lisans).filter(([, s]) => s.includes(SIRADAKI))).toEqual([]);
    for (const sayfa of ["ozellikler", "yardim", "gizlilik"] as const) {
      const anan = sozler(t[sayfa]).filter(([, s]) => s.includes(SIRADAKI));
      expect(anan, sayfa).toHaveLength(1);
      expect(anan[0]?.[1], sayfa).toContain(`${SIRADAKI} ile gelecek`);
    }
    for (const sayfa of ["ozellikler", "yardim"] as const) {
      expect(t[sayfa].giris, sayfa).toContain("bugün tarayıcıda kullanılır");
    }
    // İndir'de sürüm yalnız baştaki notun yer tutucusudur (arama açıklaması görünmez).
    const indir = sozler(t.indir).filter(([yol]) => yol !== "seoAciklama");
    expect(indir.filter(([, s]) => s.includes(SIRADAKI))).toEqual([]);
    expect(indir.filter(([, s]) => s.includes("{surum}")).map(([yol]) => yol)).toEqual([
      "bekliyor",
    ]);
    expect(t.indir.hangisi.kurulu).not.toContain("bunu seçin");
  });
});

describe("sürüm yayımlanınca (deneme verisi)", () => {
  it("hiçbir sözde 'gelecek' ya da 'henüz yayında değil' kalmaz", async () => {
    const t = await yukle(DENEME);
    const kalan = sozler(t).filter(([yol, s]) => !SABLON_KOSULLU.test(yol) && GELECEK.test(s));
    expect(kalan).toEqual([]);
    expect(t.indir.hangisi.kurulu).toContain("bunu seçin");
    expect(t.indir.linux.metin).toContain("dosyayla çalışır.");
  });
});
