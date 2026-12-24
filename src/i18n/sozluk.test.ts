// Uygulamanın sözlüğünden kalkan sözler sitenin metinlerine geri dönmesin: ziyaretçi sitede okuduğu adı
// uygulamada bulamaz. Uygulamadaki tek ad dizmektir (Programı diz, Baştan diz…, dizilmeyen dersler).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "../lib/site";
import { ceviri } from "./index";

/** Kalkan durum sözleri, düğme adları ve eski menü yolları: hiçbir sayfada geçmez. */
const KALKAN = [
  /Yeniden yap/i,
  /Hepsi yerleşti/i,
  /“Sorun yok”|\d+ sorun(?!\p{L})/u,
  /havuz/i,
  /saat bekli/i,
  /bekle(yen|r) (ders|saat)|bazıları bekli/i,
  /“Ayarlar”|“Sabitle”|“Yerini değiştir…”|“Neden bekliyor\?”/,
  /“Yeni döneme başla…”|“Eski hâline dön…”/,
  /Dolu Excel şablonunu indir|Bir kâğıda kaç program/,
];
/** Ürün sözlerinde tek fiil dizmektir; rehber yazılarının düz anlatımı bu kurala bağlı değildir. */
const ESKI_FIIL = /yerleş(?!im)/i;

/** Ders alan topluluğun adı sınıftır. “grup” yalnız bölünmüş parça ve WhatsApp grubu için yazılır. */
const IZINLI_GRUP = [
  /grup bölme|gruplara (böl|bölmez|bölün)/gi,
  /WhatsApp grubu|gruba tek dosya|dosyayı gruba|gruba değil, öğretmenlere/gi,
  // Dershanede “grup” diyen okur için tek köprü cümlesi (Yardım).
  /Her grup Çizelge’de bir sınıftır/g,
  // Görünmeyen bağlantı kimlikleri; eski bağlantılar kırılmasın.
  /^(grup-bitti|whatsapp-grubu)$/g,
];
const GRUP = /(?<!\p{L})gr[uü][bp]\p{L}*/iu;

/** Ağaçtaki görünen sözler. `ara` görünmez: Yardım aramasının halk ağzındaki eş sözleridir. */
function sozler(deger: unknown): string[] {
  if (typeof deger === "string") return [deger];
  if (!deger || typeof deger !== "object") return [];
  return Object.entries(deger).flatMap(([ad, d]) => (ad === "ara" ? [] : sozler(d)));
}

// gorseller.ts görsel kolunundur: görsel kolu kapatınca bu ayırma kaldırılacak.
const { gorseller: _, ...cizelge } = ceviri("tr").cizelge;
const urun = sozler([{ ...ceviri("tr"), cizelge }, site.urunler]);

const YAZILAR = join(import.meta.dirname, "..", "content", "blog", "tr");
const yazilar = readdirSync(YAZILAR).map((ad) => readFileSync(join(YAZILAR, ad), "utf8"));

describe("uygulamanın sözlüğü", () => {
  it("kalkan sözler ürün sözlerinde ve rehber yazılarında geçmez", () => {
    const kalan = [...urun, ...yazilar].flatMap((m) =>
      KALKAN.flatMap((desen) => m.match(desen)?.[0] ?? []),
    );
    expect(yazilar.length).toBeGreaterThan(0);
    expect(kalan).toEqual([]);
  });

  it("“grup” yalnız izinli kalıplarda geçer: uygulamadaki ad sınıftır", () => {
    const tum = [...urun, ...yazilar];
    const kalan = tum.filter((m) =>
      GRUP.test(IZINLI_GRUP.reduce((s, izinli) => s.replace(izinli, ""), m)),
    );
    expect(kalan).toEqual([]);
    expect(tum.join("\n").match(/Her grup Çizelge’de/g)).toHaveLength(1);
  });

  it("ürün sözleri “yerleştirmek” demez: uygulamanın fiili dizmektir", () => {
    expect(urun.length).toBeGreaterThan(500);
    expect(urun.filter((m) => ESKI_FIIL.test(m))).toEqual([]);
  });
});
