// Cihaz sahnesi (ADR 0020), ana sayfada ve Çizelge sayfasında: üç cihaz, öndekinde uygulama kendiliğinden açılır (ADR 0023);
// açılmazsa görüntü kalır, düğmeyle denenince söylenir; görünüm değişince uygulama yeniden yüklenir.
import { expect, test } from "@playwright/test";
import { ac, axe, cihaz, cihazSec, gosterimiKoy, ihlaller, uygulamayaDokun } from "../gosterim";

test.use({ reducedMotion: "reduce" });

const YOLLAR = ["/tr/", "/tr/cizelge/"];
const SOZ = {
  tr: { dene: "Canlı deneyin", adlar: ["Bilgisayar", "Tablet", "Telefon"] },
  en: { dene: "Try it live", adlar: ["Computer", "Tablet", "Phone"] },
  de: { dene: "Live ausprobieren", adlar: ["Computer", "Tablet", "Smartphone"] },
} as const;

for (const yol of YOLLAR) {
  test(`${yol}: kıpırdamadan istek gitmez; fare oynayınca düğmesiz açılır, odağı çalmaz`, async ({
    page,
  }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 1400 });
    await ac(page, yol);
    await page.waitForTimeout(400);
    expect(istenen).toEqual([]);
    await page.mouse.move(300, 300);
    await cihaz(page, "ekran").scrollIntoViewIfNeeded();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen).toHaveLength(1);
    expect(istenen[0]).toContain("gosterim.asders.net");
    await expect(cihaz(page, "ekran").locator("iframe")).not.toBeFocused();
    // Kullanılmadan yandaki cihazlar yerinde kalır; uygulamadan "dokunuldu" gelince kenara çekilir.
    await expect(cihaz(page, "ekran")).not.toHaveAttribute("data-kullaniliyor");
    await uygulamayaDokun(page, "ekran");
    expect(await ihlaller(page)).toEqual([]);
  });

  test(`${yol}: seçilen cihaz öne gelir; yandaki cihaza tıklamak da öne alır; tablet kâğıtla açılır`, async ({
    page,
  }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await ac(page, yol);
    await cihazSec(page, "tablet").click();
    await expect(cihaz(page, "tablet")).toHaveAttribute("data-yer", "orta");
    await expect(cihazSec(page, "tablet")).toHaveAttribute("aria-pressed", "true");
    await expect(cihazSec(page, "ekran")).toHaveAttribute("aria-pressed", "false");
    await cihaz(page, "telefon").click();
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-yer", "orta");
    await axe(page, "telefon önde");
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-canli", "");
    await cihazSec(page, "tablet").click();
    await expect(cihaz(page, "tablet")).toHaveAttribute("data-canli", "");
    // Tablet kâğıtla, telefon Program'la açıldı.
    expect(istenen.filter((u) => u.includes("sayfa=kagit"))).toHaveLength(1);
    expect(istenen.some((u) => !u.includes("sayfa="))).toBe(true);
  });

  for (const width of [390, 320]) {
    test(`${yol} ${width}: yalnız telefon görünür, sayfa taşmaz`, async ({ page }) => {
      await gosterimiKoy(page);
      await page.setViewportSize({ width, height: 844 });
      await ac(page, yol);
      await expect(cihaz(page, "telefon")).toBeVisible();
      await expect(cihaz(page, "ekran")).toBeHidden();
      await expect(cihaz(page, "tablet")).toBeHidden();
      await expect(cihazSec(page, "tablet")).toBeHidden();
      await page.mouse.move(100, 300);
      await cihaz(page, "telefon").scrollIntoViewIfNeeded();
      await expect(cihaz(page, "telefon")).toHaveAttribute("data-canli", "");
      const k = await cihaz(page, "telefon").boundingBox();
      expect(k?.x ?? -1).toBeGreaterThanOrEqual(0);
      expect((k?.x ?? 0) + (k?.width ?? width)).toBeLessThanOrEqual(width);
    });
  }
}

for (const dil of ["tr", "en", "de"] as const) {
  test(`${dil}: sözler ve uygulamanın dili sayfanınki`, async ({ page }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1366, height: 900 });
    await ac(page, `/${dil}/cizelge/`);
    await expect(page.locator("[data-cihaz-sec]")).toHaveText([...SOZ[dil].adlar]);
    const perde = cihaz(page, "ekran").locator("[data-cihaz-ac]");
    await expect(perde).toHaveText(SOZ[dil].dene);
    await page.mouse.move(100, 300);
    await cihaz(page, "ekran").scrollIntoViewIfNeeded();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen[0]).toContain(`dil=${dil}`);
  });
}

test("sahne ekrandan çıkınca uygulama uyur; görünüm değişince uygulama o görünümle yeniden yüklenir", async ({
  page,
}) => {
  const istenen = await gosterimiKoy(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await uygulamayaDokun(page, "ekran");
  await page.evaluate(() => scrollTo(0, 99_999));
  await expect(ekran).not.toHaveAttribute("data-kullaniliyor");
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("header").getByRole("button", { name: "Koyu renk" }).click();
  await expect(ekran.locator('iframe[src*="tema=koyu"]')).toHaveCount(1);
  await expect(ekran.locator(".cihaz__resim--koyu")).toBeVisible();
  await expect(ekran.locator(".cihaz__resim--acik")).toBeHidden();
  await ekran.scrollIntoViewIfNeeded();
  await expect(ekran).toHaveAttribute("data-canli", "");
  expect(istenen.filter((u) => u.includes("tema=koyu"))).toHaveLength(1);
});

test("uygulama açılmazsa görüntü kalır ve yeniden denenebilir", async ({ page }) => {
  await page.clock.install();
  await gosterimiKoy(page, false);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await ekran.locator("[data-cihaz-ac]").click();
  await expect(ekran.locator("[data-soz]")).toHaveText("Açılıyor…");
  await page.clock.fastForward(13_000);
  await expect(ekran.locator("[data-soz]")).toHaveText("Şu an açılamadı. Yeniden deneyin.");
  await expect(ekran.locator("img:visible")).toHaveCount(1);
  await expect(ekran).not.toHaveAttribute("data-canli");
});

test("telefonda gizli cihazların görüntüsü inmez", async ({ page }) => {
  const inen: string[] = [];
  const hatalar: string[] = [];
  page.on("console", (m) => m.type() === "error" && hatalar.push(m.text()));
  page.on("request", (r) => {
    if (/\/(ekran|tablet|telefon)-tr-/.test(r.url())) inen.push(r.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tr/cizelge/", { waitUntil: "networkidle" });
  expect(inen.length).toBeGreaterThan(0);
  expect(inen.filter((u) => !u.includes("/telefon-"))).toEqual([]);
  expect(hatalar).toEqual([]);
});
