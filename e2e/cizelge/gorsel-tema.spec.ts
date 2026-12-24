// Ekran görüntüleri iki temada: sayfanın rengine uyan görüntü görünür (dosyasının parlaklığından ölçülür), tema
// düğmesi sayfa yenilenmeden değiştirir, gizli olan indirilmez, "Büyüt" görünen temayı açar, yerleşim kımıldamaz.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { kutulariAc } from "../olcu";

const SAYFALAR = ["/tr/cizelge/", "/tr/cizelge/ozellikler/", "/tr/cizelge/yardim/"];
const EKRANLAR = [
  ["1366", { width: 1366, height: 768 }],
  ["390", { width: 390, height: 844 }],
] as const;

interface Yer {
  tur: string;
  /** Çerçevedeki img sayısı: koyu hâli olanda iki. */
  toplam: number;
  gorunen: number;
  /** Görünen görüntünün ortalama parlaklığı (0-255): koyu tema 100'ün altında, açık 150'nin üstünde. */
  parlaklik: number;
  altlar: string[];
  /** `width`/`height` oranının dosyanın oranından sapması. */
  sapma: number;
}

/** Sayfada görünen her görsel yeri (aygıt çerçevesi). */
function yerler(page: Page): Promise<Yer[]> {
  return page.locator("main .ekran .as-aygit:visible").evaluateAll(async (aygitlar) => {
    const sonuc = [];
    for (const aygit of aygitlar) {
      const hepsi = [...aygit.querySelectorAll("img")];
      const gorunen = hepsi.filter((i) => i.checkVisibility());
      const img = gorunen[0] as HTMLImageElement;
      img.loading = "eager";
      await img.decode();
      const kagit = document.createElement("canvas");
      [kagit.width, kagit.height] = [64, 64];
      const cizim = kagit.getContext("2d") as CanvasRenderingContext2D;
      cizim.drawImage(img, 0, 0, 64, 64);
      const d = cizim.getImageData(0, 0, 64, 64).data;
      let toplam = 0;
      for (let i = 0; i < d.length; i += 4) {
        toplam += (d[i] ?? 0) * 0.3 + (d[i + 1] ?? 0) * 0.59 + (d[i + 2] ?? 0) * 0.11;
      }
      // Seçilen kaynağın ölçüsü: dar kırpımın `source`u kendi `width`/`height`ini taşır.
      const kaynak =
        [...(img.parentElement?.querySelectorAll("source") ?? [])].find(
          (s) => !s.media || matchMedia(s.media).matches,
        ) ?? img;
      const beklenen = Number(kaynak.getAttribute("width")) / Number(kaynak.getAttribute("height"));
      const dosya = new Image();
      dosya.src = img.currentSrc;
      await dosya.decode();
      sonuc.push({
        tur: /as-aygit--(ekran|kagit|telefon)/.exec(aygit.className)?.[1] ?? "",
        toplam: hepsi.length,
        gorunen: gorunen.length,
        parlaklik: toplam / (64 * 64),
        altlar: hepsi.map((i) => i.alt),
        sapma: Math.abs(beklenen / (dosya.naturalWidth / dosya.naturalHeight) - 1),
      });
    }
    return sonuc;
  });
}

/** Koyu görünümde yalnız uygulama ekranı koyudur; kâğıt ve PDF açık kalır. */
function denetle(hepsi: Yer[], koyu: boolean, yol: string) {
  expect(hepsi.length, yol).toBeGreaterThan(0);
  for (const y of hepsi) {
    const ad = `${yol} ${y.altlar[0]?.slice(0, 40)}`;
    expect(y.gorunen, ad).toBe(1);
    expect(y.toplam, ad).toBe(y.tur === "ekran" ? 2 : 1);
    if (koyu && y.tur === "ekran") expect(y.parlaklik, ad).toBeLessThan(100);
    else expect(y.parlaklik, ad).toBeGreaterThan(150);
    expect(y.altlar[0]?.length ?? 0, ad).toBeGreaterThan(20);
    expect(new Set(y.altlar).size, ad).toBe(1);
    expect(y.sapma, ad).toBeLessThanOrEqual(0.01);
  }
}

const koyuDugme = (page: Page) =>
  page.locator("body > header").getByRole("button", { name: "Koyu renk" });
const acikDugme = (page: Page) =>
  page.locator("body > header").getByRole("button", { name: "Açık renk" });
/** Çerçevelerin yeri ve ölçüsü: sol, üst, en, boy. */
const cerceveler = (page: Page) =>
  page.locator("main .as-aygit").evaluateAll((a) =>
    a.flatMap((x) => {
      const k = x.getBoundingClientRect();
      return [k.left, k.top + scrollY, k.width, k.height];
    }),
  );
/** En büyük kayma (px). Kopyaların boyu tam sayıya yuvarlandığından 1 px'lik fark beklenir. */
const kayma = (a: number[], b: number[]) =>
  a.length === b.length ? Math.max(0, ...a.map((x, i) => Math.abs(x - (b[i] ?? 0)))) : Infinity;

