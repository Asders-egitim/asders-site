// İlk ekranın sahnesi: monitörde canlı örnek, öğretmenin PDF'inin telefon önizlemesi, ölçü koşulu, 1320
// sınırı, dar ekran ve sahnenin her hâlinde erişilebilirlik.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

const telefon = (page: Page) => page.locator("[data-telefon]");
const dugme = (page: Page) => page.locator("[data-demo] [data-dugme]");
const matematik = (page: Page) => page.locator('.demo-goz > .demo-ders[data-ad="Matematik"]');
/** Tutulan dersin konabileceği boş gözlerin sonuncusu. */
const bosHedef = (page: Page) =>
  page.locator('.demo-goz[data-isaret="olur"]:not(:has(.demo-ders))').last();

async function ac(page: Page): Promise<void> {
  await page.goto("/tr/cizelge/");
  await expect(dugme(page)).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

async function dizilmis(page: Page): Promise<void> {
  await ac(page);
  await dugme(page).click();
  await expect(dugme(page)).toHaveText("Baştan başla");
}

/** Telefondaki bloklar: "gün bas-son". */
const bloklar = (page: Page) =>
  telefon(page)
    .locator("[data-gunler] > li")
    .evaluateAll((g) =>
      g.flatMap((gun) =>
        [...gun.querySelectorAll<HTMLElement>("[data-saat]")].map(
          (b) => `${gun.querySelector("p")?.textContent} ${b.dataset.saat}`,
        ),
      ),
    );

const saatSayisi = (liste: string[]): number =>
  liste.reduce((toplam, b) => {
    const [bas = 0, son = 0] = (b.split(" ")[1] ?? "").split("-").map(Number);
    return toplam + son - bas + 1;
  }, 0);

async function axe(page: Page, hal: string): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(ETIKETLER).analyze();
  expect(sonuc.violations.map((v) => `${hal}: ${v.id}`)).toEqual([]);
}

test.describe("öğretmenin telefonu", () => {
  test.use({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });

  test("dizilmeden önce boş sözü; dizilince sekiz saat; Baştan başla yine boşaltır", async ({
    page,
  }) => {
    await ac(page);
    const bos = telefon(page).getByText("Programı dizince burada görünür.");
    await expect(bos).toBeVisible();
    await expect(telefon(page).locator("[data-saat]")).toHaveCount(0);
    await dugme(page).click();
    await expect(bos).toBeHidden();
    await expect(telefon(page).getByText("Haftada 8 saat.")).toBeVisible();
    const dolu = await bloklar(page);
    expect(saatSayisi(dolu)).toBe(8);
    expect(dolu.some((b) => b.startsWith("Salı"))).toBe(false);
    await dugme(page).click();
    await expect(bos).toBeVisible();
    await expect(telefon(page).locator("[data-saat]")).toHaveCount(0);
  });

  test("Ayşe Hoca’nın dersi taşınınca telefon güncellenir, geri alınca eski hâline döner", async ({
    page,
  }) => {
    await dizilmis(page);
    const once = await bloklar(page);
    await matematik(page).first().click();
    await bosHedef(page).click();
    const sonra = await bloklar(page);
    expect(sonra).not.toEqual(once);
    expect(saatSayisi(sonra)).toBe(8);
    await page.locator("[data-demo] [data-geri]").click();
    expect(await bloklar(page)).toEqual(once);
  });

  test("canlı bölge yalnız asıl örnekte; telefonda odaklanılacak öge yok; altındaki söz", async ({
    page,
  }) => {
    await dizilmis(page);
    // Örneğin altındaki "Bağlantıyı gönder" onayı ayrı bir bölgedir ve telefonla ilgisi yoktur.
    const bolgeler = "[aria-live], [role=status], [role=alert]";
    await expect(page.locator(".sahne-telefon").locator(bolgeler)).toHaveCount(0);
    expect(await telefon(page).evaluate((e, s) => e.closest(s) !== null, bolgeler)).toBe(false);
    await expect(page.locator("[data-demo] [role=status]:not(.ana-sonra *)")).toHaveCount(1);
    await expect(page.locator(".sahne-telefon").locator("a, button, [tabindex]")).toHaveCount(0);
    await expect(page.locator(".sahne-telefon-soz")).toHaveText(
      "ASDers Çizelge PDF’i hazırlar; WhatsApp ya da e-postayla siz gönderirsiniz.",
    );
    await expect(page.getByRole("heading", { name: "Öğretmene göndereceğiniz PDF" })).toBeVisible();
  });
});

