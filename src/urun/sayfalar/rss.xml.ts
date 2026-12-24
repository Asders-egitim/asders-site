// Rehberin RSS'i: /tr/rss.xml (rehber yalnız Türkçedir). XML saf işlevle üretilir (lib/rss.ts).

import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { rehber as t } from "../../i18n/tr/cizelge/rehber";
import { rssXml } from "../../lib/rss";
import { kok, site } from "../../lib/site";
import { yayinTarihi } from "../../lib/yayin-tarihi";

export const GET: APIRoute = async () => {
  const dil = "tr";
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
