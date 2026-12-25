// Sitenin derleme hâlleri (Windows'ta da çalışır; kabuk değişkeni sözdizimi yoktur).
// Kullanım: node scripts/derle.ts <hal> [<hal> ...]
//   yayin   dist/            yayına giden; ürün bayrağı yalnız site.config.json'dan gelir
//   acik    build/dist-acik  ürün sayfaları açık (yerel deneme, önizleme ve testler)
//   kapali  .wrangler/kapali ürün kapalı (ayar açıldıktan sonra testler için)
//   prova   build/dist-prova ürün açık ve sürüm bilgisi dolu: tests/prova/surum.json (deneme verisi)
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, rmSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const KOK = join(import.meta.dirname, "..");

export type Hal = "yayin" | "acik" | "kapali" | "prova";

export const KLASORLER: Record<Hal, string> = {
  yayin: join(KOK, "dist"),
  acik: join(KOK, "build", "dist-acik"),
  kapali: join(KOK, ".wrangler", "kapali"),
  prova: join(KOK, "build", "dist-prova"),
};

/** Provanın sürüm bilgisi; yalnız bu derlemeye girer (astro.config.mjs). */
export const PROVA_SURUM = join(KOK, "tests", "prova", "surum.json");

const DEGISKENLER: Record<Hal, Record<string, string>> = {
  yayin: {},
  acik: { CIZELGE_ACIK: "true" },
  kapali: { CIZELGE_ACIK: "false" },
  prova: { CIZELGE_ACIK: "true", PROVA_SURUM },
};

/**
 * Derlemeye taşınmayan değişkenler: kabukta kalmış hâl değişkenleri (yayın derlemesi Worker'ın okuduğu ayardan
 * sapmasın) ve test koşucusunun Vite değişkenleri (sızarsa Astro geliştirme kipinde derler).
 */
const SIZAN = /^(CIZELGE_ACIK|PROVA_SURUM|VITEST.*|TEST|MODE|DEV|PROD|BASE_URL|NODE_ENV)$/;

/** `_astro` altında olup hiçbir sayfanın, stilin ya da betiğin adını anmadığı dosyalar. */
function sahipsizler(klasor: string): string[] {
  const hepsi = readdirSync(klasor, { recursive: true, encoding: "utf8" });
  const metinler = hepsi
    .filter((ad) => /\.(html|xml|css|js|json|webmanifest)$/.test(ad))
    .map((ad) => readFileSync(join(klasor, ad), "utf8"));
  return hepsi
    .filter((ad) => /^_astro[\\/].*\.\w+$/.test(ad))
    .filter((ad) => !metinler.some((m) => m.includes(basename(ad))));
}

/**
 * Astro, içe aktarılan her görüntüyü ve bileşen betiğini kopyalar; kapalı üründe bir kısmı hiçbir sayfada geçmez
 * (ADR 0020). Silinen betiğin andığı dosya da sahipsiz kalabilir: hiçbiri kalmayana kadar sürer.
 */
function sahipsizleriSil(klasor: string): void {
  for (let kalan = sahipsizler(klasor); kalan.length > 0; kalan = sahipsizler(klasor)) {
    for (const ad of kalan) rmSync(join(klasor, ad));
  }
}

export function derle(hal: Hal, cikti: "inherit" | "pipe" = "inherit"): void {
  const temiz = Object.fromEntries(Object.entries(process.env).filter(([ad]) => !SIZAN.test(ad)));
  execFileSync(
    process.execPath,
    [join(KOK, "node_modules/astro/bin/astro.mjs"), "build", "--outDir", KLASORLER[hal]],
    { cwd: KOK, env: { ...temiz, ...DEGISKENLER[hal] }, stdio: cikti },
  );
  sahipsizleriSil(KLASORLER[hal]);
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const haller = process.argv.slice(2);
  const bilinmeyen = haller.filter((h) => !(h in DEGISKENLER));
  if (haller.length === 0 || bilinmeyen.length > 0) {
    process.stderr.write("kullanım: node scripts/derle.ts yayin|acik|kapali|prova ...\n");
    process.exit(2);
  }
  for (const hal of haller) derle(hal as Hal);
}
