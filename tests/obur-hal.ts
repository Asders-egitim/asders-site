// `cizelgeAcik` ayarının iki hâli de sınanır. `npm run build` iki derleme üretir: dist/ (ayardaki hâl, yayına
// giden) ve build/dist-acik (ürün sayfaları açık). Ayar açıldıktan sonra kapalı hâl burada ayrıca derlenir.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const KOK = join(import.meta.dirname, "..");
const ayar = JSON.parse(readFileSync(join(KOK, "site.config.json"), "utf8")) as {
  cizelgeAcik: boolean;
};

/** `dist/` hangi hâlde derlendi (derlemede `CIZELGE_ACIK` verildiyse o geçer). */
const distAcik =
  process.env.CIZELGE_ACIK === undefined ? ayar.cizelgeAcik : process.env.CIZELGE_ACIK === "true";

/** Açık hâlin derlemesi (`npm run build:acik`). */
export const ACIK_KLASOR = join(KOK, "build", "dist-acik");

/** Test koşucusunun Vite değişkenleri derlemeye sızarsa Astro geliştirme kipinde derler. */
const SIZAN = /^(VITEST.*|TEST|MODE|DEV|PROD|BASE_URL|NODE_ENV)$/;

/** Siteyi verilen hâlde `klasor` altına derler ve klasörün tam yolunu döner. */
function derle(acik: boolean, klasor: string): void {
  const ortam = Object.fromEntries(Object.entries(process.env).filter(([ad]) => !SIZAN.test(ad)));
  execFileSync(
    process.execPath,
    [join(KOK, "node_modules/astro/bin/astro.mjs"), "build", "--outDir", klasor],
    {
      cwd: KOK,
      env: { ...ortam, CIZELGE_ACIK: String(acik) },
      stdio: "pipe",
    },
  );
}

/** Kapalı hâlin derlemesi: ayar kapalıyken dist/ kendisidir. */
export const kapaliKlasor = (): string => join(KOK, distAcik ? ".wrangler/kapali" : "dist");

/**
 * Ayar açıkken kapalı hâli bir kez derler (vitest `globalSetup`, tests/seo/kur.ts). Test dosyaları yan yana
 * koştuğu için her biri ayrı derlerse aynı klasörü birbirinin altından siler.
 */
export default function kapaliHaliDerle(): void {
  if (distAcik) derle(false, ".wrangler/kapali");
}

/** Klasördeki bütün dosyalar (klasöre göre yol, "/" ayraçlı). */
export function tumDosyalar(klasor: string): string[] {
  return readdirSync(klasor, { recursive: true, encoding: "utf8" })
    .map((ad) => ad.replaceAll("\\", "/"))
    .filter((ad) => statSync(join(klasor, ad)).isFile());
}

/** Klasördeki metin dosyaları: [klasöre göre yol, içerik]. */
export function metinDosyalari(klasor: string): [string, string][] {
  return tumDosyalar(klasor)
    .filter((ad) => /\.(html|xml|txt|css|js|json|webmanifest)$/.test(ad))
    .map((ad) => [ad, readFileSync(join(klasor, ad), "utf8")]);
}
