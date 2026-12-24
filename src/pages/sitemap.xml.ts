// sitemap.xml (derleme zamanında): sayfa dosyalarından, ürün açıkken ürün yol tablosundan ve rehber
// yazılarından türer; lastmod git geçmişinden gelir.
// CI=true iken sığ klon/git yokluğu derlemeyi kırar (lib/git-tarih.ts); yerelde lastmod yazılmaz.
import type { APIRoute } from "astro";
import { ciMi, gercekGit, sonDegisiklikGunu, tarihceKullanilabilir } from "../lib/git-tarih";
import { cizelgeAcik, kok, site } from "../lib/site";
import { haritaGirdileri, sitemapXml, urlKayitlari } from "../lib/sitemap";
import { URUN_SAYFALARI } from "../urun/yollar";

export const GET: APIRoute = () => {
  const git = gercekGit();
  const tarihce = tarihceKullanilabilir({ git, ci: ciMi(process.env) });
  const girdiler = haritaGirdileri({
    sayfalar: Object.keys(import.meta.glob("./*/*.astro")),
    urun: cizelgeAcik ? URUN_SAYFALARI : [],
    blog: cizelgeAcik ? Object.keys(import.meta.glob("../content/blog/*/*.md")) : [],
    diller: site.diller,
  });
  const kayitlar = urlKayitlari(girdiler, {
    kok,
    anaDil: site.anaDil,
    lastmod: (yollar) => (tarihce ? sonDegisiklikGunu(git, yollar) : undefined),
  });
  return new Response(sitemapXml(kayitlar), {
    headers: { "content-type": "application/xml; charset=utf-8" },
  });
};
