// Erişilebilirlik (axe, WCAG 2.x A/AA), telefonda yana kayma ve CSP: gezintide ve alt bilgide bulunan her
// sayfa ile 404 taranır.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const SAYFALAR = ["/tr/", "/tr/iletisim/", "/tr/kunye/", "/tr/gizlilik/", "/tr/tarz/", "/tr/yok/"];

test("gezintideki ve alt bilgideki her site içi sayfa listede", async ({ page }) => {
  await page.goto("/tr/");
  const baglar = await page
    .locator("header a, footer a")
    .evaluateAll((a) => a.map((e) => e.getAttribute("href") ?? ""));
  for (const bag of baglar.filter((h) => h.startsWith("/"))) {
    expect(SAYFALAR).toContain(bag.split("#")[0]);
  }
});

for (const yol of SAYFALAR) {
  test(`${yol}: axe ihlali yok, telefonda yana kaymıyor`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(yol);
    const sonuc = await new AxeBuilder({ page }).withTags(ETIKETLER).analyze();
    expect(sonuc.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    );
  });
}

test("güvenlik başlıkları sayfada gelir, çerez yok ve CSP ihlali olmaz", async ({ page }) => {
  const ihlaller: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) ihlaller.push(m.text());
  });
  for (const yol of ["/tr/", "/tr/tarz/", "/tr/iletisim/"]) {
    // Turnstile betiği ağa bağlıdır: yükleme beklenmez; CSP ihlalleri ayrıştırma sırasında raporlanır.
    const yanit = await page.goto(yol, { waitUntil: "domcontentloaded" });
    const basliklar = yanit?.headers() ?? {};
    expect(basliklar["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(basliklar["x-content-type-options"]).toBe("nosniff");
    expect(basliklar["set-cookie"]).toBeUndefined();
  }
  expect(ihlaller).toEqual([]);
  expect(await page.context().cookies()).toEqual([]);
});
