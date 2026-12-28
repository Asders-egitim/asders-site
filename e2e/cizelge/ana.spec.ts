// Ürün ana sayfasının açık hâli (ADR 0020): bölümler, ilk ekran, Tarayıcıda aç, dört kapalı soru, dokunmatik görünümü,
// betiksiz hâl. Kapalı hâli e2e/kapali/ara-donem.spec.ts'te, cihaz sahnesi e2e/ortak/cihazlar.spec.ts'tedir.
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

  test("bölümler sırayla; ana düğme yalnız başta ve sonda, öbür sayfalar başta", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/");
    await expect(page.locator("main h2")).toHaveText([
      "Üç adımda program",
      "Nerede ayrılıyor?",
      "Herkese kendi kâğıdı",
      "Dahası da var",
      "Sırada ne var?",
      "İndirin ya da tarayıcıda açın",
      "Sorular",
      "Ders programınızı Çizelge dizer.",
    ]);
    await expect(page.locator(".urun-ilk nav a")).toHaveText([
      "Özellikler",
      "İndir",
      "Lisans",
      "Yardım",
    ]);
    await expect(acan(page)).toHaveCount(3);
    await expect(gonder(page)).toHaveCount(0);
    await expect(page.locator(".adimlar li h3")).toHaveText(["Yazın", "Dizdirin", "Gönderin"]);
    await expect(page.locator("main")).not.toContainText(
      /yayında değil|ile gelecek|punto|haber verin/,
    );
  });

  for (const [en, boy] of [
    [1366, 768],
    [1280, 720],
  ] as const) {
    test(`${en}×${boy}: başlık, düğmeler, bağlantılar ilk ekranda; uygulama başlar`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: en, height: boy });
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      const ilk = page.locator(".urun-ilk");
      for (const oge of [
        ilk.getByRole("heading", { level: 1 }),
        acan(page).first(),
        ilk.getByRole("navigation"),
      ]) {
        await expect(oge).toBeInViewport({ ratio: 1 });
      }
      await expect(page.locator(".cihaz--ekran")).toBeInViewport();
    });
  }

  test("indirme yeri: üç yol; “Size uyar mı?” Yardım'ın kurum konusunu açar", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await page.locator(".urun-ilk").getByRole("link", { name: "İndir" }).first().click();
    await expect(page.locator("#indir h2")).toBeInViewport();
    await expect(page.locator("#indir li h3")).toHaveText(["Windows", "Linux", "Tarayıcı ve Mac"]);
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
              !e.closest(
                ".as-gorunmez, dialog, .cihazlar__alan, .adim__cizim, details:not([open]) > :not(summary)",
              ),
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

    test("başlık ve ana düğme ilk ekranda", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".urun-ilk h1")).toBeInViewport({ ratio: 1 });
      await expect(gonder(page).first()).toBeInViewport({ ratio: 1 });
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
      // İlk ekran, indirme yeri ve kapanış.
      await expect(gonder(page)).toHaveCount(3);
      for (const yer of [".urun-ilk", "#indir", ".cagri"]) {
        await expect(
          page.locator(yer).getByRole("button", { name: "Bağlantıyı kendinize gönderin" }),
        ).toBeVisible();
      }
      await expect(acan(page)).toHaveCount(0);
    });
  });
}

test.describe("telefondan bilgisayara", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("giden ileti ne işe yaradığını söyler", async ({ page }) => {
    await page.goto("/tr/cizelge/");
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
