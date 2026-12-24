// Koyu görünüm (@asders/tarz 0.4.0): site açık açılır, seçim hatırlanır, betik yoksa düğme görünmez, kâğıt açık
// kalır; her sayfada axe ihlali yok ve metin karşıtlığı 7:1. İki hâlde de koşar; ürün sayfaları açık hâlde.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const ORTAK = ["/tr/", "/tr/iletisim/", "/tr/kunye/", "/tr/gizlilik/", "/tr/tarz/", "/tr/yok/"];
const URUN = [
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/rehber/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
];
const acikHal = () => test.info().project.name === "acik";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const kok = (page: Page) => page.locator("html");
const koyuSecili = (page: Page) =>
  page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
const renk = (page: Page, secici: string, ozellik: "color" | "backgroundColor") =>
  page
    .locator(secici)
    .first()
    .evaluate((e, o) => getComputedStyle(e)[o], ozellik);

test.describe("makine koyu isterken", () => {
  test.use({ colorScheme: "dark", viewport: { width: 1366, height: 768 } });

  test("site açık açılır; 'Koyu renk' seçimi yeniden yüklemede ve başka sayfada korunur", async ({
    page,
  }) => {
    const ihlaller: string[] = [];
    page.on("console", (m) => {
      if (/Content Security Policy/i.test(m.text())) ihlaller.push(m.text());
    });
    await page.goto("/tr/");
    await expect(kok(page)).not.toHaveAttribute("data-tema", "koyu");
    const acikZemin = await renk(page, "body > header .as-ustbilgi", "backgroundColor");
    // Üstte yalnız simge: adı sabit, durumu `aria-pressed`. Altta yazılı ikili; ikisi eşzamanlıdır.
    const ust = page.locator("body > header").getByRole("button", { name: "Koyu renk" });
    const alt = page.locator("body > footer [data-tema-dugmesi]");
    await expect(ust).toHaveCount(1);
    await expect(ust).toHaveText("");
    await expect(ust).toHaveAttribute("title", "Koyu renk");
    await expect(ust).toHaveAttribute("aria-pressed", "false");
    await ust.click();
    await expect(kok(page)).toHaveAttribute("data-tema", "koyu");
    await expect(ust).toHaveAttribute("aria-pressed", "true");
    await expect(alt.getByRole("button", { name: "Koyu renk" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect
      .poll(() => renk(page, "body > header .as-ustbilgi", "backgroundColor"))
      .not.toBe(acikZemin);
    await expect(page.locator('meta[name="theme-color"]')).not.toHaveAttribute(
      "content",
      "#f3f6fb",
    );
    await page.reload();
    await expect(kok(page)).toHaveAttribute("data-tema", "koyu");
    await page.goto("/tr/iletisim/");
    await expect(kok(page)).toHaveAttribute("data-tema", "koyu");
    await alt.getByRole("button", { name: "Açık renk" }).click();
    await expect(ust).toHaveAttribute("aria-pressed", "false");
    await page.reload();
    await expect(kok(page)).not.toHaveAttribute("data-tema", "koyu");
    expect(ihlaller).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test("yazdırırken koyu seçim olsa da sayfa açık renktir", async ({ page }) => {
    await koyuSecili(page);
    await page.goto("/tr/gizlilik/");
    const metin = () => renk(page, "main h1", "color");
    await expect.poll(metin).toBe("rgb(227, 232, 242)");
    await page.emulateMedia({ media: "print" });
    await expect.poll(metin).toBe("rgb(19, 26, 37)");
  });
});

test.describe("telefon", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("üst bilgideki simge 44 px", async ({ page }) => {
    await page.goto("/tr/");
    const dugme = page.locator("body > header").getByRole("button", { name: "Koyu renk" });
    await expect(dugme).toHaveCount(1);
    expect((await dugme.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await dugme.tap();
    await expect(kok(page)).toHaveAttribute("data-tema", "koyu");
    await expect(dugme).toHaveAttribute("aria-pressed", "true");
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("tema düğmeleri hiç görünmez", async ({ page }) => {
    await page.goto("/tr/");
    const dugmeler = page.locator("[data-tema-dugmesi], [data-tema-cevir]");
    await expect(dugmeler).toHaveCount(2);
    for (const kutu of await dugmeler.all()) {
      await expect(kutu).toBeHidden();
    }
  });
});

test("koyu görünümde kâğıt çerçevesi kâğıt kalır, ekranın koyusu görünür, PDF yumuşar", async ({
  page,
}) => {
  test.skip(!acikHal(), "ürün görüntüleri yalnız ürün açıkken");
  await koyuSecili(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tr/cizelge/");
  // Kâğıdın zemini açık renk kalır (kırmızı bileşeni yüksek).
  const zemin = await renk(page, "main .as-aygit--kagit > .as-aygit__govde", "backgroundColor");
  expect(Number((zemin.match(/\d+/g) ?? ["0"])[0])).toBeGreaterThan(200);
  // Uygulama ekranının koyu görüntüsü kısılmaz; koyusu olmayan PDF kâğıdın yumuşak beyazını alır.
  const ekran = page.locator("main .as-aygit--ekran picture.resim-koyu img:visible").first();
  await expect(ekran).toHaveCSS("opacity", "1");
  const pdf = page.locator(".ana-adimlar .as-aygit--kagit picture:not([class]) img");
  await expect(pdf).toHaveCount(1);
  await expect(pdf).toHaveCSS("mix-blend-mode", "multiply");
});

for (const [ekran, boyut] of [
  ["1366", { width: 1366, height: 768 }],
  ["390", { width: 390, height: 844 }],
] as const) {
  for (const yol of [...ORTAK, ...URUN]) {
    test(`koyu ${ekran} ${yol}: axe ihlali yok, metin 7:1`, async ({ page }) => {
      test.skip(URUN.includes(yol) && !acikHal(), "ürün sayfaları kapalı hâlde yok");
      await koyuSecili(page);
      await page.setViewportSize(boyut);
      await page.goto(yol);
      await expect(kok(page)).toHaveAttribute("data-tema", "koyu");
      const tara = () => new AxeBuilder({ page }).exclude(".cf-turnstile");
      const genel = await tara().withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(genel.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
      const yedi = await tara().withRules(["color-contrast-enhanced"]).analyze();
      expect(yedi.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
    });
  }
}

test("koyu görünümde form hataları da okunur", async ({ page }) => {
  await koyuSecili(page);
  await page.unroute("https://challenges.cloudflare.com/**");
  await page.route("https://challenges.cloudflare.com/**", (yol) =>
    yol.fulfill({ contentType: "text/javascript", body: "window.turnstile = { reset() {} };" }),
  );
  await page.goto("/tr/iletisim/");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#iletisim-ad")).toHaveAttribute("aria-invalid", "true");
  const sonuc = await new AxeBuilder({ page })
    .exclude(".cf-turnstile")
    .withRules(["color-contrast-enhanced"])
    .analyze();
  expect(sonuc.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" ")))).toEqual([]);
});
