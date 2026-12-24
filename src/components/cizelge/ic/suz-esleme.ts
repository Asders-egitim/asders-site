// Yardım aramasının eşlemesi (saf): gündelik sözü yanıta götürür. Her söz ya aynen, ya ekleri atılmış köküyle, ya
// da eş sözüyle aranır ("kaç lira" → fiyat, "hoca" → öğretmen). Bütün sözlerin geçtiği soru yoksa en çok sözün
// geçtiği sorular kalır. Sonuçlar src/components/cizelge/ic/suz-esleme.test.ts'teki sorgularla sınanır.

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

/** Sorguya uyan metinlerin sırası; boş sorguda hepsi. */
export function eslesenler(sorgu: string, metinler: readonly string[]): number[] {
  const hepsi = metinler.map((_, i) => i);
  const sozler = aramaMetni(sorgu).split(" ").filter(Boolean);
  const dolu = sozler.filter((s) => !BOS_SOZ.has(s));
  const aranan = (dolu.length > 0 ? dolu : sozler).map(haller);
  if (aranan.length === 0) {
    return hepsi;
  }
  const puanlar = metinler.map(
    (metin) => aranan.filter((soz) => soz.some((hal) => gecer(metin, hal))).length,
  );
  const enCok = Math.max(...puanlar);
  return enCok === 0 ? [] : hepsi.filter((i) => puanlar[i] === enCok);
}
