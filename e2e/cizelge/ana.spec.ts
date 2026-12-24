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
test.describe("geniş ekran", () => {
  test.use({ viewport: { width: 1366, height: 768 } });

  test("Windows görünümü: sürüme göre düğme ya da gelecek satırı; Mac ve gönderme düğmesi yok", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await indirmeGorunumu(page);
    // İlk ekran ve örneğin altı; öbürleri sayfanın gerisinde.
    await expect(
      page.locator(".ana-ilk").getByRole("link", { name: "Tarayıcıda aç" }),
    ).toBeVisible();
    await expect(
      page.locator(".ozet-kendi").getByRole("link", { name: "Tarayıcıda aç" }),
    ).toBeVisible();
    await expect(gonder(page)).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Mac için bilgi" })).toHaveCount(0);
  });

  test("ilk ekranda kısa deneme satırı ve fiyat bağlantısı; tam koşul örneğin altındaki özet şeridinde", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const satir = page.locator("[data-guven]");
    await expect(satir).toHaveText(
      "Uygulama bu pencerede açılır; kendi bilgilerinizi girmedikçe 7 gün başlamaz. Sonrası yıllık, ücretli lisans. Fiyat ve lisans",
      { useInnerText: true },
    );
    // Aynı eylem ilk ekranda bir kez durur.
    await expect(page.locator("header .as-ustbilgi__eylem")).toBeHidden();
    await expect(satir.getByRole("link")).toHaveAttribute("href", "/tr/cizelge/lisans/");
    const kutular = page.locator(".ozet-kutular > li");
    await expect(kutular).toHaveCount(3);
    await expect(kutular.nth(0)).toContainText("size uygun değildir");
    await expect(kutular.nth(1)).toContainText("bize gelmez");
    await expect(kutular.nth(2)).toContainText(
      "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar",
    );
    await expect(kutular.getByRole("link")).toHaveCount(3);
    await expect(page.locator(".ozet-olcek")).toContainText(
      "Bu örnek üç sınıf. ASDers Çizelge bütün sınıfları ve öğretmenleri birlikte dizer",
    );
    await expect(page.locator(".ozet-kendi")).toContainText("örneğe bakmak denemeyi başlatmaz");
  });

  test("bütün bölüm başlıkları aynı sol kenardan başlar", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    // İlk ekran sahnenin kabındadır (sahne.spec.ts). Gövdede her bölümün ilk başlığı tek hizada;
    // yan sütundaki ikinci başlıklar kendi sütununda durur.
    const kenarlar = await page.locator("main > section:not(.ana-masa)").evaluateAll((b) =>
      b.map((bolum) => {
        const h = bolum.querySelector("h2");
        const alan = document.createRange();
        alan.selectNodeContents(h as Element);
        return Math.round(alan.getBoundingClientRect().left);
      }),
    );
    expect(kenarlar.length).toBeGreaterThanOrEqual(8);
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
    const cagri = page.locator(".ozet-kendi").getByRole("link", { name: "Tarayıcıda aç" });
    const zemin = () => cagri.evaluate((e) => getComputedStyle(e).backgroundColor);
    const once = await zemin();
    await page.locator("[data-dugme]").click();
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

    test("başlık ve ücret cümlesi ilk ekranda tam", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".ana-ilk h1")).toBeInViewport({ ratio: 1 });
      await expect(page.locator("[data-guven]")).toBeInViewport({ ratio: 1 });
    });

    test("paylaşım penceresi yoksa üç yol ve elle yazılacak adres görünür", async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "share", { get: () => undefined });
      });
      await page.goto("/tr/cizelge/");
      const kutu = page.locator(".ana-ilk [data-gonder]");
      await expect(kutu).toContainText("ya da bilgisayarınızda asders.net/tr/cizelge yazın");
      await gonder(page).first().click();
      const yollar = kutu.getByRole("group", { name: "Gönderme yolu" });
      await expect(yollar).toBeVisible();
      await expect(yollar.getByRole("link", { name: "WhatsApp’la gönder" })).toBeVisible();
      await expect(yollar.getByRole("link", { name: "E-postayla gönder" })).toBeVisible();
      await expect(yollar.getByRole("button", { name: "Bağlantıyı kopyala" })).toBeVisible();
    });
  });
}

for (const [ad, viewport] of [
  ["telefon", { width: 390, height: 844 }],
  ["tablet", { width: 1024, height: 1366 }],
] as const) {
  test.describe(`dokunmatik ${ad}`, () => {
    test.use({ viewport, isMobile: true, hasTouch: true });

    test("Tarayıcıda aç yerine gönderme düğmesi; indirme düğmesi yok", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      for (const yer of [".ana-ilk", ".ozet-kendi"]) {
        await expect(
          page.locator(yer).getByRole("button", { name: "Bağlantıyı kendinize gönderin" }),
        ).toBeVisible();
      }
      await expect(acan(page)).toHaveCount(0);
      await expect(windows(page)).toHaveCount(0);
      await expect(bekliyor(page)).toHaveCount(0);
      await expect(page.locator("header").getByRole("link", { name: "Tarayıcıda aç" })).toHaveCount(
        0,
      );
    });
  });
}

for (const [width, height] of [
  [820, 1180],
  [1024, 1366],
  [1366, 1024],
] as const) {
  test.describe(`dokunmatik ${width}`, () => {
    test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });

    test("'kendi sınıflarınızla deneyin' tek sütundur, yazısı sıkışmaz", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      const kutu = page.locator(".ozet-kendi");
      const olcu = await kutu.evaluate((k) =>
        [...k.children]
          .map((o) => o.getBoundingClientRect())
          .filter((r) => r.height > 0)
          .map((r) => ({ en: r.width, ust: r.top, alt: r.bottom })),
      );
      expect(olcu.length).toBeGreaterThanOrEqual(3);
      expect(olcu[0]?.en).toBeGreaterThan(280);
      expect(olcu[1]?.en).toBeGreaterThan(280);
      for (const [i, o] of olcu.entries()) {
        if (i > 0) expect(o.ust).toBeGreaterThanOrEqual(olcu[i - 1]?.alt ?? 0);
      }
    });
  });
}

test.describe("JS kapalı", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("varsayılan Windows görünümü kalır; sorular açılır", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await indirmeGorunumu(page);
    await expect(acan(page).first()).toBeVisible();
    await page.locator(".as-sss summary").first().click();
    await expect(page.locator(".as-sss details").first().locator("p")).toBeVisible();
  });
});
