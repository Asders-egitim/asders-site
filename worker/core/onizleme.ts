// Önizleme ortamı (wrangler.jsonc `env.onizleme`, onizleme.asders.net): ürün sayfaları açık hâlin yayın
// öncesi kopyası (saf). Arama motorlarına kapalıdır: her yanıt `noindex, nofollow` taşır (sayfalar ayrıca
// etiketle, worker/onizleme.ts); robots.txt taramaya izin verir ki bunlar okunabilsin, site haritası yoktur.
// Sayfaların kanonik adresi asıl siteyi göstermeye devam eder.

const ROBOTS = "User-agent: *\nAllow: /\n";

/** Derlemedeki dosyanın yerine verilen yanıt; öbür yollarda `null`. */
export function onizlemeDosyasi(yol: string): Response | null {
  if (yol === "/robots.txt") {
    return new Response(ROBOTS, { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  if (yol === "/sitemap.xml") return new Response(null, { status: 404 });
  return null;
}

/** Yanıtın dizine girmeyen kopyası. */
export function dizinDisi(yanit: Response): Response {
  const sonuc = new Response(yanit.body, yanit);
  sonuc.headers.set("X-Robots-Tag", "noindex, nofollow");
  return sonuc;
}
