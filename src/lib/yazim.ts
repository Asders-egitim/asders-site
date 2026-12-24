// Satır sonunda bölünmemesi gereken sözler (saf): derlenmiş HTML'in okunan düz yazısında "e-posta" ("E-Mail") tireden
// (görünmez bağlayıcı U+2060; paketin metin/yazim yolu), sayı biriminden ve ürün adı "ASDers Çizelge"
// (bölünmez boşluk) kopmaz. Nitelikler,
// <head>, betik, stil ve kod aynen kalır. Bağlayıcı bağlantı, düğme, etiket, seçenek ve soru satırına konmaz:
// adları kısa sözlerdir ve birebir aranır (bölünmez boşluk aramada boşluk sayılır, orada da konur).

/** Etiket (tırnak içindeki ">" etiketi bitirmez) ya da yorum. */
const ETIKET = /(<!--[\s\S]*?-->|<(?:[^<>"']|"[^"]*"|'[^']*')+>)/;
/** İçine hiç dokunulmaz. */
const DOKUNULMAZ = new Set(["head", "script", "style", "pre", "code", "textarea", "svg"]);
/** İçinde yalnız bölünmez boşluk konur. */
const AD_TASIR = new Set(["a", "button", "label", "option", "summary"]);

/** Sayıdan ("7.0", "12." de) sonraki boşluk. */
const sayiyiBagla = (metin: string): string => metin.replace(/(?<=\d\.?) (?=\p{L})/gu, "\u00a0");
/** Ürün adı iki satıra bölünmez. Sarmal öge yerine boşluk: flex dizilişindeki düğme ve başlık yazısı
 * parçalanmaz (paketin `.as-bolunmez`i ile aynı sonuç). */
const adiBagla = (metin: string): string =>
  metin.replaceAll("ASDers Çizelge", "ASDers\u00a0Çizelge");
/** "e-posta" ve Almanca "E-Mail" tireden bölünmez. */
const epostayiBagla = (metin: string): string =>
  metin.replace(/(?<!\p{L})([Ee])-(?=posta|Mail)/gu, "$1-\u2060");

/** Açık dokunulmaz ve ad taşıyan öge sayıları. */
interface Derinlik {
  kapali: number;
  adda: number;
}

/** Etiket geçildikçe derinliği tutar; kendini kapatan etiket sayılmaz. */
function etiketiSay(derinlik: Derinlik, etiket: string): void {
  const [, egik, ad = ""] = /^<(\/?)([a-zA-Z][\w-]*)/.exec(etiket) ?? [];
  if (etiket.endsWith("/>")) return;
  const fark = egik ? -1 : 1;
  if (DOKUNULMAZ.has(ad.toLowerCase())) derinlik.kapali += fark;
  if (AD_TASIR.has(ad.toLowerCase())) derinlik.adda += fark;
}

function yaziyiDuzelt(derinlik: Derinlik, yazi: string): string {
  if (derinlik.kapali > 0) return yazi;
  const bagli = adiBagla(sayiyiBagla(yazi));
  return derinlik.adda > 0 ? bagli : epostayiBagla(bagli);
}

export function htmlYazimi(html: string): string {
  const derinlik: Derinlik = { kapali: 0, adda: 0 };
  return html
    .split(ETIKET)
    .map((parca, sira) => {
      if (sira % 2 === 0) return yaziyiDuzelt(derinlik, parca);
      etiketiSay(derinlik, parca);
      return parca;
    })
    .join("");
}
