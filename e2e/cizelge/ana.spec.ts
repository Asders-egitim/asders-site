// Ana sayfa akışları: ilk ekran ölçüsü, Mac ve dokunmatik görünümü, sorular, betiksiz hâl. İndirme
// düğmesi surum.json'a bağlıdır: sürüm boşken "gelecek" satırı, doluyken düğme sınanır.
import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

const surum = JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string };
const yayimda = surum.surum !== "";

const SORULAR = [
  "Bütün dersler kendiliğinden yerleşir mi?",
  "İki kişi aynı programı nasıl kullanır?",
];

const acan = (page: Page) => page.locator("main").getByRole("link", { name: "Tarayıcıda aç" });
const gonder = (page: Page) =>
  page.locator("main").getByRole("button", { name: "Bağlantıyı kendinize gönderin" });
const windows = (page: Page) =>
  page.locator("main").getByRole("link", { name: "Windows için indir" });
const bekliyor = (page: Page) =>
  page.locator("main").getByRole("link", { name: /^Bilgisayara kurulan sürüm .* ile gelecek\.$/ });
/** Sürüm yazılıysa düğme, değilse yerine İndir sayfasının başına giden satır. */
async function indirmeGorunumu(page: Page): Promise<void> {
  await expect(windows(page)).toHaveCount(yayimda ? 1 : 0);
  await expect(bekliyor(page)).toHaveCount(yayimda ? 0 : 1);
  if (yayimda) {
    await expect(windows(page)).toHaveAttribute("href", "/tr/cizelge/indir/#windows");
  } else {
    await expect(bekliyor(page)).toHaveAttribute("href", "/tr/cizelge/indir/");
  }
}
const altKenar = (page: Page, secici: string) =>
  page
    .locator(secici)
    .first()
    .evaluate((e) => e.getBoundingClientRect().bottom + window.scrollY);

test.describe("geniş ekran", () => {
  test.use({ viewport: { width: 1366, height: 768 } });

  test("örnek kartının başlığı ve Programı diz düğmesi kaydırmadan görünür", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const dugme = page.locator("[data-demo] [data-dugme]");
    await expect(dugme).toHaveText("Programı diz");
    await page.evaluate(() => document.fonts.ready);
    const alt = await dugme.evaluate((e) => e.getBoundingClientRect().bottom);
    expect(alt).toBeLessThan(700);
    await expect(page.locator("[data-demo] h2")).toBeInViewport({ ratio: 1 });
  });

  test("Windows görünümü: sürüme göre düğme ya da gelecek satırı; Mac ve gönderme düğmesi yok", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await indirmeGorunumu(page);
    // İlk ekran, örneğin altı, özelliklerin sonu, kapanış.
    await expect(acan(page)).toHaveCount(4);
    await expect(gonder(page)).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Mac için bilgi" })).toHaveCount(0);
  });

  test("deneme ve ücret cümlesi ilk düğmeden önce; ızgaranın gün başlıkları ilk ekranda", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("[data-guven]")).toContainText(
      "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar",
    );
    await expect(page.locator(".ana-sonra")).toContainText("örneğe bakmak denemeyi başlatmaz");
    const dugmeUstu = await acan(page)
      .first()
      .evaluate((e) => e.getBoundingClientRect().top);
    expect(await altKenar(page, "[data-guven]")).toBeLessThanOrEqual(dugmeUstu);
    expect(await altKenar(page, "[data-demo] thead th")).toBeLessThan(768);
  });

  test("bütün bölüm başlıkları aynı sol kenardan başlar", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    // Her bölümün ilk başlığı; yan sütundaki ikinci başlıklar kendi sütununda durur.
    const kenarlar = await page.locator("main > section").evaluateAll((b) =>
      b.map((bolum) => {
        const h = bolum.querySelector("h1, h2:not(.demo-baslik, .sahne-telefon-baslik)");
        const alan = document.createRange();
        alan.selectNodeContents(h as Element);
        return Math.round(alan.getBoundingClientRect().left);
      }),
    );
    expect(kenarlar.length).toBeGreaterThan(8);
    expect(new Set(kenarlar).size).toBe(1);
  });

  test("Kimlere uyar bağlantısı Yardım'ın kurum bölümüne gider; liste de oraya bağlanır", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.getByText("Grubu bölme ve seçmeli ders:")).toBeVisible();
    await expect(page.getByText("her grubunuz Çizelge’de bir sınıftır")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { name: "Bunlar gerekiyorsa size uygun değildir" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Çizelge kurumuma uyar mı/ })).toHaveAttribute(
      "href",
      "/tr/cizelge/yardim/#uyar-mi",
    );
    await page.getByRole("link", { name: "Kimlere uyar, kimlere uymaz?" }).click();
    await expect(page).toHaveURL("/tr/cizelge/yardim/#uyar-mi");
    await expect(page.getByRole("heading", { name: "Çizelge kurumuma uyar mı?" })).toBeInViewport();
  });

  test("süre bitince dosyanın yalnız bakmak için açıldığı ana sayfada bir kez yazar", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const metin = (await page.locator("main").textContent()) ?? "";
    expect(metin.match(/yalnız bakmak için açılır/g)).toHaveLength(1);
    expect(metin).not.toMatch(/yeniden açmak için|açamazsınız/);
    await expect(
      page.locator("main .as-yigin").filter({
        has: page.getByRole("heading", { level: 2, name: /^7 gün deneyin/ }),
      }),
    ).toContainText("yalnız bakmak için açılır");
  });

  test("örneğin altındaki çağrı hafta dizilince dolu olur", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const cagri = page.locator(".ana-sonra").getByRole("link", { name: "Tarayıcıda aç" });
    const zemin = () => cagri.evaluate((e) => getComputedStyle(e).backgroundColor);
    const once = await zemin();
    await page.locator("[data-demo] [data-dugme]").click();
    await expect.poll(zemin).not.toBe(once);
  });

  test("Mac'te indirme düğmesi yerine bilgi satırı gelir", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "platform", { get: () => "MacIntel" });
    });
    await page.goto("/tr/cizelge/");
    await expect(page.getByRole("link", { name: "Mac için bilgi" })).toHaveAttribute(
      "href",
      "/tr/cizelge/indir/#mac",
    );
    await expect(windows(page)).toHaveCount(0);
    await expect(bekliyor(page)).toHaveCount(0);
  });

  test("'siz gönder' en çok iki kez; sahne dışındaki bölümler 5.000 pikseli geçmez", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const metin = (await page.locator("main").textContent()) ?? "";
    expect((metin.match(/siz gönder/gi) ?? []).length).toBeLessThanOrEqual(2);
    const boy = await page
      .locator("main > section")
      .evaluateAll((b) => b.slice(1).reduce((t, s) => t + s.getBoundingClientRect().height, 0));
    expect(boy).toBeLessThanOrEqual(5000);
  });

  test("iki soru sırayla ve açılır; yanıt Yardım'dan gelir", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const sorular = page.locator(".as-sss summary");
    await expect(sorular).toHaveText(SORULAR);
    await sorular.first().click();
    await expect(page.locator(".as-sss details").first().locator("p")).toBeVisible();
  });
});