test.describe("ölçü koşulu", () => {
  test.use({ viewport: { width: 1366, height: 657 } });

  test("1366×657: başlık, cümle, Programı diz ve monitörün üstü kaydırmadan görünür", async ({
    page,
  }) => {
    await ac(page);
    for (const secici of [".ana-ilk h1", ".ana-ilk .as-giris", "[data-demo] [data-dugme]"]) {
      await expect(page.locator(secici)).toBeInViewport({ ratio: 1 });
    }
    const ust = await page
      .locator(".sahne .as-aygit--ekran > .as-aygit__govde")
      .evaluate((e) => e.getBoundingClientRect().top);
    expect(ust).toBeLessThan(657);
    await expect(page.locator(".sahne-davet")).toBeInViewport({ ratio: 1 });
  });

  test("1366×768: ızgaranın gün başlıkları da görünür", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await ac(page);
    await expect(page.locator("[data-demo] thead th").nth(1)).toBeInViewport({ ratio: 1 });
  });
});

for (const [width, yanda] of [
  [1440, true],
  [1320, true],
  [1319, false],
  [1024, false],
] as const) {
  test(`${width}: telefon monitörün ${yanda ? "yanında" : "altında"}; yana taşma yok`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await ac(page);
    const kutular = await page.evaluate(() => {
      const k = (s: string) => document.querySelector(s)?.getBoundingClientRect() as DOMRect;
      const [ekran, tel] = [k(".sahne .as-aygit--ekran"), k(".sahne .as-aygit--telefon")];
      return {
        ekranSag: ekran.right,
        ekranAlt: ekran.bottom,
        telSol: tel.left,
        telUst: tel.top,
        en: tel.width,
      };
    });
    if (yanda) {
      expect(kutular.telSol).toBeGreaterThan(kutular.ekranSag);
      expect(kutular.telUst).toBeLessThan(kutular.ekranAlt);
    } else {
      expect(kutular.telUst).toBeGreaterThan(kutular.ekranAlt);
    }
    expect(kutular.en).toBe(280);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  });
}

for (const width of [820, 390, 360, 340, 320]) {
  test(`${width}: yana taşma yok, göz en az 44 px, kutu yazısı 16, öbür yazı 18 px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await dizilmis(page);
    const olcu = await page.evaluate(() => {
      const gozler = [...document.querySelectorAll(".demo-goz")].map((g) =>
        g.getBoundingClientRect(),
      );
      const kucuk: string[] = [];
      for (const e of document.querySelectorAll(".sahne *")) {
        const yazili = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
        if (!yazili || !e.getClientRects().length || e.closest(".as-gorunmez")) continue;
        const enAz = e.closest(".demo-izgara, .demo-bekleyen, .demo-rozet") ? 16 : 18;
        if (Number.parseFloat(getComputedStyle(e).fontSize) < enAz)
          kucuk.push(e.outerHTML.slice(0, 80));
      }
      return {
        en: Math.min(...gozler.map((g) => g.width)),
        boy: Math.min(...gozler.map((g) => g.height)),
        tasma: document.documentElement.scrollWidth - innerWidth,
        kucuk,
      };
    });
    expect(olcu.en).toBeGreaterThanOrEqual(44);
    expect(olcu.boy).toBeGreaterThanOrEqual(44);
    expect(olcu.tasma).toBe(0);
    expect(olcu.kucuk).toEqual([]);
  });
}

for (const [width, height] of [
  [1366, 768],
  [390, 844],
] as const) {
  test(`axe ${width}: sahnenin her hâlinde ihlal yok`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ac(page);
    await axe(page, "boş");
    await dugme(page).click();
    await axe(page, "dizili");
    await matematik(page).first().click();
    await axe(page, "ders tutulu");
    // Salı: Ayşe Hoca gelmiyor.
    await page.locator('.demo-goz[data-gun="0"][data-saat="6"]').click();
    await expect(page.locator("[data-demo] [data-durum]")).toContainText("Olmadı");
    await axe(page, "ret");
    await bosHedef(page).click();
    await axe(page, "taşınmış");
  });
}

test("yazdırmada sahne basılmaz", async ({ page }) => {
  await ac(page);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".sahne")).toBeHidden();
});

test.describe("betik kapalı sahne", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("dizilmiş hafta ve dolu PDF görünür; dokunup deneyin denmez", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(telefon(page).locator("[data-saat]").first()).toBeVisible();
    expect(saatSayisi(await bloklar(page))).toBe(8);
    await expect(telefon(page).getByText("Programı dizince burada görünür.")).toBeHidden();
    await expect(page.locator(".sahne-davet")).toBeHidden();
  });
});
