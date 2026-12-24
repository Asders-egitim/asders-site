// Cihaz sahnesinin görünüşü (ADR 0014; iki hâlde de ana sayfada): üç cihaz, telefonda tek telefon; küçük cihazlar
// etkileşimli hiçbir şeyi örtmez (dikdörtgen kesişimi); ızgara kaydırmadan görünür; ölçüler, axe, düzen kayması.
// Yazı ya da ölçü değişince LINUX_PAYI yerelde 0,045em (%9) ile de denenmeli: CI'ın yazısı zaten %3-4 geniştir.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, goz, koyuSec, kucuk, parca, SALI, sahne } from "../sahne-yollari";

const CIHAZLAR = ["ekran", "tablet", "telefon"] as const;

/** Küçük cihazlarla ve adlarıyla kesişen etkileşimli ögeler, gözler, başlıklar, söz ve düğme. Izgaranın altındaki soluk
 * satırlar ve sağındaki öbür günün ucu sayılmaz: süstür, yan cihazlar oraya biner. */
const ortulen = (page: Page) =>
  sahne(page).evaluate((kok) => {
    const kutu = (e: Element) => e.getBoundingClientRect();
    const kasalar = [...kok.querySelectorAll(".kucuk, .kucuk-ad")]
      .filter((e) => e.getClientRects().length > 0)
      .map(kutu);
    const eylem = [
      ...(kok.parentElement?.querySelectorAll(".sahne-eylem :is(a, button, p)") ?? []),
    ];
    return [
      ...kok.querySelectorAll(
        ".cz :is(th, td, button), .cz-ust, .cz-cubuk, .cz-kisi, .on-ad > span, .sahne-alt > *",
      ),
      ...eylem,
    ]
      .filter((e) => e.getClientRects().length > 0 && !e.closest("[data-devam], .cz-yan"))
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

/** Ölçüler üç dilde de tutar (ADR 0017). Açık hâlde İngilizce ve Almanca ana sayfa aynıdır: bir kez, kapalıda ölçülür. */
const DILLER = ["tr", "en", "de"] as const;
const dildeAc = async (page: Page, dil: (typeof DILLER)[number]) => {
  test.skip(dil !== "tr" && test.info().project.name === "acik", "kapalı hâlde ölçülür");
  await ac(page, `/${dil}/`);
};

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
  for (const dil of DILLER) {
    test(`${dil} ${width}: üç cihaz; hangisi öne gelse öbürleri hiçbir gözü örtmez, sayfa taşmaz`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await dildeAc(page, dil);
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
}

const kutu = (page: Page, secici: string) =>
  page.locator(secici).evaluate((e) => {
    const { left, right, top, bottom, width, height } = e.getBoundingClientRect();
    return { left, right, top, bottom, width, height };
  });

/** Küçük görünüşlerdeki en küçük yazı. */
const kucukYazi = (page: Page) =>
  sahne(page)
    .locator(".kucuk:visible .ayna *")
    .evaluateAll((o) =>
      Math.min(
        ...o
          .filter((e) => e.getClientRects().length > 0)
          .filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()))
          .map((e) => Number.parseFloat(getComputedStyle(e).fontSize)),
      ),
    );

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [820, 1180],
] as const) {
  test(`${width}: yan cihazlar büyük ve okunur, ekranın alt köşelerinin önüne biner`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    const [on, tablet, telefon] = [
      await kutu(page, ".on-kasa"),
      await kutu(page, ".kucuk--tablet .kucuk-kasa"),
      await kutu(page, ".kucuk--telefon .kucuk-kasa"),
    ];
    expect(tablet.width / on.width).toBeGreaterThanOrEqual(0.34);
    expect(telefon.height / on.height).toBeGreaterThanOrEqual(0.7);
    // Binme gözle görülür: tabletin en az üçte biri, telefonun en az 24 pikseli ekranın önündedir.
    expect(tablet.right - on.left).toBeGreaterThan(tablet.width / 3);
    expect(on.right - telefon.left).toBeGreaterThanOrEqual(24);
    for (const k of [tablet, telefon]) {
      expect(k.top).toBeLessThan(on.bottom);
      expect(k.bottom).toBeGreaterThan(on.bottom);
    }
    expect(await kucukYazi(page), "ekran önde").toBeGreaterThanOrEqual(8);
    // Tabletteki düğmenin sözü okunur: yazısız mavi kutu değildir.
    await expect(kucuk(page, "tablet").locator(".ayna-serit > i")).toHaveText("Programı diz");

    await kucuk(page, "telefon").click();
    const onde = await kutu(page, ".on-kasa");
    expect(onde.width / onde.height).toBeLessThanOrEqual(0.52);
    expect(onde.width / onde.height).toBeGreaterThan(0.45);
    expect(await kucukYazi(page), "telefon önde").toBeGreaterThanOrEqual(8);
    await kucuk(page, "tablet").click();
    expect(await kucukYazi(page), "tablet önde").toBeGreaterThanOrEqual(8);
  });
}

