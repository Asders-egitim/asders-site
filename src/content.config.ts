// İçerik koleksiyonu: rehber yazıları (src/content/blog/<dil>/<slug>.md). Kimlik "<dil>/<slug>" olur.
// Yazılar yalnız ürün sayfaları açıkken (`cizelgeAcik`) sayfaya dönüşür (src/urun/yollar.ts).

import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.object({
    /** " | ASDers" ile birlikte SEO başlık sınırını (60) aşmaz. */
    baslik: z.string().min(3).max(49),
    /** Sayfadaki uzun başlık; `baslik` arama sonucu başlığıdır. */
    h1: z.string().min(3).max(70),
    /** Listede sıra (küçük olan önce). */
    sira: z.number().int(),
    aciklama: z.string().min(10).max(160),
    tarih: z.coerce.date(),
  }),
});

export const collections = { blog };
