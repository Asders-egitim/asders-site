// Kurulu sürüme bağlanan sözler iki hâlde: dosyalar yayımlanmadan "(7.0 ile gelecek)" diye yazar, yayımlanınca
// hiçbiri görünmez. İkinci hâl deneme sürüm verisiyle sınanır.
import { describe, expect, it, vi } from "vitest";
import gercek from "../../../veri/surum.json";
// Sözlerin ağacı dosya toplanırken bir kez derlenir: onlarca dosyanın soğuk dönüşümü süreli testin içine
// kalırsa yük altında 5 sn'yi aşıyordu. Testler modülü yine baştan yükler (`resetModules`).
import "./index";

const BEKLIYOR = { ...gercek, surum: "", tarih: "" };
const DENEME = { ...gercek, surum: "7.0.0", tarih: "2027-01-15" };
/** Sayfanın yalnız yayımlanmamış hâlde bastığı sözler (koşulu şablonda). */
const SABLON_KOSULLU =
  /\.(bekliyor|ozetBekliyor|tekDosyaBekliyor|kurulanBekliyor|bekleyenNot)$|^indir\.kapali\./;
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
  it("kurulu sürüme bağlanan her güvence sıradaki sürümü anar", async () => {
    const t = await yukle(BEKLIYOR);
    const soru = (kimlik: string) =>
      JSON.stringify(t.yardim.bolumler.flatMap((b) => b.sorular).find((s) => s.kimlik === kimlik));
    const guvenceler = [
      t.lisans.birakirsa.metin,
      t.indir.yollar.kurulum.metin,
      t.indir.hangisi.sutunlar[1],
      t.indir.linux.metin,
      t.indir.yedek.satirlar[1]?.[0],
      t.indir.gerekenler.maddeler[1],
      t.indir.guncelleme.maddeler[1],
      t.indir.bt.imza,
      t.indir.bt.maddeler.join(" "),
      soru("asders-birakirsa"),
      soru("yedek"),
      soru("gozum-zayif"),
      soru("kaydettigim-dosya"),
      soru("windows-uyarisi"),
      JSON.stringify(t.ozellikler.bolumler.find((b) => b.kimlik === "sigmayan")),
      JSON.stringify(t.ozellikler.bolumler.find((b) => b.kimlik === "dil")),
      JSON.stringify(t.gizlilik),
    ];
    for (const g of guvenceler) expect(g).toContain("7.0 ile gelecek");
    expect(t.indir.yollar.kurulum.metin).not.toContain("bunu seçin");
    expect(t.indir.linux.metin).not.toContain("dosyayla çalışır.");
  });
});

describe("sürüm yayımlanınca (deneme verisi)", () => {
  it("hiçbir sözde 'gelecek' ya da 'henüz yayında değil' kalmaz", async () => {
    const t = await yukle(DENEME);
    const kalan = sozler(t).filter(([yol, s]) => !SABLON_KOSULLU.test(yol) && GELECEK.test(s));
    expect(kalan).toEqual([]);
    expect(t.indir.yollar.kurulum.metin).toContain("bunu seçin");
    expect(t.indir.linux.metin).toContain("dosyayla çalışır.");
  });
});
