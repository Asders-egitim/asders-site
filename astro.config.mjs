// Astro yapılandırması. Statik çıktı (dist/) Worker'ın varlıklarıdır (wrangler.jsonc assets).
// Tek yapılandırma: site.config.json (alan adı, ana dil, yasal bilgiler).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "astro/config";
import { siteSayfalari } from "./src/urun/butunlesme.ts";

const site = JSON.parse(readFileSync(new URL("./site.config.json", import.meta.url), "utf8"));
// `CIZELGE_ACIK` yalnız açık hâlin derlemesi ve testler içindir (scripts/derle.ts); yayında yapılandırma geçer.
const cizelgeAcik = (process.env.CIZELGE_ACIK ?? String(site.cizelgeAcik)) === "true";

// Prova derlemesi: src/veri/surum.ts deneme sürüm bilgisini okur (tests/prova/surum.json). Değişken yalnız
// scripts/derle.ts "prova" hâlinde verilir; öbür derlemelerde eklenti yoktur.
const provaSurum = process.env.PROVA_SURUM;
const provaEklentisi = {
  name: "prova-surum",
  enforce: "pre",
  resolveId(kaynak, iceAktaran) {
    const surumdan = iceAktaran?.replaceAll("\\", "/").endsWith("/src/veri/surum.ts");
    return kaynak === "./surum.json" && surumdan ? resolve(provaSurum) : undefined;
  },
};

export default defineConfig({
  integrations: [siteSayfalari(cizelgeAcik ? site.cizelgeDilleri : [])],
  site: `https://${site.alanAdi}`,
  output: "static",
  trailingSlash: "always",
  compressHTML: true,
  build: {
    format: "directory",
    // CSP: satır içi <style> ve data: URL yok; stiller ve küçük varlıklar da ayrı dosya olarak gelir.
    inlineStylesheets: "never",
  },
  vite: {
    build: { assetsInlineLimit: 0 },
    plugins: provaSurum ? [provaEklentisi] : [],
  },
});
