// Astro bütünleşmesi. Marka sayfaları her dilde kendi adresiyle eklenir (yol tablosu src/lib/adres.ts, ADR 0017):
// kaynak `src/sayfalar/<ad>.astro`, dilini adresten okur. Ürün sayfaları ve paylaşılan sayfaların ürün ekleri yalnız `cizelgeAcik` açıkken
// derlemeye girer (ADR 0011). Paylaşılan sayfa ek parçayı "virtual:urun/…" adıyla içe aktarır; kapalıyken
// ad boş parçaya çözülür, ek parçanın betiği ve stili derlenmez.
import { rename, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { adres, type Dil, MARKA_SAYFALARI, sayfaDilleri } from "../lib/adres.ts";
import { urunRotalari } from "./yollar.ts";

const EKLER: Record<string, string> = {
  "virtual:urun/konu-alanlari": "./ekler/KonuAlanlari.astro",
};

const tamYol = (goreli: string): string => fileURLToPath(new URL(goreli, import.meta.url));

/** Ana dilin 404'ü src/pages/404.astro'dur; bunlar kendi klasörlerindedir. */
const DILLI_404 = ["en", "de"] as const;

interface Rota {
  pattern: string;
  entrypoint: string;
}

/** Ana sayfa dışındaki marka sayfaları ve 404'ler. */
const MARKA_ROTALARI: readonly Rota[] = [
  ...MARKA_SAYFALARI.filter((yol) => yol !== "").flatMap((yol) =>
    sayfaDilleri(yol, []).map((dil) => ({
      pattern: adres(dil, yol).replace(/\/$/, ""),
      entrypoint: `src/sayfalar/${yol.replace(/\/$/, "")}.astro`,
    })),
  ),
  ...DILLI_404.map((dil) => ({ pattern: `/${dil}/404`, entrypoint: "src/sayfalar/404.astro" })),
];

/** `urunDilleri`: ürün sayfalarının yayımlandığı diller; ürün kapalıyken boş. */
export function siteSayfalari(urunDilleri: readonly Dil[]): AstroIntegration {
  const acik = urunDilleri.length > 0;
  const takma = Object.fromEntries(
    Object.entries(EKLER).map(([ad, dosya]) => [ad, tamYol(acik ? dosya : "./ekler/Bos.astro")]),
  );
  return {
    name: "site-sayfalari",
    hooks: {
      "astro:config:setup": ({ injectRoute, updateConfig }) => {
        updateConfig({ vite: { resolve: { alias: takma } } });
        for (const r of MARKA_ROTALARI) injectRoute(r);
        if (!acik) return;
        for (const r of urunRotalari(urunDilleri))
          injectRoute({ pattern: r.desen, entrypoint: r.dosya });
      },
      // Cloudflare bulunamayan adreste en yakın klasörün 404.html dosyasını verir; Astro `/en/404/index.html` yazar.
      "astro:build:done": async ({ dir }) => {
        for (const dil of DILLI_404) {
          await rename(new URL(`${dil}/404/index.html`, dir), new URL(`${dil}/404.html`, dir));
          await rm(new URL(`${dil}/404/`, dir), { recursive: true });
        }
      },
    },
  };
}
