// Cihaz sahnesinin görünüşü (ADR 0014; iki hâlde de ana sayfada): üç cihaz, telefonda tek telefon; küçük cihazlar
// etkileşimli hiçbir şeyi örtmez (dikdörtgen kesişimi); ızgara kaydırmadan görünür; ölçüler, axe, düzen kayması.
// Yazı ya da ölçü değişince LINUX_PAYI yerelde 0,045em (%9) ile de denenmeli: CI'ın yazısı zaten %3-4 geniştir.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, goz, koyuSec, kucuk, parca, SALI, sahne } from "../sahne-yollari";

const CIHAZLAR = ["ekran", "tablet", "telefon"] as const;

/** Küçük cihazlarla ve adlarıyla kesişen etkileşimli ögeler, gözler, başlıklar ve sahnenin altındaki söz. */
const ortulen = (page: Page) =>
  sahne(page).evaluate((kok) => {
    const kutu = (e: Element) => e.getBoundingClientRect();
    const kasalar = [...kok.querySelectorAll(".kucuk, .kucuk-ad")]
      .filter((e) => e.getClientRects().length > 0)
      .map(kutu);
    return [...kok.querySelectorAll(".cz-kap, .cz :is(th, td, button), .cz-cubuk, .sahne-alt > *")]
      .filter((e) => e.getClientRects().length > 0)
      .filter((e) => {
        const o = kutu(e);
        return kasalar.some(
          (k) =>
            Math.min(k.right, o.right) - Math.max(k.left, o.left) > 0 &&
            Math.min(k.bottom, o.bottom) - Math.max(k.top, o.top) > 0,
        );
      })
      .map((e) => `${e.tagName} ${e.textContent?.trim().slice(0, 30)}`);
  });

const tasma = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test.use({ reducedMotion: "reduce" });

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [820, 1180],
  [704, 900],
] as const) {
  test(`${width}: üç cihaz; hangisi öne gelse öbürleri hiçbir gözü örtmez, sayfa taşmaz`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await expect(sahne(page).locator(".on")).toBeVisible();
    for (const onde of [undefined, "tablet", "telefon", "ekran"] as const) {
      if (onde) await kucuk(page, onde).click();
      await expect(sahne(page)).toHaveAttribute("data-onde", onde ?? "ekran");
      for (const c of CIHAZLAR) {
        await expect(kucuk(page, c)).toBeVisible({ visible: c !== (onde ?? "ekran") });
      }
      expect(await ortulen(page), onde ?? "açılış").toEqual([]);
      expect(await tasma(page)).toBeLessThanOrEqual(0);
      await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(
        onde === "telefon" ? 1 : 3,
      );
    }
  });
}

test("küçük cihazlar öndekine biner: ayrı duran üç resim değil, tek sahne", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page);
  const kutu = (secici: string) =>
    page.locator(secici).evaluate((e) => {
      const { left, right, top, bottom } = e.getBoundingClientRect();
      return { left, right, top, bottom };
    });
  const [on, tablet, telefon] = [
    await kutu(".on-kasa"),
    await kutu(".kucuk--tablet .kucuk-kasa"),
    await kutu(".kucuk--telefon .kucuk-kasa"),
  ];
  expect(tablet.right).toBeGreaterThan(on.left);
  expect(telefon.left).toBeLessThan(on.right);
  for (const k of [tablet, telefon]) expect(k.bottom).toBeGreaterThan(on.bottom);
});

for (const [width, height] of [
  [390, 844],
  [360, 740],
  [320, 640],
] as const) {
  test(`${width}: yalnız telefon, tek gün ve öğretmenin haftası; düğmeler tek sırada`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    for (const c of CIHAZLAR) await expect(kucuk(page, c)).toBeHidden();
    await expect(sahne(page).locator("th.cz-gun:visible")).toHaveText("Salı");
    await expect(sahne(page).locator(".cz [data-ad]")).toHaveText("Ayşe Uçar");
    await expect(sahne(page).locator(".cz [data-hafta-gunu]").first()).toHaveText("Kapalı");
    const ustler = await sahne(page)
      .locator(".cz-serit button:visible")
      .evaluateAll((d) => d.map((x) => Math.round(x.getBoundingClientRect().top)));
    expect(new Set(ustler).size).toBe(1);
    expect(await tasma(page)).toBeLessThanOrEqual(0);
  });
}

