// Ürün ana sayfası (ADR 0015): kendi ilk ekranı (sahne değil uygulamanın ekranı), beş bölüm, tek eylem, dört kapalı soru,
// dokunmatik görünümü, betiksiz hâl. Sözcük ve boy
// sınırları e2e/ortak/sozcuk.spec.ts'tedir.
import { expect, type Page, test } from "@playwright/test";

const SORULAR = [
  "Öğretmenin günü değişti, baştan mı dizeceğim?",
  "Bütün dersler kendiliğinden dizilir mi?",
  "Deneme nasıl işliyor?",
  "Lisans kaç para, nasıl ödenir?",
];

const acan = (page: Page) => page.locator("main").getByRole("link", { name: "Tarayıcıda aç" });
const gonder = (page: Page) =>
  page.locator("main").getByRole("button", { name: "Bağlantıyı kendinize gönderin" });

test.describe("geniş ekran", () => {
  test.use({ viewport: { width: 1366, height: 768 } });

  test("beş bölüm sırayla; aynı düğme yalnız başta ve sonda", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("main > section")).toHaveCount(5);
    await expect(page.locator("main > section h2")).toHaveText([
      "Üç adımda program",
      "Öğretmen gelmediyse",
      "Herkese kendi kâğıdı",
      "Sorular",
    ]);
    // Ne nerede baştan görünür: düğmenin yanında ürünün öbür sayfaları; sonda yinelenmez.
    await expect(page.locator(".urun-ilk nav a")).toHaveText([
      "Özellikler",
      "İndir",
      "Lisans",
      "Yardım",
    ]);
    await expect(page.locator(".ana-son a:visible")).toHaveText(["Tarayıcıda aç"]);
    await expect(acan(page)).toHaveCount(2);
    await expect(
      page.locator(".ana-son").getByRole("link", { name: "Tarayıcıda aç" }),
    ).toBeVisible();
    await expect(gonder(page)).toHaveCount(0);
    await expect(page.locator(".ana-adimlar > li h3")).toHaveText([
      "Yazın",
      "Dizdirin",
      "Gönderin",
    ]);
    await expect(page.locator("main")).not.toContainText(/yayında değil|7\.0|punto/);
  });

  for (const [en, boy] of [
    [1366, 768],
    [1280, 720],
  ] as const) {
    test(`${en}×${boy}: başlık, tek satır, düğme, bağlantılar ve görüntünün üst yarısı ilk ekranda`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: en, height: boy });
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".sahne")).toHaveCount(0);
      const ilk = page.locator(".urun-ilk");
      for (const oge of [
        ilk.getByRole("heading", { level: 1 }),
        ilk.getByText("7 gün deneyin; sonrası ücretli lisans."),
        ilk.locator(".ana-fare .as-dugme"),
        ilk.getByRole("navigation"),
      ]) {
        await expect(oge).toBeInViewport({ ratio: 1 });
      }
      // CI yazıyı geniş dizer: yarının üstünde bir başlık satırı kadar pay kalır.
      const k = await ilk.locator(".as-aygit").boundingBox();
      expect((boy - (k?.y ?? boy)) / (k?.height ?? 1)).toBeGreaterThanOrEqual(0.6);
      // Büyüktür: sayfanın enini doldurur.
      expect(k?.width ?? 0).toBeGreaterThan(en * 0.8);
    });
  }

  test("ilk ekrandaki görüntü uygulamanın bütün ekranıdır, temayla değişir", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const resim = page.locator(".urun-ilk .as-aygit img:visible");
    await expect(resim).toHaveCount(1);
    await expect(resim).toHaveAttribute("loading", "eager");
    const oran = await resim.evaluate((i) => i.clientWidth / i.clientHeight);
    // Kırpılmamış ekran: 1200 × 560.
    expect(oran).toBeCloseTo(1200 / 560, 1);
    const acik = await resim.evaluate((i: HTMLImageElement) => i.src);
    await page.locator("header").getByRole("button", { name: "Koyu renk" }).click();
    await expect(resim).toHaveCount(1);
    expect(await resim.evaluate((i: HTMLImageElement) => i.src)).not.toBe(acik);
  });

  test("1920: söz solda, uygulama sağında doğal boyunda; sağ yan boş kalmaz", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/tr/cizelge/");
    await page.evaluate(() => document.fonts.ready);
    const [h1, resim] = [
      await page.locator(".urun-ilk h1").boundingBox(),
      await page.locator(".urun-ilk .as-aygit").boundingBox(),
    ];
    expect(resim?.x ?? 0).toBeGreaterThan((h1?.x ?? 0) + (h1?.width ?? 0));
    expect(resim?.width ?? 0).toBeGreaterThan(1100);
    expect((resim?.x ?? 0) + (resim?.width ?? 0)).toBeGreaterThan(1800);
  });

  test("neyi yapmaz tek cümledir; bağlantısı Yardım'ın kurum konusunu açar", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("#neyi-yapmaz")).toHaveText(
      "Seçmeli ders, sınıfı bölme ve nöbet listesi yoktur. Size uyar mı?",
    );
    await page.getByRole("link", { name: "Size uyar mı?" }).click();
    await expect(page).toHaveURL("/tr/cizelge/yardim/#uyar-mi");
    await expect(page.locator("#uyar-mi")).toBeVisible();
    await expect(page.getByRole("heading", { name: /Çizelge kurumuma uyar mı/ })).toBeInViewport();
  });

  for (const en of Array.from({ length: 11 }, (_, n) => 1280 + n * 64)) {
    test(`${en} px: bölüm başlıkları bölünmez ve hiçbir yazıya binmez`, async ({ page }) => {
      await page.setViewportSize({ width: en, height: 900 });
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      const kusurlar = await page.locator("main > section").evaluateAll((bolumler) =>
        bolumler.flatMap((b) => {
          const yazilar = [...b.querySelectorAll("h2, h3, p, li, summary, a.as-dugme")].filter(
            (e) =>
              e.getClientRects().length > 0 &&
              !e.closest(".as-gorunmez, dialog, .sahne, details:not([open]) > :not(summary)"),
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

  test("bütün bölüm başlıkları aynı sol kenardan başlar", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    // İlk ekranın başlığı h1'dir (iç sayfalarla aynı kenarda: ic.spec.ts). Gövdede her bölümün ilk başlığı tek hizada;
    // yan sütundaki ikinci başlıklar kendi sütununda durur.
    const kenarlar = await page.locator("main > section:not(.urun-ilk)").evaluateAll((b) =>
      b.map((bolum) => {
        const h = bolum.querySelector("h2");
        const alan = document.createRange();
        alan.selectNodeContents(h as Element);
        return Math.round(alan.getBoundingClientRect().left);
      }),
    );
    expect(kenarlar.length).toBe(4);
    expect(new Set(kenarlar).size).toBe(1);
  });

  test("dört soru sırayla, hepsi kapalı; yanıt Yardım'dan gelir", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator(".as-sss summary")).toHaveText(SORULAR);
    await expect(page.locator("main details[open]")).toHaveCount(0);
    const deneme = page.locator("main details", { hasText: "Deneme nasıl işliyor?" });
    await deneme.locator("summary").click();
    // Deneme kuralının tamamı: ne zaman başlar, bitince ne kapanır.
    await expect(deneme.locator("p").first()).toContainText("ilk günden başlayarak 7 gün");
    await expect(deneme.locator("p").nth(1)).toBeVisible();
    await expect(deneme.locator("p").nth(1)).toContainText("Süre bitince programınız silinmez");
  });
});

for (const [width, height] of [
  [390, 844],
  [360, 640],
] as const) {
  test.describe(`telefon ${width}x${height}`, () => {
    test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });

    test("başlık, ana düğme ve bağlantılar ilk ekranda; görüntü yazısı okunur boydadır", async ({
      page,
    }) => {
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".urun-ilk h1")).toBeInViewport({ ratio: 1 });
      await expect(gonder(page).first()).toBeInViewport({ ratio: 1 });
      await expect(page.locator(".urun-ilk nav")).toBeInViewport({ ratio: 1 });
      const en = await page
        .locator(".urun-ilk .as-aygit img:visible")
        .evaluate((i) => i.clientWidth / 390);
      expect(en).toBeGreaterThanOrEqual(width === 390 ? 0.89 : 0.82);
    });

    test("telefonda bilgisayar için yapıldığı düğmenin üstünde yazar", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await expect(
        page.locator(".urun-ilk").getByText("Çizelge bilgisayar ekranı için yapıldı."),
      ).toBeVisible();
    });

    test("paylaşım penceresi yoksa üç yol ve elle yazılacak adres görünür", async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "share", { get: () => undefined });
      });
      await page.goto("/tr/cizelge/");
      const kutu = page.locator(".urun-ilk [data-gonder]");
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

    test("Tarayıcıda aç yerine gönderme düğmesi", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      // Sayfada en çok iki kez: ilk ekran ve kapanış.
      await expect(gonder(page)).toHaveCount(2);
      for (const yer of [".urun-ilk", ".ana-son"]) {
        await expect(
          page.locator(yer).getByRole("button", { name: "Bağlantıyı kendinize gönderin" }),
        ).toBeVisible();
      }
      await expect(acan(page)).toHaveCount(0);
    });
  });
}

test.describe("telefonda uzunluk", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("sayfa 6.000 pikseli geçmez; giden ileti ne işe yaradığını söyler", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(
      6000,
    );
    await expect(page.locator(".urun-ilk [data-gonder]")).toHaveAttribute(
      "data-metin",
      "ASDers Çizelge haftalık ders programını dizer; öğretmenin gelemediği saate ders koymaz. 7 gün denenir. Bilgisayarda açın: https://asders.net/tr/cizelge/",
    );
  });
});

test.describe("JS kapalı", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("düğme görünür; sorular açılır", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(acan(page).first()).toBeVisible();
    await page.locator(".as-sss summary").first().click();
    await expect(page.locator(".as-sss details").first().locator("p").first()).toBeVisible();
  });
});
