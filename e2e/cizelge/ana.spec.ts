// Ürün ana sayfası (ADR 0015): beş bölüm, tek eylem, dört kapalı soru, dokunmatik görünümü, betiksiz hâl. Sözcük ve boy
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
    await expect(page.locator(".ilk a:visible")).toHaveText(["Tarayıcıda aç"]);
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
    test(`${en}×${boy}: başlık, sahne, söz ve düğme ilk ekranda`, async ({ page }) => {
      await page.setViewportSize({ width: en, height: boy });
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      for (const secici of [".ilk h1", ".sahne .cz", ".sahne-alt > p", ".ilk .as-dugme"]) {
        await expect(page.locator(secici).first(), secici).toBeInViewport({ ratio: 1 });
      }
      // CI yazıyı geniş dizer: düğmenin altında pay kalır.
      const dugme = await page.locator(".ilk .ana-fare .as-dugme").boundingBox();
      expect(boy - (dugme?.y ?? boy) - (dugme?.height ?? 0)).toBeGreaterThanOrEqual(24);
    });
  }

  test("deneme ve ücret ilk düğmenin altında, kutu açmadan görünür", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    const satir = page.locator(".ilk").getByText("7 gün deneyin; sonrası ücretli lisans.");
    await expect(satir).toBeInViewport({ ratio: 1 });
    const [dugme, k] = [
      await page.locator(".ilk .ana-fare .as-dugme").boundingBox(),
      await satir.boundingBox(),
    ];
    expect(k?.y ?? 0).toBeGreaterThan((dugme?.y ?? 0) + (dugme?.height ?? 0));
    // İkisi de ortadadır ve yan cihazların arasındadır.
    const [tablet, telefon] = [
      await page.locator(".kucuk--tablet").boundingBox(),
      await page.locator(".kucuk--telefon").boundingBox(),
    ];
    for (const o of [dugme, k]) {
      expect((o?.x ?? 0) + (o?.width ?? 0) / 2).toBeCloseTo(1366 / 2, 0);
      expect(o?.x ?? 0).toBeGreaterThan((tablet?.x ?? 0) + (tablet?.width ?? 0));
      expect((o?.x ?? 0) + (o?.width ?? 0)).toBeLessThan(telefon?.x ?? 0);
    }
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
    // İlk ekran sahnenin kabındadır (sahne.spec.ts). Gövdede her bölümün ilk başlığı tek hizada;
    // yan sütundaki ikinci başlıklar kendi sütununda durur.
    const kenarlar = await page.locator("main > section:not(.ilk)").evaluateAll((b) =>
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

    test("başlık ve telefonun şeridi ilk ekranda tam", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".ilk h1")).toBeInViewport({ ratio: 1 });
      await expect(page.locator(".cz-serit")).toBeInViewport({ ratio: 1 });
    });

    test("telefonda bilgisayar için yapıldığı düğmenin üstünde yazar", async ({ page }) => {
      await page.goto("/tr/cizelge/");
      await expect(
        page.locator(".ilk").getByText("Çizelge bilgisayar ekranı için yapıldı."),
      ).toBeVisible();
    });

    test("paylaşım penceresi yoksa üç yol ve elle yazılacak adres görünür", async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "share", { get: () => undefined });
      });
      await page.goto("/tr/cizelge/");
      const kutu = page.locator(".ilk [data-gonder]");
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
      for (const yer of [".ilk", ".ana-son"]) {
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
    await expect(page.locator(".ilk [data-gonder]")).toHaveAttribute(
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
