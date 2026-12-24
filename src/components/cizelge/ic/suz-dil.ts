// Yardım aramasının dile bağlı verisi (saf): boş sözler, gündelik eş sözler, atılacak ekler ve küçük harf kuralı.
// Her dilinki kendi sözleridir, çeviri değildir; sorgular suz-esleme.test.ts'te sınanır.
import type { Dil } from "../../../lib/adres";

/** [sorgudaki sözün başı, yanıtta aranacak söz]; üç harften kısası bütün sözle eşleşir. */
type EsSoz = readonly [bas: string, karsilik: string];

export interface AramaDili {
  /** Küçük harfe çevirir (Türkçede "I" → "ı"; Almancada ä, ö, ü ve ß sade yazılır: "Räume" → "raume"). */
  kucult: (s: string) => string;
  /** Anlam taşımayan sözler; sorguda yalnız bunlar varsa aynen aranır. */
  bos: ReadonlySet<string>;
  es: readonly EsSoz[];
  /** Ekler sondan atılır; en az dört harf kalır ("dershanem" → "dershane"). */
  ek: RegExp;
  /** Bütünüyle fiyat sormak olan sorgu ("lisans ne kadar") ve o zaman ayrıca aranan söz. */
  fiyat: readonly [ifade: RegExp, soz: string];
}

const sozler = (liste: string): ReadonlySet<string> => new Set(liste.split(" "));

/** Hepsi aynı karşılığa giden sözler. */
const hepsi = (karsilik: string, baslar: string): EsSoz[] =>
  baslar.split(" ").map((bas) => [bas, karsilik]);

const tr: AramaDili = {
  kucult: (s) => s.toLocaleLowerCase("tr-TR"),
  bos: sozler(
    "acaba ama ben bana benim bir bu da de daha diye ile için kaç kadar mı mi mu mü musunuz misiniz mıyım miyim nasıl ne neden nereden nerede olur olursa oluyor sonra şey var ve veya ya yapılır yapabilir yapacağım istiyorum",
  ),
  es: [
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
  ],
  ek: /(?:ların|lerin|ları|leri|lar|ler|ımız|imiz|umuz|ümüz|ımı|imi|umu|ümü|dan|den|tan|ten|nın|nin|nun|nün|da|de|ta|te|ya|ye|yı|yi|yu|yü|sı|si|su|sü|ım|im|um|üm|ın|in|un|ün|ma|me|mak|mek|m|a|e|ı|i|u|ü)$/,
  fiyat: [/^ne kadar$|(lisans|yıllık).*ne kadar|ne kadar.*(lisans|yıllık)/, "fiyat"],
};

const en: AramaDili = {
  kucult: (s) => s.toLowerCase(),
  bos: sozler(
    "a an the i im my me we our us you your it its is are was be am do does did can could how what when where which who why to of in on for with at by from and or if not no there this that have has get got want need will would should please up so work works working",
  ),
  es: [
    ...hepsi(
      "price",
      "cost price pricing buy purchas pay fee free cheap expensiv subscri pound euro",
    ),
    ...hepsi("absent", "ill sick unwell absen away"),
    ...hepsi("substitute", "cover supply stand-in"),
    ...hepsi("phone", "mobile cell smartphone"),
    ...hepsi("teacher", "staff tutor instructor"),
    ...hepsi("time is up", "expir ended ends over runs"),
    ...hepsi("harmful", "virus malware safe trust"),
    ...hepsi("printer", "print"),
    ...hepsi("whatsapp", "whatsapp"),
    ...hepsi("deleted", "lost disappear vanish gone"),
    ...hepsi("broken", "broke crash"),
    ...hepsi("day", "monday tuesday wednesday thursday friday"),
    ["login", "account"],
    ["password", "password"],
    ["gym", "sports hall"],
    ["parent", "parents"],
  ],
  ek: /(?:ings?|ed|es|ers?|ly|s)$/,
  fiyat: [/how much/, "price"],
};

/** Karşılaştırılan iki yan da bu işlevden geçer: "Räume", "raume" ve "Raum" aynı sözcük başını paylaşır. */
const sade = (s: string): string =>
  s.toLocaleLowerCase("de-DE").replace(/ß/g, "ss").normalize("NFD").replace(/\p{M}/gu, "");

const de: AramaDili = {
  kucult: sade,
  bos: sozler(
    "ich mir mich mein meine meinen meiner wir uns unser unsere sie ihr ihre es er der die das den dem des ein eine einen einem einer ist sind war wird werden bin kann konnen darf wie was wann wo wer warum wieso welche zu zum zur im in am an auf fur mit bei von aus und oder wenn nicht kein keine gibt hat haben habe muss mochte will bitte auch noch nur",
  ),
  es: [
    ...hepsi("preis", "kost preis teuer billig bezahl zahl kauf gebuhr gratis umsonst euro abo"),
    ...hepsi("lehrkraft", "lehrer kolleg dozent"),
    ...hepsi("fehlt", "krank abwesend ausfall fallt fehl"),
    ...hepsi("smartphone", "handy telefon mobil"),
    ...hepsi("ablauf", "abgelaufen vorbei endet"),
    ...hepsi("schadlich", "virus sicher gefahr"),
    ...hepsi("drucker", "druck"),
    ...hepsi("geloscht", "losch verschwund verlor weg"),
    ...hepsi("kaputt", "kaputt defekt absturz"),
    ...hepsi("tag", "montag dienstag mittwoch donnerstag freitag"),
    ...hepsi("eltern", "eltern mutter vater"),
    ["turnhalle", "sporthalle"],
    ["login", "konto"],
    ["whatsapp", "whatsapp"],
  ],
  ek: /(?:ungen|ung|en|ern|er|es|em|et|st|e|n|s|t)$/,
  fiyat: [/wie ?viel (?:kostet|ist|muss)|was kostet/, "preis"],
};

export const ARAMA_DILLERI: Readonly<Record<Dil, AramaDili>> = { tr, en, de };
