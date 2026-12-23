// Astro bütünleşmesi: ürün sayfaları ve paylaşılan sayfaların ürün ekleri yalnız `cizelgeAcik` açıkken
// derlemeye girer (ADR 0011). Paylaşılan sayfa ek parçayı "virtual:urun/…" adıyla içe aktarır; kapalıyken
// ad boş parçaya çözülür, ek parçanın betiği ve stili derlenmez.
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { URUN_ROTALARI } from "./yollar.ts";

const EKLER: Record<string, string> = {
  "virtual:urun/konu-alanlari": "./ekler/KonuAlanlari.astro",
  "virtual:urun/ana-uclu": "./ekler/AnaUclu.astro",
};

const tamYol = (goreli: string): string => fileURLToPath(new URL(goreli, import.meta.url));

export function urunSayfalari(acik: boolean): AstroIntegration {
  const takma = Object.fromEntries(
    Object.entries(EKLER).map(([ad, dosya]) => [ad, tamYol(acik ? dosya : "./ekler/Bos.astro")]),
  );
  return {
    name: "urun-sayfalari",
    hooks: {
      "astro:config:setup": ({ injectRoute, updateConfig }) => {
        updateConfig({ vite: { resolve: { alias: takma } } });
        if (!acik) return;
        for (const r of URUN_ROTALARI) injectRoute({ pattern: r.desen, entrypoint: r.dosya });
      },
    },
  };
}
