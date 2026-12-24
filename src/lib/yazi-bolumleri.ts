// Rehber yazısının derlenmiş HTML'i (saf): başındaki "Kısaca" listesi ve yazının kendisi. Geniş ekranda "Kısaca" yan
// sütunda, dar ekranda yazının başında durur; yazı tek parça ve kaynaktaki sırasıyla basılır.

export interface YaziParcalari {
  /** "Kısaca" başlığı ve listesi; yazıda yoksa boş. */
  kisaca: string;
  metin: string;
}

const KISACA = /<p><strong>Kısaca<\/strong><\/p>\s*(<ul>[\s\S]*?<\/ul>)/;

/** Her "##" başlığı ve gövdesi sarılır: çok geniş ekranda başlık metnin soluna geçer (ic-makale.css). */
function sarili(html: string): string {
  const [govde = "", ...kutu] = html.trim().split(/(?=<div class="ic-kutu")/);
  return (
    govde.replace(
      /(<h2[\s>][\s\S]*?<\/h2>)([\s\S]*?)(?=<h2[\s>]|$)/g,
      '<section class="ic-yazi__bolum">$1<div>$2</div></section>',
    ) + kutu.join("")
  );
}

export function yaziParcalari(ham: string): YaziParcalari {
  // Markdown tablosuna sınıf yazılamaz: paketin tek tablo biçimi burada verilir. Sondaki ürün bölümü kart değildir.
  const html = ham
    .replaceAll("<table>", '<table class="as-tablo">')
    .replace('class="ic-kutu as-kagit"', 'class="ic-kutu"');
  const bulunan = KISACA.exec(html);
  if (!bulunan) return { kisaca: "", metin: sarili(html) };
  // Kalın "Kısaca" satırı başlıktır: ekran okuyucu da başlık diye okusun (içindekilere girmez).
  return {
    kisaca: `<h2 class="kart-basligi">Kısaca</h2>${bulunan[1]}`,
    metin: sarili(html.replace(bulunan[0], "")),
  };
}
