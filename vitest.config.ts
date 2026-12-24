import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig, type TestProjectInlineConfiguration } from "vitest/config";

// Stryker (mutasyon) yalnız saf çekirdek birim testlerini koşar: Workers havuzu yavaş, SEO testi dist/ ister.
const mutasyon = process.env.STRYKER_MUTATOR_WORKER !== undefined;

const birim: TestProjectInlineConfiguration = {
  // Saf birim testleri: ağ ve çalışma zamanı yok, hızlı.
  extends: false,
  test: {
    name: "birim",
    environment: "node",
    include: ["worker/core/**/*.test.ts", "src/**/*.test.ts"],
  },
};

const kenar: TestProjectInlineConfiguration = {
  // Kenar testleri: gerçek Workers çalışma zamanı (yerel workerd), ağ yok.
  extends: false,
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      miniflare: { bindings: { ENVIRONMENT: "test" } },
    }),
  ],
  test: {
    name: "kenar",
    include: ["worker/**/*.test.ts"],
    // worker/core/ saf birim testleridir (yukarıdaki proje); kenar testleri çekirdeğin dışındadır.
    exclude: ["worker/core/**"],
  },
};

const seo: TestProjectInlineConfiguration = {
  // Derlenmiş site (dist/) üzerinde SEO denetimi; `npm run build` sonrası koşar.
  extends: false,
  test: {
    name: "seo",
    environment: "node",
    // Yayın ayarı açıksa kapalı hâl testlerden önce bir kez derlenir.
    globalSetup: ["tests/obur-hal.ts"],
    include: ["tests/seo/**/*.test.ts"],
  },
};

export default defineConfig({
  test: {
    coverage: {
      provider: "istanbul",
      include: ["worker/core/**/*.ts", "src/demo/cekirdek/**/*.ts"],
      exclude: ["**/*.test.ts"],
      reporter: ["text", "json-summary"],
      // Saf çekirdekte kapsama eşiği; düşürmek yasak (docs/MIMARI.md).
      thresholds: {
        lines: 80,
        statements: 80,
        branches: 80,
        functions: 80,
      },
    },
    projects: mutasyon ? [birim] : [birim, kenar, seo],
  },
});
