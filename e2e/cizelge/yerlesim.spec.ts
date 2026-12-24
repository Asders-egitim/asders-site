// Yerleşim, ürün sayfaları açıkken: sitenin bütün sayfaları (rehber yazıları klasörden okunur).
import { readdirSync } from "node:fs";
import { yerlesimTestleri } from "../yerlesim";

const yazilar = readdirSync("src/content/blog/tr").map(
  (d) => `/tr/rehber/${d.replace(/\.md$/, "")}/`,
);

yerlesimTestleri(
  [
    "/tr/",
    "/tr/cizelge/",
    "/tr/cizelge/ozellikler/",
    "/tr/cizelge/indir/",
    "/tr/cizelge/lisans/",
    "/tr/cizelge/yardim/",
    "/tr/cizelge/yenilikler/",
    "/tr/rehber/",
    ...yazilar,
    "/tr/iletisim/",
    "/tr/gizlilik/",
    "/tr/kunye/",
    "/tr/tarz/",
    "/tr/yok/",
  ],
  ["/tr/", "/tr/cizelge/"],
);
