// Cihaz sahnesi (ADR 0020), ana sayfada ve Çizelge sayfasında: üç cihaz, dokununca öndekinde uygulama açılır; açılmazsa
// görüntü kalır ve söylenir; sahne ekrandan çıkınca ve görünüm değişince uygulama geri çekilir.
import { expect, test } from "@playwright/test";
import { ac, axe, cihaz, cihazSec, gosterimiKoy, ihlaller } from "../gosterim";

test.use({ reducedMotion: "reduce" });

const YOLLAR = ["/tr/", "/tr/cizelge/"];
const SOZ = {
  tr: { dene: "Canlı deneyin", adlar: ["Bilgisayar", "Tablet", "Telefon"] },
  en: { dene: "Try it live", adlar: ["Computer", "Tablet", "Phone"] },
  de: { dene: "Live ausprobieren", adlar: ["Computer", "Tablet", "Smartphone"] },
} as const;

for (const yol of YOLLAR) {
  test(`${yol}: dokunmadan dışarıya istek gitmez; dokununca uygulama açılır, odak içine geçer`, async ({
    page,
  }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await ac(page, yol);
    await cihaz(page, "ekran").scrollIntoViewIfNeeded();
    expect(istenen).toEqual([]);
    await cihaz(page, "ekran").locator("[data-cihaz-ac]").click();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen).toHaveLength(1);
    expect(istenen[0]).toContain("gosterim.asders.net");
    await expect(cihaz(page, "ekran").locator("iframe")).toBeFocused();
    expect(await ihlaller(page)).toEqual([]);
  });

  test(`${yol}: seçilen cihaz öne gelir; yandaki cihaza tıklamak da öne alır`, async ({ page }) => {
    await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await ac(page, yol);
    await cihazSec(page, "tablet").click();
    await expect(cihaz(page, "tablet")).toHaveAttribute("data-yer", "orta");
    await expect(cihazSec(page, "tablet")).toHaveAttribute("aria-pressed", "true");
    await expect(cihazSec(page, "ekran")).toHaveAttribute("aria-pressed", "false");
    await cihaz(page, "telefon").click();
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-yer", "orta");
    await axe(page, "telefon önde");
    await cihaz(page, "telefon").locator("[data-cihaz-ac]").click();
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-canli", "");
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
      await cihaz(page, "telefon").locator("[data-cihaz-ac]").click();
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
    await perde.click();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen[0]).toContain(`dil=${dil}`);
  });
}

test("sahne ekrandan çıkınca perde geri gelir; görünüm değişince uygulama yeniden yüklenir", async ({
  page,
}) => {
  const istenen = await gosterimiKoy(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await ekran.locator("[data-cihaz-ac]").click();
  await expect(ekran).toHaveAttribute("data-canli", "");
  await page.evaluate(() => scrollTo(0, 99_999));
  await expect(ekran).not.toHaveAttribute("data-canli");
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("header").getByRole("button", { name: "Koyu renk" }).click();
  await expect(ekran.locator("iframe")).toHaveCount(0);
  await expect(ekran.locator(".cihaz__resim--koyu")).toBeVisible();
  await expect(ekran.locator(".cihaz__resim--acik")).toBeHidden();
  await ekran.locator("[data-cihaz-ac]").click();
  await expect(ekran).toHaveAttribute("data-canli", "");
  expect(new Set(istenen).size).toBe(2);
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
