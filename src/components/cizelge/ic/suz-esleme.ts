// Yardım aramasının eşlemesi (saf): gündelik sözü yanıta götürür. Her söz ya aynen, ya ekleri atılmış köküyle, ya
// da eş sözüyle aranır ("kaç lira" → fiyat, "hoca" → öğretmen). En çok sözün geçtiği sorular puana göre sıralanır
// (sorunun adında geçen söz ve tam ifade önde, her yanıtta geçen söz az sayılır); en çok sekizi gösterilir.
// Dilin kendi sözleri suz-dil.ts'tedir; sonuçlar suz-esleme.test.ts'teki sorgularla sınanır.
import type { Dil } from "../../../lib/adres";
import { ARAMA_DILLERI, type AramaDili } from "./suz-dil";

/** Küçük harf; derlemenin koyduğu bölünmez boşluk ve görünmez bağlayıcı aramayı bozmaz. */
const kucult = (s: string, dil: Dil): string =>
  ARAMA_DILLERI[dil].kucult(s.replace(/\u2060/g, "").replace(/\u00a0/g, " "));

function kokler(soz: string, ek: RegExp): string[] {
  const hepsi = [soz];
  for (let kok = soz.replace(ek, ""); kok.length >= 4 && kok !== hepsi.at(-1); ) {
    hepsi.push(kok);
    kok = kok.replace(ek, "");
  }
  return hepsi;
}

/** Sözün yanıtta aranacak hâlleri. */
function haller(soz: string, { es: esler, ek }: AramaDili): string[] {
  const es = esler.filter(([bas]) => (bas.length < 3 ? soz === bas : soz.startsWith(bas)));
  return [...kokler(soz, ek), ...es.map(([, karsilik]) => karsilik)];
}

/** Aranan söz bir sözcüğün başında geçmeli: "al" her yerde bulunmasın. */
const gecer = (metin: string, soz: string): boolean =>
  metin.startsWith(soz) || metin.includes(` ${soz}`);

/** Aranacak metin: noktalama boşluk olur, sözcük başları bulunur. */
export const aramaMetni = (metin: string, dil: Dil): string =>
  kucult(metin, dil)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Aranan alanlar ayrı ayrı: adda geçen söz yanıtın gövdesinde geçenden değerlidir. Hepsi `aramaMetni` çıktısıdır. */
export interface Kayit {
  soru: string;
  /** Görünmeyen arama sözleri. */
  ara: string;
  bolum: string;
  govde: string;
}

const EN_COK = 8;
const EN_AZ = 5;

/** Sorgudaki anlamlı sözler, her biri aranacak hâlleriyle. */
function aranacak(sorgu: string, dil: Dil): { sozler: string[]; obekler: string[][] } {
  const d = ARAMA_DILLERI[dil];
  const hepsi = aramaMetni(sorgu, dil).split(" ").filter(Boolean);
  const dolu = hepsi.filter((s) => !d.bos.has(s));
  const sozler = dolu.length > 0 ? dolu : hepsi;
  const ek = d.fiyat[0].test(hepsi.join(" ")) ? [d.fiyat[1]] : [];
  return { sozler, obekler: [...sozler, ...ek].map((s) => haller(s, d)) };
}

/** Sözün en değerli geçtiği yerin puanı; hiç geçmiyorsa 0. */
function yerPuani(k: Kayit, obek: readonly string[]): number {
  const var_ = (metin: string) => obek.some((hal) => gecer(metin, hal));
  if (var_(k.soru)) return obek.some((hal) => ` ${k.soru} `.includes(` ${hal} `)) ? 10 : 8;
  if (var_(k.ara)) return 5;
  if (var_(k.bolum)) return 2;
  return var_(k.govde) ? 1 : 0;
}

/** Sorunun bütünü ya da yan yana iki sözü adında (ya da arama sözlerinde) aynen geçiyorsa ek puan. */
function ifadePuani(k: Kayit, tam: string, sozler: readonly string[]): number {
  let puan = k.soru.includes(tam) ? 40 : 0;
  puan += k.ara.includes(tam) ? 30 : 0;
  for (let i = 1; i < sozler.length; i += 1) {
    const ikili = `${sozler[i - 1]} ${sozler[i]}`;
    if (k.soru.includes(ikili) || k.ara.includes(ikili)) puan += 12;
  }
  return puan;
}

interface Puanli {
  sira: number;
  sayi: number;
  puan: number;
  adda: boolean;
}

function puanla(sorgu: string, kayitlar: readonly Kayit[], dil: Dil): Puanli[] {
  const { sozler, obekler } = aranacak(sorgu, dil);
  const tam = aramaMetni(sorgu, dil);
  const puanlar = obekler.map((obek) => kayitlar.map((k) => yerPuani(k, obek)));
  // Az soruda geçen söz ayırt edicidir.
  const agirlik = puanlar.map(
    (l) => 1 + Math.log(kayitlar.length / (1 + l.filter(Boolean).length)),
  );
  return kayitlar.map((k, sira) => {
    const bunun = puanlar.map((l) => l[sira] ?? 0);
    const puan = bunun.reduce((t, p, i) => t + p * (agirlik[i] ?? 1), 0);
    return {
      sira,
      sayi: bunun.filter(Boolean).length,
      puan: puan > 0 ? puan + ifadePuani(k, tam, sozler) : 0,
      adda: bunun.some((p) => p >= 8),
    };
  });
}

/** Sorguya uyan soruların sırası, en ilgilisi önde; boş sorguda hepsi sayfa sırasıyla. */
export function eslesenler(sorgu: string, kayitlar: readonly Kayit[], dil: Dil): number[] {
  if (aramaMetni(sorgu, dil) === "") return kayitlar.map((_, i) => i);
  const bulunan = puanla(sorgu, kayitlar, dil).filter((p) => p.sayi > 0);
  bulunan.sort((a, b) => b.sayi - a.sayi || b.puan - a.puan || a.sira - b.sira);
  const enCok = bulunan[0]?.sayi ?? 0;
  const tam = bulunan.filter((p) => p.sayi === enCok);
  // Bütün sözlerin geçtiği soru azsa, adında sözlerden biri geçenlerle beşe tamamlanır.
  const yakin = bulunan
    .filter((p) => p.sayi < enCok && p.adda)
    .slice(0, Math.max(0, EN_AZ - tam.length));
  return [...tam, ...yakin].slice(0, EN_COK).map((p) => p.sira);
}
