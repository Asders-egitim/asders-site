// Önizleme ortamında sayfaların kendi robots etiketi de dizine kapatır. robots.txt taramaya izin verir (engellenen
// sayfanın `noindex`'i okunamaz, bağlantı verilirse adresi yine dizine girebilirdi); kapatan, başlık ve bu etikettir.

const ETIKET = '<meta name="robots" content="noindex, nofollow">';

/** HTML yanıtında robots etiketi tektir ve `noindex, nofollow` yazar; öbür yanıtlar aynen geçer. */
export function etiketiKapat(yanit: Response): Response {
  if (!(yanit.body && yanit.headers.get("content-type")?.includes("text/html"))) return yanit;
  return new HTMLRewriter()
    .on('meta[name="robots"]', {
      element: (oge) => {
        oge.remove();
      },
    })
    .on("head", {
      element: (oge) => {
        oge.append(ETIKET, { html: true });
      },
    })
    .transform(yanit);
}
