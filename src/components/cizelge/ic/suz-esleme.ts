// Yardım aramasının eşlemesi (saf): gündelik sözü yanıta götürür. Her söz ya aynen, ya ekleri atılmış köküyle, ya
// da eş sözüyle aranır ("kaç lira" → fiyat, "hoca" → öğretmen). En çok sözün geçtiği sorular puana göre sıralanır
// (sorunun adında geçen söz ve tam ifade önde, her yanıtta geçen söz az sayılır); en çok sekizi gösterilir.
// Sonuçlar suz-esleme.test.ts'teki sorgularla sınanır.

/** Küçük harf; derlemenin koyduğu bölünmez boşluk ve görünmez bağlayıcı aramayı bozmaz. */
const kucult = (s: string): string =>
  s
    .replace(/\u2060/g, "")
    .replace(/\u00a0/g, " ")
    .toLocaleLowerCase("tr-TR");

/** Anlam taşımayan sözler; sorguda yalnız bunlar varsa aynen aranır. */
const BOS_SOZ = new Set(
  "acaba ama ben bana benim bir bu da de daha diye ile için kaç kadar mı mi mu mü musunuz misiniz mıyım miyim nasıl ne neden nereden nerede olur olursa oluyor sonra şey var ve veya ya yapılır yapabilir yapacağım istiyorum".split(
    " ",
  ),
);

/** [sorgudaki sözün başı, yanıtta aranacak söz]. */
const ES_SOZLER: readonly (readonly [string, string])[] = [
  ["lira", "fiyat"],
  ["para", "fiyat"],
  ["ücret", "fiyat"],
  ["fiyat", "fiyat"],
  ["satın", "fiyat"],
  ["satin", "fiyat"],
  ["bedava", "fiyat"],
  ["al", "satın al"],
  ["hoca", "öğretmen"],
  ["dershane", "kurum"],
  ["kurs", "kurum"],
  ["okul", "okul"],
  ["cep", "telefon"],
  ["mobil", "telefon"],
  ["yazıcı", "yazıcı"],
  ["yazdır", "yazıcı"],
  ["çıkt", "yazıcı"],
  ["çıkmı", "basmıyor"],
  ["whatsapp", "whatsapp"],
  ["yolla", "gönder"],
  ["ilet", "gönder"],
  ["şifre", "parola"],
  ["virüs", "zararlı"],
  ["güvenli", "zararlı"],
  ["bozul", "bozul"],
  ["çök", "bozul"],
  ["doldu", "süre bit"],
  ["bitti", "süre bit"],
  ["biterse", "süre bit"],
  ["bitince", "süre bit"],
  ["gelemeyec", "gelemeye"],
  ["gelem", "gelemed"],
  ["gelmi", "gelmiyor"],
  ["izin", "izin"],
  ["pazartesi", "gün"],
  ["salı", "gün"],
  ["çarşamba", "gün"],
  ["perşembe", "gün"],
  ["cuma", "gün"],
];

/** Türkçe ekler sondan atılır: en az dört harf kalır ("dershanem" → "dershane", "telefondan" → "telefon"). */
const EK =
  /(?:ların|lerin|ları|leri|lar|ler|ımız|imiz|umuz|ümüz|ımı|imi|umu|ümü|dan|den|tan|ten|nın|nin|nun|nün|da|de|ta|te|ya|ye|yı|yi|yu|yü|sı|si|su|sü|ım|im|um|üm|ın|in|un|ün|ma|me|mak|mek|m|a|e|ı|i|u|ü)$/;

function kokler(soz: string): string[] {
  const hepsi = [soz];
  for (let kok = soz.replace(EK, ""); kok.length >= 4 && kok !== hepsi.at(-1); ) {
    hepsi.push(kok);
    kok = kok.replace(EK, "");
  }
  return hepsi;
}

/** Sözün yanıtta aranacak hâlleri. */
function haller(soz: string): string[] {
  const es = ES_SOZLER.filter(([bas]) => (bas.length < 3 ? soz === bas : soz.startsWith(bas)));
  return [...kokler(soz), ...es.map(([, karsilik]) => karsilik)];
}

/** Aranan söz bir sözcüğün başında geçmeli: "al" her yerde bulunmasın. */
const gecer = (metin: string, soz: string): boolean =>
  metin.startsWith(soz) || metin.includes(` ${soz}`);

/** Aranacak metin: noktalama boşluk olur, sözcük başları bulunur. */
export const aramaMetni = (metin: string): string =>
  kucult(metin)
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

/** "lisans ne kadar" fiyat sorusudur. */
const FIYAT_IFADESI = /^ne kadar$|(lisans|yıllık).*ne kadar|ne kadar.*(lisans|yıllık)/;

/** Sorgudaki anlamlı sözler, her biri aranacak hâlleriyle. */
function aranacak(sorgu: string): { sozler: string[]; obekler: string[][] } {
  const hepsi = aramaMetni(sorgu).split(" ").filter(Boolean);
  const dolu = hepsi.filter((s) => !BOS_SOZ.has(s));
  const sozler = dolu.length > 0 ? dolu : hepsi;
  const ek = FIYAT_IFADESI.test(hepsi.join(" ")) ? ["fiyat"] : [];
  return { sozler, obekler: [...sozler, ...ek].map(haller) };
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
function ifadePuani(k: Kayit, sorgu: string, sozler: readonly string[]): number {
  const tam = aramaMetni(sorgu);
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

function puanla(sorgu: string, kayitlar: readonly Kayit[]): Puanli[] {
  const { sozler, obekler } = aranacak(sorgu);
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
      puan: puan > 0 ? puan + ifadePuani(k, sorgu, sozler) : 0,
      adda: bunun.some((p) => p >= 8),
    };
  });
}

/** Sorguya uyan soruların sırası, en ilgilisi önde; boş sorguda hepsi sayfa sırasıyla. */
export function eslesenler(sorgu: string, kayitlar: readonly Kayit[]): number[] {
  if (aramaMetni(sorgu) === "") return kayitlar.map((_, i) => i);
  const bulunan = puanla(sorgu, kayitlar).filter((p) => p.sayi > 0);
  bulunan.sort((a, b) => b.sayi - a.sayi || b.puan - a.puan || a.sira - b.sira);
  const enCok = bulunan[0]?.sayi ?? 0;
  const tam = bulunan.filter((p) => p.sayi === enCok);
  // Bütün sözlerin geçtiği soru azsa, adında sözlerden biri geçenlerle beşe tamamlanır.
  const yakin = bulunan
    .filter((p) => p.sayi < enCok && p.adda)
    .slice(0, Math.max(0, EN_AZ - tam.length));
  return [...tam, ...yakin].slice(0, EN_COK).map((p) => p.sira);
}