for (const [width, height] of [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1280, 720],
  [820, 1180],
] as const) {
  test(`${width}: ızgaranın altında ve sağında boş pay yok; soluk satırlar süstür`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    for (const onde of ["ekran", "tablet"] as const) {
      if (onde !== "ekran") await kucuk(page, onde).click();
      const o = await sahne(page)
        .locator(".cz")
        .evaluate((cz) => {
          const kutu = (s: string) => (cz.querySelector(s) as HTMLElement).getBoundingClientRect();
          const devam = cz.querySelector<HTMLElement>("[data-devam]");
          return {
            cz: cz.getBoundingClientRect().toJSON() as DOMRect,
            hafta: kutu("[data-izgaralar] table").toJSON() as DOMRect,
            devam: kutu("[data-devam]").toJSON() as DOMRect,
            satirlar: kutu("[data-devam] table").toJSON() as DOMRect,
            sutun: [0, 1, 2].map((gun) =>
              Math.abs(
                kutu(`[data-izgaralar] td[data-gun="${gun}"][data-saat="0"]`).left -
                  kutu(`[data-devam] td[data-gun="${gun}"][data-ilk]`).left,
              ),
            ),
            // Aynı öğretmen rengi: haftada dolu, altta soluk.
            renkler: ["[data-izgaralar]", "[data-devam]"].map(
              (s) =>
                getComputedStyle(cz.querySelector(`${s} .cz-kart[data-renk="2"]`) as Element)
                  .backgroundColor,
            ),
            basilir: getComputedStyle(devam as HTMLElement).pointerEvents,
            odaklanan: devam?.querySelectorAll("[tabindex], [id], a, button, [data-saat]").length,
          };
        });
      // Soluk satırlar haftanın hemen altından ekranın altına kadar iner; hafta sağ kenara dayanır.
      expect(o.devam.top, onde).toBeCloseTo(o.hafta.bottom, 0);
      expect(o.devam.bottom, onde).toBeCloseTo(o.cz.bottom, 0);
      expect(o.satirlar.bottom, onde).toBeGreaterThanOrEqual(o.cz.bottom);
      expect(o.hafta.right, onde).toBeCloseTo(o.cz.right, 0);
      for (const kayma of o.sutun) expect(kayma, onde).toBeLessThan(1);
      expect(o.renkler[1], onde).not.toBe(o.renkler[0]);
      expect(o).toMatchObject({ basilir: "none", odaklanan: 0 });
      await expect(sahne(page).locator("[data-devam]")).toHaveAttribute("aria-hidden", "true");
    }
  });
}

test("tablet bilgisayardan biçimiyle ayrılır; öndeki cihazın adı da yazar", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page);
  const kasa = () =>
    sahne(page).evaluate((k) => {
      const [dis, ic] = [".on-kasa", ".cz"].map((s) =>
        (k.querySelector(s) as HTMLElement).getBoundingClientRect(),
      ) as [DOMRect, DOMRect];
      return {
        kenar: Math.round(ic.left - dis.left),
        ust: Math.round(ic.top - dis.top),
        kamera: getComputedStyle(k.querySelector(".on-kasa") as Element, "::after").display,
      };
    });
  const ekran = await kasa();
  await expect(sahne(page).locator(".on-ayak")).toBeVisible();
  await expect(sahne(page).locator(".on-ad")).toHaveText("Bilgisayar", { useInnerText: true });
  await kucuk(page, "tablet").click();
  const tablet = await kasa();
  expect(tablet.kenar).toBeGreaterThanOrEqual(ekran.kenar * 1.5);
  expect(tablet.ust).toBe(tablet.kenar);
  expect([ekran.kamera, tablet.kamera]).toEqual(["none", "block"]);
  await expect(sahne(page).locator(".on-ayak")).toBeHidden();
  await expect(sahne(page).locator(".on-ad")).toHaveText("Tablet", { useInnerText: true });
  await kucuk(page, "telefon").click();
  await expect(sahne(page).locator(".on-ad")).toHaveText("Telefon", { useInnerText: true });
});

