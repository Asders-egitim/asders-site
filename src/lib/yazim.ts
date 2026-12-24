// Satır sonunda bölünmemesi gereken sözler (saf): derlenmiş HTML'in okunan düz yazısına paketin yazım düzeni
// uygulanır ("e-posta" tireden, sayı biriminden kopmaz). Nitelikler, <head>, betik, stil ve kod aynen kalır.
// Bağlantı, düğme, etiket, seçenek ve soru satırı da aynen kalır: adları kısa sözlerdir ve birebir okunur.
import { yazimDuzelt } from "@asders/tarz/metin/yazim";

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

/** "12. sınıf" gibi sıra sayısı da sözünden kopmaz (paket yalnız rakamla biten sayıyı bağlar). */
const duzelt = (metin: string): string =>
  yazimDuzelt(metin).replace(/(\d\.) (?=sınıf|ders|saat)/g, "$1\u00a0");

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
