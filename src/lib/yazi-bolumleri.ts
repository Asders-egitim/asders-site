// Rehber yazısının derlenmiş HTML'i (saf): başındaki "Kısaca" listesi ve yazının kendisi. "Kısaca" sayfa başında
// durur; yazı tek parça ve kaynaktaki sırasıyla basılır.

export interface YaziParcalari {
  /** "Kısaca" başlığı ve listesi; yazıda yoksa boş. */
  kisaca: string;
  metin: string;
}

const KISACA = /<p><strong>Kısaca<\/strong><\/p>\s*(<ul>[\s\S]*?<\/ul>)/;

/** Her "##" başlığı ve gövdesi sarılır: bölümler arası boşluk ve seçili bölümü yazdırma buna dayanır (ic-makale.css). */
function sarili(html: string): string {
  const [govde = "", ...kutu] = html.trim().split(/(?=<div class="ic-kutu")/);
  return (
    govde.replace(
      /(<h2[\s>][\s\S]*?<\/h2>)([\s\S]*?)(?=<h2[\s>]|$)/g,
      '<section class="ic-yazi__bolum">$1<div>$2</div></section>',
    ) + kutu.join("")
  );
}

const BOS_HUCRE = /^(&nbsp;|<br\s*\/?>|\s)*$/;

/** Dar sütunda satır satır kutuya dönen tablo (ic-makale.css): her hücre sütununun adını taşır, boş satır işaretlenir. */
function etiketli(tablo: string): string {
  const adlar = [...tablo.matchAll(/<th[\s>][\s\S]*?<\/th>/g)].map(([h]) =>
    h
      .replace(/<[^>]+>/g, "")
      .trim()
      .replaceAll('"', "&quot;"),
  );
  // Üç sütuna kadar tablo dar ekrana sığar; kutuya yalnız geniş tablo döner.
  if (adlar.length < 4) return tablo;
  return tablo
    .replace("<table>", '<table class="as-tablo kutulanir">')
    .replace(/<tr>([\s\S]*?)<\/tr>/g, (satir, ic: string) => {
      const hucreler = [...ic.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)];
      if (hucreler.length === 0) return satir;
      const bos = hucreler.every(([, soz]) => BOS_HUCRE.test(soz ?? ""));
      let n = 0;
      const yeni = ic.replace(/<td/g, () => `<td data-etiket="${adlar[n++] ?? ""}"`);
      return `<tr${bos ? ' class="bos"' : ""}>${yeni}</tr>`;
    });
}

export function yaziParcalari(ham: string): YaziParcalari {
  // Markdown tablosuna sınıf yazılamaz: paketin tek tablo biçimi burada verilir. Sondaki ürün bölümü kart değildir.
  const html = ham
    .replace(/<table>[\s\S]*?<\/table>/g, etiketli)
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
