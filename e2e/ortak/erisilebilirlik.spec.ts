// Türkçe sayfalar; İngilizce ve Almancası e2e/kapali/diller.spec.ts'te. Erişilebilirlik (axe, WCAG 2.x A/AA) 1366 ve 390 genişlikte, yana kayma, 44 px dokunma hedefi, CSP.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const SAYFALAR = [
  "/tr/",
  "/tr/cizelge/",
  "/tr/iletisim/",
  "/tr/kunye/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/tarz/",
  "/tr/yok/",
];
/** 683: 1366 genişlikte %200 yakınlaştırma. */
const GENISLIKLER = [1366, 683, 390];

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

/** Ürün açıkken gezintinin ve alt bilginin götürdüğü ürün ve rehber sayfaları. */
const URUN = ["ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"]
  .map((y) => `/tr/cizelge/${y}`)
  .concat("/tr/rehber/");

test("gezintideki ve alt bilgideki her site içi sayfa listede; tarz bağlantısı yok", async ({
  page,
}) => {
  const beklenen = test.info().project.name === "acik" ? [...SAYFALAR, ...URUN] : SAYFALAR;
  await page.goto("/tr/");
  const baglar = await page
    .locator("header a:not([hreflang]), footer a:not([hreflang])")
    .evaluateAll((a) => a.map((e) => e.getAttribute("href") ?? ""));
  for (const bag of baglar.filter((h) => h.startsWith("/"))) {
    expect(beklenen).toContain(bag.split("#")[0]);
    expect(bag).not.toContain("tarz");
  }
});

for (const yol of SAYFALAR) {
  for (const genislik of GENISLIKLER) {
    test(`${yol} ${genislik}: axe ihlali yok, yana kaymıyor, hedefler 44 px`, async ({ page }) => {
      await page.setViewportSize({ width: genislik, height: 844 });
      // Stil dosyaları yüklenmeden ölçülürse axe, biçimsiz bağlantı renginden düğme rengine geçişin ortasındaki
      // kareyi görür; o yüzden "load" beklenir.
      await page.goto(yol);
      // Robot denetimi forma girince istenir; engelli olduğu için uyarılı hâl taranır.
      if (yol === "/tr/iletisim/") {
        await page.locator("#iletisim-ad").focus();
        await expect(page.locator("[data-yedek-uyari]")).toBeVisible();
      }
      const sonuc = await new AxeBuilder({ page }).withTags(ETIKETLER).analyze();
      expect(sonuc.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        genislik,
      );
      const kucukler = await page
        .locator("a:not(.as-atla), button, input:not([type=hidden]), textarea")
        .evaluateAll((ogeler) =>
          ogeler
            .map((o) => ({ ad: o.textContent?.trim() || o.id, k: o.getBoundingClientRect() }))
            .filter((o) => o.k.width > 0 && (o.k.height < 43.5 || o.k.width < 43.5))
            .map((o) => `${o.ad} ${Math.round(o.k.width)}x${Math.round(o.k.height)}`),
        );
      expect(kucukler).toEqual([]);
    });
  }
}

test("güvenlik başlıkları sayfada gelir, çerez yok ve CSP ihlali olmaz", async ({ page }) => {
  const ihlaller: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) ihlaller.push(m.text());
  });
  const urun = test.info().project.name === "acik" ? ["/tr/cizelge/lisans/"] : [];
  for (const yol of ["/tr/", "/tr/cizelge/", "/tr/tarz/", "/tr/iletisim/", ...urun]) {
    const yanit = await page.goto(yol, { waitUntil: "domcontentloaded" });
    const basliklar = yanit?.headers() ?? {};
    expect(basliklar["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(basliklar["x-content-type-options"]).toBe("nosniff");
    expect(basliklar["set-cookie"]).toBeUndefined();
  }
  expect(ihlaller).toEqual([]);
  expect(await page.context().cookies()).toEqual([]);
});

test("simgeler 200 döner; özetli dosyalar bir yıl önbelleklenir", async ({ page, request }) => {
  for (const yol of ["/favicon.ico", "/favicon.svg", "/apple-touch-icon.png"]) {
    expect((await request.get(yol)).status(), yol).toBe(200);
  }
  await page.goto("/tr/");
  const stil = await page.locator('link[rel="stylesheet"][href^="/_astro/"]').first();
  const yanit = await request.get((await stil.getAttribute("href")) ?? "");
  expect(yanit.headers()["cache-control"]).toBe("public, max-age=31536000, immutable");
});
