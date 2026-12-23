// `derzamanAcik` ayarının iki hâli de sınanır. `dist/` ayardaki hâldir; öbür hâl burada ayrı bir klasöre derlenir.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const KOK = join(import.meta.dirname, "..");
const ayar = JSON.parse(readFileSync(join(KOK, "site.config.json"), "utf8")) as {
  derzamanAcik: boolean;
};

/** `dist/` hangi hâlde derlendi (derlemede `DERZAMAN_ACIK` verildiyse o geçer). */
export const distAcik =
  process.env.DERZAMAN_ACIK === undefined
    ? ayar.derzamanAcik
    : process.env.DERZAMAN_ACIK === "true";

/** Test koşucusunun Vite değişkenleri derlemeye sızarsa Astro geliştirme kipinde derler. */
const SIZAN = /^(VITEST.*|TEST|MODE|DEV|PROD|BASE_URL|NODE_ENV)$/;

/** Siteyi verilen hâlde `klasor` altına derler ve klasörün tam yolunu döner. */
export function derle(acik: boolean, klasor: string): string {
  const ortam = Object.fromEntries(Object.entries(process.env).filter(([ad]) => !SIZAN.test(ad)));
  execFileSync(
    process.execPath,
    [join(KOK, "node_modules/astro/bin/astro.mjs"), "build", "--outDir", klasor],
    {
      cwd: KOK,
      env: { ...ortam, DERZAMAN_ACIK: String(acik) },
      stdio: "pipe",
    },
  );
  return join(KOK, klasor);
}

/** Klasördeki metin dosyaları: [klasöre göre yol, içerik]. */
export function metinDosyalari(klasor: string): [string, string][] {
  return readdirSync(klasor, { recursive: true, encoding: "utf8" })
    .map((ad) => ad.replaceAll("\\", "/"))
    .filter(
      (ad) =>
        /\.(html|xml|txt|css|js|json|webmanifest)$/.test(ad) && statSync(join(klasor, ad)).isFile(),
    )
    .map((ad) => [ad, readFileSync(join(klasor, ad), "utf8")]);
}