for (const [width, height] of [
  [1440, 900],
  [1366, 768],
  [1280, 720],
] as const) {
  test(`${width}×${height}: başlık, sahne, söz ve düğme birlikte ilk ekranda; öne alınan cihaz da sığar`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    for (const secici of ["main h1", ".on", ".sahne-alt > p", ".ilk__eylem .as-dugme"]) {
      await expect(page.locator(secici), secici).toBeInViewport({ ratio: 1 });
    }
    for (const cihaz of ["telefon", "tablet"] as const) {
      await kucuk(page, cihaz).click();
      await expect(page.locator(".on"), cihaz).toBeInViewport({ ratio: 1 });
      // Alçak telefonda da öğretmenin haftası kesilmez.
      const kesik = await page.locator(".cz").evaluate((cz) => cz.scrollHeight - cz.clientHeight);
      expect(kesik, cihaz).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });
}

test("390×844: başlık tam, telefonun ızgarası kaydırmadan görünür", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ac(page);
  await expect(page.locator("main h1")).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".cz-izgara")).toBeInViewport({ ratio: 1 });
});

/** Öndeki cihazda en küçük yazı ve hedefler; kutusundan taşan yazılar. */
const yaziOlcusu = (page: Page) =>
  sahne(page)
    .locator(".cz")
    .evaluate((cz) => {
      const gorunen = [...cz.querySelectorAll<HTMLElement>("*")].filter(
        (e) =>
          e.getClientRects().length > 0 &&
          !e.closest(".as-gorunmez") &&
          getComputedStyle(e).visibility === "visible",
      );
      const yazili = gorunen.filter((e) =>
        [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()),
      );
      const tasan = yazili.filter((e) => {
        const alan = document.createRange();
        alan.selectNodeContents(e);
        // Saat, yanındaki yazısız sütuna taşabilir (yalnız derslerin başladığı saatler yazar).
        const kutu = (
          e.closest(
            ".cz-kart, button, .cz-cubuk, .cz-sekmeler > li, .cz-satir-basi, .cz-gun, .cz-kose, .kisi-dersler, .kisi-gun-adi, .cz-soru-kutu",
          ) ?? cz
        ).getBoundingClientRect();
        const yazi = alan.getBoundingClientRect();
        return yazi.right > kutu.right + 1 || yazi.left < kutu.left - 1;
      });
      const boylar = (secici: string, yon: "width" | "height") =>
        Math.min(
          ...gorunen.filter((e) => e.matches(secici)).map((e) => e.getBoundingClientRect()[yon]),
        );
      return {
        yazi: Math.min(...yazili.map((e) => Number.parseFloat(getComputedStyle(e).fontSize))),
        dugme: Math.min(boylar("button", "width"), boylar("button", "height")),
        ders: Math.min(boylar('td[colspan="2"]', "width"), boylar('td[colspan="2"]', "height")),
        tasan: tasan.map((e) => e.textContent),
        tasma: cz.scrollWidth - cz.clientWidth,
      };
    });

for (const [width, onde] of [
  [1366, "ekran"],
  [1366, "tablet"],
  [1366, "telefon"],
  [1024, "ekran"],
  [390, "ekran"],
  [320, "ekran"],
] as const) {
  test(`${width}, ${onde} önde: yazı ≥ 16 px, düğme ≥ 44 px, ders ≥ 44 px, yazı kutusundan taşmaz`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await ac(page);
    if (onde !== "ekran") await kucuk(page, onde).click();
    const olcu = await yaziOlcusu(page);
    expect(olcu.yazi).toBeGreaterThanOrEqual(16);
    expect(olcu.dugme).toBeGreaterThanOrEqual(43.5);
    expect(olcu.ders).toBeGreaterThanOrEqual(44);
    expect(olcu.tasan).toEqual([]);
    expect(olcu.tasma).toBe(0);
  });
}

/** Linux aynı yazıyı birkaç piksel geniş dizer: harf arası 0,025em, satırı yaklaşık %5 uzatır. */
const LINUX_PAYI = "main * { letter-spacing: 0.025em !important; }";

