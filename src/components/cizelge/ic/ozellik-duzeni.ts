// Özellikler'in geniş ekran düzeni (saf): hangi bölümler yan yana akar, kısa bölümler iki sütuna nasıl bölünür ve
// uzun maddeli bölümde görüntünün altına kaç madde geçer.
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

/** Satır başına harf: dar (5/12) ve geniş (7/12; satır en çok 33,5rem) sütunda; satır boyu ve madde aralığı; 1366
 * px'te görüntü sütununun eni ve sözünün boyu; başlık ve açılır kutu payı (px). */
const DAR_HARF = 50;
const GENIS_HARF = 60;
const SATIR = 29;
const ARALIK = 8;
const GORUNTU_ENI = 640;
const GORUNTU_SOZU = 110;
const BASLIK = 90;
const KUTU = 60;

const boyu = (m: Madde, harf: number): number =>
  Math.ceil((typeof m === "string" ? m : m.join(": ")).length / harf) * SATIR + ARALIK;

/**
 * Solda kalan madde sayısı: iki sütunun uzunu en kısa olur. Liste görüntüden kısaysa hepsi solda kalır.
 * `oran`: görüntünün boyunun enine oranı.
 */
export function solMadde(maddeler: readonly Madde[], oran: number): number {
  const goruntu = GORUNTU_ENI * oran + GORUNTU_SOZU;
  const topla = (l: readonly Madde[], harf: number) =>
    l.reduce<number>((t, m) => t + boyu(m, harf), 0);
  const uzun = (n: number) =>
    Math.max(topla(maddeler.slice(0, n), DAR_HARF), goruntu + topla(maddeler.slice(n), GENIS_HARF));
  let en = maddeler.length;
  for (let n = maddeler.length - 1; n > 0; n -= 1) if (uzun(n) < uzun(en)) en = n;
  return en;
}

/** Kısa bölümün bir sütundaki yaklaşık boyu (px): başlık payı ve satırlar. */
export function bolumBoyu(b: Bolum, harf: number): number {
  const sozler: readonly Madde[] = [b.giris ?? "", ...(b.maddeler ?? []), ...(b.son ?? [])];
  const satirlar = sozler.reduce<number>((t, m) => t + boyu(m, harf), 0);
  return BASLIK + satirlar + (b.ayrintilar?.length ?? 0) * KUTU;
}

/**
 * Kısa bölümler iki sütuna sırayla bölünür (önce sol, sonra sağ; okuma sırası değişmez): sütunların uzunu en
 * kısa olacak yerden. Sol sütun dar (5/12), sağdaki geniştir (7/12).
 */
export function ikiSutun(bolumler: readonly Bolum[]): [Bolum[], Bolum[]] {
  const boy = (l: readonly Bolum[], harf: number) => l.reduce((t, b) => t + bolumBoyu(b, harf), 0);
  const uzun = (n: number) =>
    Math.max(boy(bolumler.slice(0, n), DAR_HARF), boy(bolumler.slice(n), GENIS_HARF));
  let en = 1;
  for (let n = 2; n < bolumler.length; n += 1) if (uzun(n) < uzun(en)) en = n;
  return [bolumler.slice(0, en), bolumler.slice(en)];
}
