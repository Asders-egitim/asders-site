// Özellikler'in geniş ekran düzeni (saf): hangi bölümler yan yana akar ve uzun maddeli bölümde görüntünün altına
// kaç madde geçer.
import type { Madde } from "../../../i18n/tr/cizelge/madde";
import type { Bolum } from "../../../i18n/tr/cizelge/ozellik-tip";

const yanli = (b: Bolum): boolean => Boolean(b.gorseller?.length || b.tablo);

/** Ardışık kısa bölümler (görüntüsü ve tablosu olmayan) tek öbekte toplanır; öbürleri tek başınadır. */
export function obekler(bolumler: readonly Bolum[]): Bolum[][] {
  const sonuc: Bolum[][] = [];
  for (const b of bolumler) {
    const son = sonuc.at(-1);
    if (son?.[0] && !yanli(son[0]) && !yanli(b)) son.push(b);
    else sonuc.push([b]);
  }
  return sonuc;
}

/** 1366 px'te sözün sütununda (5/12) satır başına harf, satır boyu ve madde aralığı; görüntü sütununun (7/12) eni
 * ve sözünün boyu (px). */
const HARF = 50;
const SATIR = 29;
const ARALIK = 8;
const GORUNTU_ENI = 700;
const GORUNTU_SOZU = 80;

const boyu = (m: Madde): number =>
  Math.ceil((typeof m === "string" ? m : m.join(": ")).length / HARF) * SATIR + ARALIK;

/**
 * Solda kalan madde sayısı: iki sütun en yakın yerde biter. Liste görüntüden kısaysa hepsi solda kalır.
 * `oran`: görüntünün boyunun enine oranı.
 */
export function solMadde(maddeler: readonly Madde[], oran: number): number {
  const goruntu = GORUNTU_ENI * oran + GORUNTU_SOZU;
  const boylar = maddeler.map(boyu);
  const topla = (l: number[]) => l.reduce((a, b) => a + b, 0);
  const fark = (n: number) =>
    Math.abs(topla(boylar.slice(0, n)) - topla(boylar.slice(n)) - goruntu);
  let en = maddeler.length;
  for (let n = maddeler.length - 1; n > 0; n -= 1) if (fark(n) < fark(en)) en = n;
  return en;
}