for (const [width, height] of [
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [820, 1180],
  [390, 844],
  [360, 740],
] as const) {
  test(`${width}: yazı %5 geniş dizilse de taşan, sarkan ya da çakışan yok`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    const boy = () => page.locator(".on").evaluate((e) => e.getBoundingClientRect().height);
    const satir = () =>
      page.locator("main h1").evaluate((h) => {
        const { lineHeight } = getComputedStyle(h);
        return Math.round(h.getBoundingClientRect().height / Number.parseFloat(lineHeight));
      });
    const darken = [await boy(), await satir()];
    await page.evaluate((css) => {
      const stil = new CSSStyleSheet();
      stil.replaceSync(css);
      document.adoptedStyleSheets.push(stil);
    }, LINUX_PAYI);
    expect([await boy(), await satir()]).toEqual(darken);
    const cihazlar = width < 704 ? [undefined] : ([undefined, "tablet", "telefon"] as const);
    for (const cihaz of cihazlar) {
      if (cihaz) await kucuk(page, cihaz).click();
      for (const hal of ["duran", "ders elde", "ret"]) {
        if (hal === "ders elde") await goz(page, "A", SALI, 0).click();
        if (hal === "ret") await goz(page, "B", SALI, 0).click();
        const ad = `${cihaz ?? "açılış"}, ${hal}`;
        const olcu = await yaziOlcusu(page);
        expect(olcu.tasan, ad).toEqual([]);
        expect(olcu.tasma, ad).toBe(0);
        expect(await ortulen(page), ad).toEqual([]);
        const kesik = await page.locator(".cz").evaluate((e) => e.scrollHeight - e.clientHeight);
        expect(kesik, ad).toBeLessThanOrEqual(0);
        // Küçük cihazlarda da ad kutusuna sığar.
        const kucukTasan = await sahne(page)
          .locator(".kucuk:visible .ayna-goz:not([data-ortulu]), .kucuk:visible .ayna-gunu")
          .evaluateAll((g) =>
            g.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent),
          );
        expect(kucukTasan, ad).toEqual([]);
      }
      await page.keyboard.press("Escape");
    }
    expect(await tasma(page)).toBeLessThanOrEqual(0);
  });
}

test("yinelenen kimlik yok; küçük cihazlarda kimlik, rol, odak durağı ve canlı bölge yok", async ({
  page,
}) => {
  await ac(page);
  const yinelenen = await page.evaluate(() => {
    const hepsi = [...document.querySelectorAll("[id]")].map((e) => e.id);
    return hepsi.filter((k, i) => hepsi.indexOf(k) !== i);
  });
  expect(yinelenen).toEqual([]);
  await expect(
    sahne(page).locator(".kucuk :is([id], [role], [tabindex], [aria-live], a, button)"),
  ).toHaveCount(0);
  await expect(sahne(page).locator("[aria-live], [role=status], [role=alert]")).toHaveCount(1);
  for (const [cihaz, ad] of [
    ["tablet", "Tablet görünümünü öne getirin"],
    ["telefon", "Telefon görünümünü öne getirin"],
  ] as const) {
    await expect(kucuk(page, cihaz)).toHaveAccessibleName(ad);
  }
});

for (const [width, height] of [
  [1366, 768],
  [390, 844],
] as const) {
  test(`${width}: açılışta düzen kaymaz`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => {
      Object.assign(window, { kayma: 0 });
      new PerformanceObserver((liste) => {
        for (const g of liste.getEntries()) {
          (window as unknown as { kayma: number }).kayma += (
            g as unknown as { value: number }
          ).value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    await ac(page);
    await page.waitForLoadState("networkidle");
    const kayma = await page.evaluate(() => (window as unknown as { kayma: number }).kayma);
    expect(kayma).toBeLessThan(0.01);
  });

  for (const tema of ["açık", "koyu"]) {
    test(`axe ${width}, ${tema}: açılış, ders elde, ret, soru, öne alınan cihaz`, async ({
      page,
    }) => {
      if (tema === "koyu") await koyuSec(page);
      await page.setViewportSize({ width, height });
      await ac(page);
      await axe(page, "açılış");
      await goz(page, "A", SALI, 0).click();
      await axe(page, "ders elde");
      await goz(page, "B", SALI, 0).click();
      await axe(page, "ret");
      await goz(page, "A", SALI, 2).click();
      await axe(page, "soru");
      await parca(page, "soru-evet").click();
      if (width > 1000) {
        for (const c of ["tablet", "telefon"] as const) {
          await kucuk(page, c).click();
          await axe(page, `${c} önde`);
        }
      }
    });
  }
}

test("yazdırmada sahne basılmaz", async ({ page }) => {
  await ac(page);
  await page.emulateMedia({ media: "print" });
  await expect(sahne(page)).toBeHidden();
});
