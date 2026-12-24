// Satır sonunda bölünmemesi gereken sözler (saf): derlenmiş HTML'in okunan düz yazısında "e-posta" tireden
// (görünmez bağlayıcı U+2060; paketin metin/yazim yolu), sayı biriminden (bölünmez boşluk) kopmaz. Nitelikler,
// <head>, betik, stil ve kod aynen kalır. Bağlantı, düğme, etiket, seçenek ve soru satırı da aynen kalır: adları
// kısa sözlerdir ve birebir okunur.

/** Etiket (tırnak içindeki ">" etiketi bitirmez) ya da yorum. */
const ETIKET = /(<!--[\s\S]*?-->|<(?:[^<>"']|"[^"]*"|'[^']*')+>)/;
const DOKUNULMAZ = new Set([
  "head",
  "script",
  "style",
  "pre",
  "code",
  "textarea",
  "svg",
  "a",
  "button",
  "label",
  "option",
  "summary",
]);

/** Sayıdan ("7.0", "12." de) sonraki boşluk ve "e-posta"nın tiresi. */
const duzelt = (metin: string): string =>
  metin
    .replace(/(?<=\d\.?) (?=\p{L})/gu, "\u00a0")
    .replace(/(?<!\p{L})([Ee])-(?=posta)/gu, "$1-\u2060");

export function htmlYazimi(html: string): string {
  let kapali = 0;
  return html
    .split(ETIKET)
    .map((parca, sira) => {
      if (sira % 2 === 0) return kapali > 0 ? parca : duzelt(parca);
      const [, egik, ad = ""] = /^<(\/?)([a-zA-Z][\w-]*)/.exec(parca) ?? [];
      if (DOKUNULMAZ.has(ad.toLowerCase()) && !parca.endsWith("/>")) kapali += egik ? -1 : 1;
      return parca;
    })
    .join("");
}
