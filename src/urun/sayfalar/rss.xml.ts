// Rehber RSS'i (dil başına): /<dil>/rss.xml. XML saf işlevle üretilir (lib/rss.ts).

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { urunSozleri } from "../../i18n";
import { rssXml } from "../../lib/rss";
import { type Dil, kok, site, urunYollari } from "../../lib/site";
import { yayinTarihi } from "../../lib/yayin-tarihi";

export const getStaticPaths = urunYollari;

export const GET: APIRoute = async ({ params }) => {
  const dil = params.dil as Dil;
  const t = urunSozleri(dil).rehber;
  const yazilar = (await getCollection("blog")).filter((y) => y.id.startsWith(`${dil}/`));
  const xml = rssXml(
    {
      baslik: `${t.seoBaslik} | ${site.marka}`,
      aciklama: t.seoAciklama,
      baglanti: `${kok}/${dil}/rehber/`,
      kendi: `${kok}/${dil}/rss.xml`,
      dil,
    },
    yazilar.map((y) => ({
      baslik: y.data.h1,
      aciklama: y.data.aciklama,
      baglanti: `${kok}/${dil}/rehber/${y.id.split("/")[1]}/`,
      tarih: yayinTarihi(y.data.tarih),
    })),
  );
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
};