for (const [width, height] of [
  [390, 844],
  [360, 740],
  [320, 640],
] as const) {
  test(`${width}: yalnız telefon, tek gün ve öğretmenin haftası; düğmeler iki sırada`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    for (const c of CIHAZLAR) await expect(kucuk(page, c)).toBeHidden();
    await expect(sahne(page).locator("th.cz-gun:visible")).toHaveText("Salı");
    // İlk görünen öğretmenin o gün dersi vardır ve kartın ne olduğu üstünde yazar.
    await expect(sahne(page).locator(".cz .kisi-etiket")).toHaveText(/^Öğretmenin haftası/);
    await expect(sahne(page).locator(".cz [data-ad]")).toHaveText("Elif Avcı");
    await expect(sahne(page).locator(".cz [data-hafta-gunu]").first()).toHaveText(
      "10:00 Say\u00a0A",
    );
    await expect(sahne(page).locator("[data-devam]")).toBeHidden();
    // Üstte durum sözü ve "Geri al", altta gün okları ve "Programı diz".
    const orta = (secici: string) =>
      sahne(page)
        .locator(secici)
        .evaluate((e) => {
          const { top, bottom } = e.getBoundingClientRect();
          return Math.round((top + bottom) / 2);
        });
    const [ust, alt] = [await orta(".cz-cubuk"), await orta("[data-diz]")];
    expect(await orta("[data-geri]")).toBe(ust);
    expect([await orta("[data-onceki]"), await orta("[data-sonraki]")]).toEqual([alt, alt]);
    expect(alt).toBeGreaterThan(ust + 40);
    expect(await tasma(page)).toBeLessThanOrEqual(0);
  });
}

/** Marka tanıtımı ve uygulama birlikte (ADR 0016): başlık en çok iki satır (yüksek telefonda üç), ızgaranın üç sınıf satırı kaydırmadan
 * görünür. CI yazıyı geniş dizer: altında en az 24 px pay kalır. */
for (const [width, height] of [
  [1440, 900],
  [1366, 768],
  [1280, 720],
  [390, 844],
  [390, 664],
] as const) {
  for (const dil of DILLER) {
    test(`${dil} ${width}×${height}: tanıtım en çok ${width < 704 ? "üç" : "iki"} satır, üç sınıf satırı ilk ekranda; öne alınan cihaz kesilmez`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await dildeAc(page, dil);
      const h1 = page.locator("main h1");
      await expect(h1).toBeInViewport({ ratio: 1 });
      const satir = await h1.evaluate(
        (h) => h.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(h).lineHeight),
      );
      expect(Math.round(satir)).toBeLessThanOrEqual(width < 704 ? 3 : 2);
      expect((await kutu(page, "[data-ilk-ekran]:has(h1)")).height).toBeLessThanOrEqual(170);
      const satirlar = sahne(page).locator("[data-izgaralar] tbody tr");
      await expect(satirlar).toHaveCount(3);
      const alt = await satirlar.last().evaluate((e) => e.getBoundingClientRect().bottom);
      expect(height - alt).toBeGreaterThanOrEqual(24);
      expect(await page.evaluate(() => window.scrollY)).toBe(0);
      if (width < 704) return;
      for (const cihaz of ["ekran", "telefon", "tablet"] as const) {
        if (cihaz !== "ekran") await kucuk(page, cihaz).click();
        // Alçak telefonda da öğretmenin haftası kesilmez.
        const kesik = await page.locator(".cz").evaluate((cz) => cz.scrollHeight - cz.clientHeight);
        expect(kesik, cihaz).toBeLessThanOrEqual(0);
      }
    });
  }
}

test("1440×900: söz ve eylem de ilk ekranda", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page);
  await expect(page.locator(".sahne-alt > p")).toBeInViewport({ ratio: 1 });
  const k = await kutu(page, ".sahne-eylem .as-dugme");
  expect(900 - k.bottom).toBeGreaterThanOrEqual(24);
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
  for (const dil of DILLER) {
    test(`${dil} ${width}, ${onde} önde: yazı ≥ 16 px, düğme ≥ 44 px, ders ≥ 44 px, yazı kutusundan taşmaz`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await dildeAc(page, dil);
      if (onde !== "ekran") await kucuk(page, onde).click();
      const olcu = await yaziOlcusu(page);
      expect(olcu.yazi).toBeGreaterThanOrEqual(16);
      expect(olcu.dugme).toBeGreaterThanOrEqual(43.5);
      expect(olcu.ders).toBeGreaterThanOrEqual(44);
      expect(olcu.tasan).toEqual([]);
      expect(olcu.tasma).toBe(0);
    });
  }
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
  for (const dil of DILLER) {
    test(`${dil} ${width}: yazı %5 geniş dizilse de taşan, sarkan ya da çakışan yok`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await dildeAc(page, dil);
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
    ["tablet", "Tableti öne al"],
    ["telefon", "Telefonu öne al"],
    ["ekran", "Bilgisayarı öne al"],
  ] as const) {
    if (cihaz === "ekran") await kucuk(page, "telefon").click();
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
