// `cizelgeAcik` ayarının iki hâli de sınanır. `npm run build` iki derleme üretir: dist/ (ayardaki hâl, yayına
// giden) ve build/dist-acik (ürün sayfaları açık). Ayar açıldıktan sonra kapalı hâl burada ayrıca derlenir.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { derle, KLASORLER } from "../scripts/derle.ts";

const KOK = join(import.meta.dirname, "..");
const ayar = JSON.parse(readFileSync(join(KOK, "site.config.json"), "utf8")) as {
  cizelgeAcik: boolean;
};

/** `dist/` hangi hâlde derlendi (derlemede `CIZELGE_ACIK` verildiyse o geçer). */
const distAcik =
  process.env.CIZELGE_ACIK === undefined ? ayar.cizelgeAcik : process.env.CIZELGE_ACIK === "true";

/** Açık hâlin derlemesi (`npm run build:acik`) ve sürüm bilgisi dolu prova derlemesi (`npm run build`). */
export const ACIK_KLASOR = KLASORLER.acik;
export const PROVA_KLASOR = KLASORLER.prova;

/** Kapalı hâlin derlemesi: ayar kapalıyken dist/ kendisidir. */
export const kapaliKlasor = (): string => (distAcik ? KLASORLER.kapali : KLASORLER.yayin);

/**
 * Ayar açıkken kapalı hâli bir kez derler (vitest `globalSetup`). Test dosyaları yan yana
 * koştuğu için her biri ayrı derlerse aynı klasörü birbirinin altından siler.
 */
export default function kapaliHaliDerle(): void {
  if (distAcik) derle("kapali", "pipe");
}

/** Klasördeki bütün dosyalar (klasöre göre yol, "/" ayraçlı). */
export function tumDosyalar(klasor: string): string[] {
  return readdirSync(klasor, { recursive: true, encoding: "utf8" })
    .map((ad) => ad.replaceAll("\\", "/"))
    .filter((ad) => statSync(join(klasor, ad)).isFile());
}

/**
 * Derlemenin yazım düzeni (src/lib/yazim.ts) bölünmez boşluk ve görünmez bağlayıcı koyar; söz arayan denetim
 * onları görmez (yoksa "geçmiyor" diyen sınamalar boşuna yeşil kalırdı).
 */
export const duzYazi = (s: string): string => s.replace(/\u2060/g, "").replace(/\u00a0/g, " ");

/** Klasördeki metin dosyaları: [klasöre göre yol, içerik]. */
export function metinDosyalari(klasor: string): [string, string][] {
  return tumDosyalar(klasor)
    .filter((ad) => /\.(html|xml|txt|css|js|json|webmanifest)$/.test(ad))
    .map((ad) => [ad, duzYazi(readFileSync(join(klasor, ad), "utf8"))]);
}