for (const [ekran, boyut] of EKRANLAR) {
  for (const yol of SAYFALAR) {
    test(`${ekran} ${yol}: görünen görüntü sayfanın renginde; düğme yenilemeden değiştirir, yerleşim kımıldamaz`, async ({
      page,
    }) => {
      await page.setViewportSize(boyut);
      await page.goto(yol);
      await kutulariAc(page);
      denetle(await yerler(page), false, yol);
      await page.evaluate(() => {
        (window as unknown as { yenilenmedi: boolean }).yenilenmedi = true;
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      const once = await cerceveler(page);
      await koyuDugme(page).click();
      denetle(await yerler(page), true, yol);
      expect(
        kayma(once, await cerceveler(page)),
        "tema değişince çerçeve kaydı",
      ).toBeLessThanOrEqual(1);
      await acikDugme(page).click();
      denetle(await yerler(page), false, yol);
      expect(await page.evaluate(() => "yenilenmedi" in window)).toBe(true);
    });
  }
}

for (const koyu of [false, true]) {
  const tema = koyu ? "koyu" : "açık";

  for (const [ekran, boyut] of EKRANLAR) {
    test(`${tema} ${ekran}: görüntüler gelince hiçbir çerçeve yer değiştirmez`, async ({
      page,
    }) => {
      if (koyu) await page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
      await page.setViewportSize(boyut);
      for (const yol of SAYFALAR) await tutarak(page, yol);
    });
  }

  test(`${tema}: gizli temanın görüntüsü indirilmez`, async ({ page }) => {
    if (koyu) await page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
    const istekler: string[] = [];
    page.on("request", (i) => istekler.push(new URL(i.url()).pathname));
    await page.setViewportSize({ width: 1366, height: 768 });
    for (const yol of SAYFALAR) {
      istekler.length = 0;
      await page.goto(yol);
      await sonaKaydir(page);
      // İlk ekranda açık temanın görüntüsü hemen iner (site açık açılır); öbür gizliler hiç istenmez.
      const { gizli, tembel } = await page.evaluate((k) => {
        const hepsi = [
          ...document.querySelectorAll(k ? "picture.resim-acik" : "picture.resim-koyu"),
        ];
        const adresler = hepsi
          .filter((p) => p.querySelector("img")?.loading === "lazy")
          .flatMap((p) =>
            [...p.querySelectorAll("source, img")].flatMap((e) =>
              (e.getAttribute("srcset") ?? "").split(",").map((s) => s.trim().split(" ")[0] ?? ""),
            ),
          );
        return { gizli: hepsi.length, tembel: adresler };
      }, koyu);
      expect(gizli, yol).toBeGreaterThan(0);
      expect(
        istekler.filter((i) => tembel.includes(i)),
        yol,
      ).toEqual([]);
    }
  });
}

/** Görüntüler tutulurken çerçeveleri ölçer, bırakır, yeniden ölçer. */
async function tutarak(page: Page, yol: string): Promise<void> {
  await page.unrouteAll({ behavior: "ignoreErrors" });
  let birak = () => {};
  const bekle = new Promise<void>((r) => {
    birak = r;
  });
  await page.route(/\.(avif|webp)$/, async (yonlendirme) => {
    await bekle;
    await yonlendirme.continue();
  });
  await page.goto(yol, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  const bos = await cerceveler(page);
  birak();
  await sonaKaydir(page);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  expect(kayma(bos, await cerceveler(page)), yol).toBeLessThanOrEqual(1);
}

/** Tembel görüntüler de istensin ve gelsin. */
async function sonaKaydir(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 30));
    }
  });
  await page.waitForLoadState("networkidle");
}

test("Büyüt o an görünen temanın görüntüsünü açar; bağlantı da değişir", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const [yol, secici] of [
    ["/tr/cizelge/ozellikler/", '.ekran[data-sahne="hafta"]'],
  ] as const) {
    await page.goto(yol);
    const kutu = page.locator(secici);
    const bag = kutu.locator("[data-buyut] > a");
    const buyuk = kutu.locator("dialog img");
    const acik = await bag.getAttribute("href");
    await koyuDugme(page).click();
    await expect(bag).not.toHaveAttribute("href", acik ?? "");
    const koyu = (await bag.getAttribute("href")) ?? "";
    await kutu.locator(".as-buyut__soz").click();
    await expect(kutu.locator("dialog")).toBeVisible();
    await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.currentSrc)).toContain(koyu);
    await expect.poll(() => buyuk.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(2400);
    await kutu.getByRole("button", { name: "Kapat" }).click();
    await acikDugme(page).click();
    await expect(bag).toHaveAttribute("href", acik ?? "");
    await expect(buyuk).toHaveAttribute("src", acik ?? "");
  }
});

test("yazdırırken koyu seçimde de açık görüntü basılır", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/ozellikler/");
  await page.emulateMedia({ media: "print" });
  denetle(await yerler(page), false, "baskı");
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } });

  test("açık görüntü görünür, koyusu gizlidir", async ({ page }) => {
    await page.goto("/tr/cizelge/ozellikler/");
    const acik = page.locator("main picture.resim-acik img").first();
    await expect(acik).toBeVisible();
    await expect(page.locator("main picture.resim-koyu img:visible")).toHaveCount(0);
  });
});

for (const [ekran, boyut] of EKRANLAR) {
  for (const yol of ["/tr/cizelge/", "/tr/cizelge/ozellikler/"]) {
    test(`açık ${ekran} ${yol}: axe ihlali yok`, async ({ page }) => {
      await page.setViewportSize(boyut);
      await page.goto(yol);
      const sonuc = await new AxeBuilder({ page })
        .exclude(".cf-turnstile")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(sonuc.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
    });
  }
}