for (const [width, height] of [
  [390, 844],
  [360, 640],
] as const) {
  test.describe(`telefon ${width}x${height}`, () => {
    test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });

    test("ücret cümlesi ilk ekranda tam; örnek duyurusu büyük düğmeden önce", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("[data-guven]")).toBeInViewport({ ratio: 1 });
      const dugmeUstu = await gonder(page)
        .first()
        .evaluate((e) => e.getBoundingClientRect().top);
      expect(await altKenar(page, ".ana-yalniz-dokunma")).toBeLessThanOrEqual(dugmeUstu);
    });

    test("paylaşım da pano da yoksa adres yazıyla görünür", async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "share", { get: () => undefined });
        Object.defineProperty(navigator, "clipboard", { get: () => undefined });
      });
      await page.goto("/tr/cizelge/");
      await gonder(page).first().click();
      await expect(page.locator(".ana-ilk [data-onay]")).toContainText(
        "https://asders.net/tr/cizelge/",
      );
    });
  });
}

for (const [ad, viewport] of [
  ["telefon", { width: 390, height: 844 }],
  ["tablet", { width: 1024, height: 1366 }],
] as const) {
  test.describe(`dokunmatik ${ad}`, () => {
    test.use({ viewport, isMobile: true, hasTouch: true });

    test("örneğin aşağıda olduğu ilk ekranda söylenir ve oraya götürür", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      const bag = page.getByRole("link", { name: "Aşağıda bir örnek hafta var; dokunup deneyin." });
      await expect(bag).toBeInViewport();
      await bag.click();
      await expect(page.locator("[data-demo] h2")).toBeInViewport();
    });

    test("Tarayıcıda aç yerine gönderme düğmesi; indirme düğmesi yok", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await expect(gonder(page)).toHaveCount(4);
      await expect(acan(page)).toHaveCount(0);
      await expect(windows(page)).toHaveCount(0);
      await expect(bekliyor(page)).toHaveCount(0);
      await expect(page.locator("header").getByRole("link", { name: "Tarayıcıda aç" })).toHaveCount(
        0,
      );
    });
  });
}

test.describe("JS kapalı", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("varsayılan Windows görünümü kalır; sorular açılır", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await indirmeGorunumu(page);
    await expect(acan(page)).toHaveCount(4);
    await page.locator(".as-sss summary").first().click();
    await expect(page.locator(".as-sss details").first().locator("p")).toBeVisible();
  });
});
