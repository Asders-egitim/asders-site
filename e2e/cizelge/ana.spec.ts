// Ana sayfa akışları: ilk ekran ölçüsü, Mac ve dokunmatik görünümü, sorular, betiksiz hâl. İndirme
// düğmesi surum.json'a bağlıdır: sürüm boşken "gelecek" satırı, doluyken düğme sınanır.
import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

const surum = JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string };
const yayimda = surum.surum !== "";

const SORULAR = [
  "Bütün dersler kendiliğinden yerleşir mi?",
  "İki şubemiz var, uyar mı?",
  "Lisans kaç para, nasıl ödenir?",
  "İki kişi aynı programı nasıl kullanır?",
];

const acan = (page: Page) => page.locator("main").getByRole("link", { name: "Tarayıcıda aç" });
const gonder = (page: Page) =>
  page.locator("main").getByRole("button", { name: "Bağlantıyı kendinize gönderin" });
const windows = (page: Page) =>
  page.locator("main").getByRole("link", { name: "Windows için indir" });
const bekliyor = (page: Page) =>
  page.locator("main").getByRole("link", { name: /bilgisayara kurulan sürüm .* ile gelecek\.$/ });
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
    // İlk ekran ve üç adımın altı; öbürleri sayfanın gerisinde.
    await expect(
      page.locator(".ana-ilk").getByRole("link", { name: "Tarayıcıda aç" }),
    ).toBeVisible();
    await expect(
      page.locator(".ana-adimlar").getByRole("link", { name: "Tarayıcıda aç" }),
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
      "7 gün deneme, bilgilerinizi girince başlar; sonrası ücretli. Lisans ve ücret",
      { useInnerText: true },
    );
    // Aynı eylem ilk ekranda bir kez durur.
    await expect(page.locator("header .as-ustbilgi__eylem")).toBeHidden();
    await expect(satir.getByRole("link")).toHaveAttribute("href", "/tr/cizelge/lisans/");
    const kutular = page.locator(".ozet-kutular > li");
    await expect(kutular).toHaveCount(3);
    await expect(kutular.nth(0)).toContainText("okullar da kullanabilir");
    await expect(kutular.nth(1)).toContainText("bize gelmez");
    await expect(kutular.nth(2)).toContainText(
      "7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar",
    );
    await expect(kutular.getByRole("link")).toHaveCount(4);
  });

  test("Kurumunuza göre: altı kısa yanıt, her biri Yardım'daki açık yanıtına gider", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const satirlar = page.locator(".ozet-kurum li");
    await expect(satirlar).toHaveCount(6);
    await expect(satirlar.nth(1)).toContainText("40 öğretmen, 24 sınıf ve 864 ders saati");
    // Ölçümün dipnotu ölçümün yanındadır.
    await expect(satirlar.nth(1)).toContainText("Örnek bir kurumun bilgileriyle ölçtük.");
    await expect(page.locator(".ozet-kurum")).not.toContainText("5.0");
    const adresler = await satirlar
      .getByRole("link")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href") ?? ""));
    expect(adresler).toHaveLength(6);
    for (const adres of adresler) {
      await page.goto(adres);
      const kutu = page.locator(`details:has(> [id="${adres.split("#")[1]}"])`);
      await expect(kutu, adres).toHaveAttribute("open", "");
    }
  });

  for (const en of Array.from({ length: 11 }, (_, n) => 1280 + n * 64)) {
    test(`${en} px: bölüm başlıkları bölünmez ve hiçbir yazıya binmez`, async ({ page }) => {
      await page.setViewportSize({ width: en, height: 900 });
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      const kusurlar = await page.locator("main > section, .ozet").evaluateAll((bolumler) =>
        bolumler.flatMap((b) => {
          const yazilar = [...b.querySelectorAll("h2, h3, p, li, summary, a.as-dugme")].filter(
            (e) =>
              e.getClientRects().length > 0 &&
              !e.closest(".as-gorunmez, .cz, dialog, .sahne, details:not([open]) > :not(summary)"),
          );
          return [...b.querySelectorAll("h2, h3")]
            .filter((h) => yazilar.includes(h))
            .flatMap((h) => {
              const k = h.getBoundingClientRect();
              const binen = yazilar.filter((y) => {
                if (y === h || y.contains(h) || h.contains(y)) return false;
                const o = y.getBoundingClientRect();
                return (
                  Math.min(k.right, o.right) - Math.max(k.left, o.left) > 1 &&
                  Math.min(k.bottom, o.bottom) - Math.max(k.top, o.top) > 1
                );
              });
              const ad = h.textContent?.trim() ?? "";
              return [
                ...(h.getClientRects().length > 1 ? [`bölünmüş: ${ad}`] : []),
                ...binen.map((y) => `${ad} / ${y.textContent?.slice(0, 30)}`),
              ];
            });
        }),
      );
      expect(kusurlar).toEqual([]);
    });
  }

  for (const en of [1366, 1440, 1536, 1920]) {
    test(`${en} px: kutular, çizgiler ve kâğıtlar aynı üç kenardan başlar`, async ({ page }) => {
      await page.setViewportSize({ width: en, height: 900 });
      await page.goto("/tr/cizelge/");
      const sollar = (secici: string) =>
        page
          .locator(secici)
          .evaluateAll((o) => [
            ...new Set(o.map((e) => Math.round(e.getBoundingClientRect().left))),
          ]);
      const kenarlar = await sollar(".ozet-kutular > li");
      expect(kenarlar).toHaveLength(3);
      for (const secici of [
        ".ozet-kurum li",
        ".ana-adimlar .as-adimlar > li",
        ".ana-once > p",
        ".ana-gun > *",
        ".ana-cikti",
        ".ana-sinirlar > *",
        ".ana-sorular-kap > *",
      ]) {
        for (const x of await sollar(`${secici}:visible`)) {
          const yakin = kenarlar.some((k) => Math.abs(k - x) <= 1);
          expect(yakin, `${secici} ${x} / ${kenarlar}`).toBe(true);
        }
      }
    });
  }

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
    expect(kenarlar.length).toBeGreaterThanOrEqual(6);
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

  test("her konu bir kez: deneme ve ücret özet kutusunda, 7.0 notu tek, basım ölçüsü yok", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    const metin = ((await page.locator("main").textContent()) ?? "").replace(/\u00a0/g, " ");
    expect(metin.match(/7 günlük deneme/g)).toHaveLength(1);
    expect(metin.match(/programınız silinmez/g)).toHaveLength(1);
    expect(metin.match(/7\.0/g) ?? []).toHaveLength(yayimda ? 0 : 1);
    expect(metin).not.toMatch(/punto|yazıcıda|Fiyat için yazın/);
  });

  test("öğretmenin gelemediği saat: ürün sayfasından Müsaitlik bölümüne görünür bağlantı", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await page.getByRole("link", { name: "“Müsaitlik” tablosunu görün" }).click();
    await expect(page).toHaveURL("/tr/cizelge/ozellikler/#musaitlik");
    await expect(page.locator("#musaitlik h2")).toBeInViewport();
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

  test("'siz gönder' en çok iki kez; sayfa 5.800 pikseli geçmez", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const metin = (await page.locator("main").textContent()) ?? "";
    expect((metin.match(/siz gönder/gi) ?? []).length).toBeLessThanOrEqual(2);
    const boy = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(boy).toBeLessThanOrEqual(5800);
  });

  test("dört soru sırayla ve açılır; yanıt Yardım'dan gelir", async ({ page }) => {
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
      // Sayfada en çok iki kez: ilk ekran ve kapanış.
      await expect(gonder(page)).toHaveCount(2);
      for (const yer of [".ana-ilk", ".kapanis"]) {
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

test.describe("telefonda uzunluk", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("sayfa 8.500 pikseli geçmez; giden ileti ne işe yaradığını söyler", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(
      8500,
    );
    await expect(page.locator(".ana-ilk [data-gonder]")).toHaveAttribute(
      "data-metin",
      "ASDers Çizelge haftalık ders programını dizer; öğretmenin gelemediği saate ders koymaz. 7 gün denenir. Bilgisayarda açın: https://asders.net/tr/cizelge/",
    );
  });
});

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
