import { readFileSync } from "node:fs";
import { defineConfig } from "@playwright/test";

// e2e gerçek yığına karşı koşar: derlenmiş site yerel Worker (wrangler dev) üzerinden sunulur; güvenlik
// başlıkları ve form ucu Worker'dan gelir. İki hâl iki proje ve iki sunucudur (ADR 0011):
// "kapali" bugünkü canlı hâl (dist/), "acik" ürün sayfaları açık (build/dist-acik). `npm run e2e` önce derler.
// Paralel geliştirme: her çalışma kopyası kendi PORT'uyla koşar; açık hâlin sunucusu bir sonraki porttadır.
const port = Number(process.env.PORT ?? 8790);
const acikPort = Number(process.env.PORT_ACIK ?? port + 1);

const ayar = JSON.parse(readFileSync("site.config.json", "utf8")) as { cizelgeAcik: boolean };

const sunucu = (p: number, acik: boolean, ek = "") =>
  `npx wrangler dev --local --var HTTPS_ZORLA:hayir --define CIZELGE_ACIK_DERLEME:${acik} --port ${p} --ip 127.0.0.1${ek}`;

/** Yayın ayarı açıldıktan sonra dist/ açık olur: kapalı hâl ayrıca derlenir. */
const kapaliSunucu = ayar.cizelgeAcik
  ? `npx astro build --outDir .wrangler/kapali && ${sunucu(port, false, " --assets .wrangler/kapali")}`
  : sunucu(port, false);

// Açık hâlde form ucu yapılandırılmış sayılsın: Cloudflare'in herkese açık deneme gizli anahtarı ve örnek
// alıcı. Testler belirteç üretmez, ağa ve e-postaya gidilmez.
const DENEME_SIRLARI =
  " --var CONTACT_TO:ad@example.com --var TURNSTILE_SECRET_KEY:1x0000000000000000000000000000000AA";

const webSunucu = (command: string, p: number) => ({
  command,
  url: `http://127.0.0.1:${p}/saglik`,
  reuseExistingServer: false,
  timeout: 180_000,
});

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { browserName: "chromium", trace: "retain-on-failure" },
  projects: [
    {
      name: "kapali",
      testMatch: ["ortak/**/*.spec.ts", "kapali/**/*.spec.ts"],
      use: { baseURL: `http://127.0.0.1:${port}` },
    },
    {
      name: "acik",
      testMatch: ["ortak/**/*.spec.ts", "cizelge/**/*.spec.ts"],
      use: { baseURL: `http://127.0.0.1:${acikPort}` },
    },
  ],
  webServer: [
    {
      ...webSunucu(kapaliSunucu, port),
      ...(ayar.cizelgeAcik ? { env: { CIZELGE_ACIK: "false" } } : {}),
    },
    webSunucu(sunucu(acikPort, true, ` --assets build/dist-acik${DENEME_SIRLARI}`), acikPort),
  ],
});
