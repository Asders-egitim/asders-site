// sitemap.xml (derleme zamanında): marka sayfalarının yol tablosundan, ürün açıkken ürün yol tablosundan ve rehber
// yazılarından türer; lastmod git geçmişinden gelir.
// CI=true iken sığ klon/git yokluğu derlemeyi kırar (lib/git-tarih.ts); yerelde lastmod yazılmaz.
import type { APIRoute } from "astro";
import { MARKA_SAYFALARI } from "../lib/adres";
import { ciMi, gercekGit, sonDegisiklikGunu, tarihceKullanilabilir } from "../lib/git-tarih";
import { kok, urunDilleri } from "../lib/site";
import { haritaGirdileri, sitemapXml, urlKayitlari } from "../lib/sitemap";
import { URUN_SAYFALARI } from "../urun/yollar";

export const GET: APIRoute = () => {
  const git = gercekGit();
  const tarihce = tarihceKullanilabilir({ git, ci: ciMi(process.env) });
  const acik = urunDilleri.length > 0;
  const girdiler = haritaGirdileri({
    marka: MARKA_SAYFALARI,
    urun: acik ? URUN_SAYFALARI : [],
    blog: acik ? Object.keys(import.meta.glob("../content/blog/*/*.md")) : [],
    urunDilleri,
  });
  const kayitlar = urlKayitlari(girdiler, {
    kok,
    lastmod: (yollar) => (tarihce ? sonDegisiklikGunu(git, yollar) : undefined),
  });
  return new Response(sitemapXml(kayitlar), {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
