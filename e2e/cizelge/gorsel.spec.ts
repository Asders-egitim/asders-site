// Ekran görüntüleri: kendi ölçüsünde (1:1) durur, dar ekranda dar kırpım gelir, "Büyüt" pencereyi açar.
// Canlı örneğin dar ekrandaki durum şeridi kartın başını örtmez.
import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

const SAYFALAR = [
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/yardim/",
];
const surum = JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string };

/** Her görüntünün sayfadaki genişliğinin, seçilen kaynağın `width` ölçüsüne oranı. */
function oranlar(page: Page) {
  return page.locator(".ekran picture img").evaluateAll((g) =>
    g.map((x) => {
      const img = x as HTMLImageElement;
      const kaynak = [...(img.parentElement?.querySelectorAll("source") ?? [])].find(
        (s) => !s.media || matchMedia(s.media).matches,
      );
      const olcu = Number(kaynak?.getAttribute("width") ?? img.getAttribute("width"));
      const kenar = img.offsetWidth - img.clientWidth;
      return {
        ad: img.closest<HTMLElement>(".ekran")?.dataset.sahne,
        oran: (img.getBoundingClientRect().width - kenar) / olcu,
        dar: kaynak?.media !== "",
      };
    }),
  );
}

for (const [ekran, boyut, dar] of [
  ["1366", { width: 1366, height: 768 }, false],
  ["390", { width: 390, height: 844 }, true],
] as const) {
  test(`${ekran}: görüntüler kendi ölçüsünden büyük ya da yüzde 10'dan çok küçük değil`, async ({
    page,
  }) => {
    await page.setViewportSize(boyut);
    for (const yol of SAYFALAR) {
      await page.goto(yol);
      const hepsi = await oranlar(page);
      expect(hepsi.length, yol).toBeGreaterThan(0);
      for (const g of hepsi) {
        expect(g.oran, `${yol} ${g.ad}`).toBeLessThanOrEqual(1.01);
        // 400 piksellik dar kırpım 390'lık telefonda binde birkaç eksik kalır.
        expect(g.oran, `${yol} ${g.ad}`).toBeGreaterThanOrEqual(0.89);
        // Müsaitlik penceresi iki genişlikte de dar kırpımıdır; öbür sahnelerde dar ekrana dar kaynak gelir.
        if (g.ad !== "ogretmen-saat") expect(g.dar, `${yol} ${g.ad}`).toBe(dar);
      }
    }
  });
}

test("Büyüt sayfa içinde pencere açar; görsel o zaman iner ve Kapat kapatır", async ({ page }) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const kutu = page.locator('.ekran[data-sahne="hafta"]');
  const buyuk = kutu.locator("dialog img");
  expect(await buyuk.evaluate((i: HTMLImageElement) => i.currentSrc)).toBe("");
  await kutu.locator(".as-buyut__soz").click();
  await expect(kutu.locator("dialog")).toBeVisible();
  await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(2400);
  // Gerçek boy (2x dosyanın yarısı); pencereye sığdıran düğme de vardır.
  expect((await buyuk.boundingBox())?.width).toBe(1200);
  await kutu.getByRole("button", { name: "Sığdır" }).click();
  expect((await buyuk.boundingBox())?.width).toBeLessThan(1200);
  await kutu.getByRole("button", { name: "Kapat" }).click();
  await expect(kutu.locator("dialog")).toBeHidden();
  await expect(page).toHaveURL("/tr/cizelge/ozellikler/");
});

test("Özellikler: her bölümde en çok bir görüntü, toplam en çok on", async ({ page }) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const sayilar = await page
    .locator(".ic-yanli__metin > section")
    .evaluateAll((b) => b.map((x) => x.querySelectorAll(".ekran").length));
  for (const n of sayilar) expect(n).toBeLessThanOrEqual(1);
  expect(sayilar.reduce((a, n) => a + n, 0)).toBeLessThanOrEqual(10);
});

test.describe("dar ekran", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("düğmenin adı 'Tamamını gör'dür; pencerede görsel genişliğe sığar", async ({ page }) => {
    await page.goto("/tr/cizelge/ozellikler/");
    const kutu = page.locator('.ekran[data-sahne="hafta"]');
    const bag = kutu.getByRole("link", { name: /: tamamını gör$/ });
    await expect(bag.locator(".as-buyut__soz")).toHaveText("Tamamını gör", { useInnerText: true });
    await bag.click();
    await expect(kutu.locator("dialog")).toBeVisible();
    const buyuk = kutu.locator("dialog img");
    await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(2400);
    expect((await buyuk.boundingBox())?.width).toBeLessThanOrEqual(390);
    await expect(kutu.getByRole("button", { name: "Gerçek boy" })).toBeVisible();
  });
});

test("İndir: sürüm yazılı değilken başta tek not; hiçbir yerde 'indirin' adımı ya da düğmesi yok", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/indir/");
  const bos = surum.surum === "";
  await expect(page.locator(".as-sayfa-basi .ic-bekliyor")).toHaveCount(bos ? 1 : 0);
  const yazi = (await page.locator("main").textContent()) ?? "";
  for (const adim of ["Dosyayı indirin", "bağlantıdan indirin", "sayfadan indirirsiniz"]) {
    expect(yazi.includes(adim), adim).toBe(!bos);
  }
  await expect(page.locator("main").getByRole("link", { name: "Windows için indir" })).toHaveCount(
    bos ? 0 : 2,
  );
});

for (const [ekran, boyut] of [
  ["390", { width: 390, height: 844 }],
  ["820", { width: 820, height: 1180 }],
] as const) {
  test(`${ekran}: durum şeridi hiçbir kaydırma yerinde kartın başını örtmez`, async ({ page }) => {
    await page.setViewportSize(boyut);
    await page.goto("/tr/cizelge/");
    const ortusme = await page.evaluate(async () => {
      const kare = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const serit = document.querySelector("[data-serit]") as HTMLElement;
      const bas = document.querySelector(".demo-tanit") as HTMLElement;
      const son = bas.getBoundingClientRect().top + scrollY + 800;
      const kotu: number[] = [];
      for (let y = 0; y < son; y += 40) {
        scrollTo({ top: y, behavior: "instant" });
        await kare();
        const s = serit.getBoundingClientRect();
        const b = bas.getBoundingClientRect();
        if (Math.min(s.bottom, b.bottom) - Math.max(s.top, b.top) > 0.5) kotu.push(y);
      }
      return kotu;
    });
    expect(ortusme).toEqual([]);
  });
}
