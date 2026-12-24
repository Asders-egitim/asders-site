// Rehber yazısının derlenmiş HTML'i (saf): giriş, "##" adımları ve sondaki ürün kutusu ayrı parçalar. Geniş
// ekranda adımlar sütunlara akar; cümle sütunlar arasında bölünmez.

export interface YaziParcalari {
  giris: string;
  /** Her parça bir h2 ile başlar. */
  bolumler: string[];
  /** `<div class="ic-kutu …">` ve sonrası; yoksa boş. Kendi h2'si vardır, adımlara katılmaz. */
  kutu: string;
}

export function yaziParcalari(ham: string): YaziParcalari {
  // Markdown tablosuna sınıf yazılamaz: paketin tek tablo biçimi burada verilir.
  const html = ham.replaceAll("<table>", '<table class="as-tablo">');
  const i = html.indexOf('<div class="ic-kutu');
  const govde = i < 0 ? html : html.slice(0, i);
  const [ilk = "", ...bolumler] = govde.split(/(?=<h2[\s>])/);
  // Yazıların başındaki kalın "Kısaca" satırı başlıktır: ekran okuyucu da başlık diye okusun (içindekilere girmez).
  const giris = ilk.replace(
    "<p><strong>Kısaca</strong></p>",
    '<h2 class="kart-basligi">Kısaca</h2>',
  );
  return { giris, bolumler, kutu: i < 0 ? "" : html.slice(i) };
}
