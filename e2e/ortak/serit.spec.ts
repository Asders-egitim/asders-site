// Ürün şeridi (ADR 0020): kendiliğinden kayar, sondan başa döner; fare üstündeyken, klavye odağındayken, ekranda
// değilken ve "durdur"a basılınca bekler; azaltılmış harekette kaymaz. Görünmeyen slayta klavye girmez.
import { expect, type Page, test } from "@playwright/test";
import { ac, axe, cihaz, gosterimiKoy, koyuSec, serit } from "../gosterim";

const ad = (page: Page, n: number) => page.locator(`[data-serit-git="${n}"]`);
const etkin = (page: Page) =>
  page
    .locator("[data-serit-git]")
    .evaluateAll((d) => d.findIndex((x) => x.getAttribute("aria-current") === "true"));
const kayar = (page: Page) => serit(page).evaluate((s) => s.hasAttribute("data-kayar"));
/** Çizginin dolmasını beklemeden sona getirir: süre 7 saniyeden uzundur, davranış aynıdır. */
const cizgiyiDoldur = (page: Page) =>
  page.evaluate(() => {
    for (const a of document.getAnimations()) {
      const oge = (a.effect as KeyframeEffect | null)?.target;
      if (oge?.matches("[data-serit-git]") && a.playState === "running") a.finish();
    }
  });
/** Slaytların pencerede görünen eni (px). */
const gorunen = (page: Page) =>
  page.locator("[data-serit-pencere]").evaluate((y) => {
    const { left, right } = y.getBoundingClientRect();
    return [...y.querySelectorAll(".slayt")].map((s) => {
      const k = s.getBoundingClientRect();
      return Math.round(Math.max(0, Math.min(k.right, right) - Math.max(k.left, left)));
    });
  });
const seride = (page: Page) =>
  serit(page).evaluate((s) => s.scrollIntoView({ block: "start", behavior: "instant" }));

test.describe("hareketli", () => {
  test.use({ viewport: { width: 1366, height: 900 } });

  test("kendiliğinden kayar, üçüncüden sonra başa döner", async ({ page }) => {
    await ac(page);
    await seride(page);
    await expect.poll(() => kayar(page)).toBe(true);
    for (const sira of [1, 2, 0]) {
      await cizgiyiDoldur(page);
      await expect.poll(() => etkin(page)).toBe(sira);
    }
  });

  test("ürün adları ekrandan çıkınca kaymaz: uygulamaya bakanın önünden ürün gitmez", async ({
    page,
  }) => {
    await ac(page);
    await seride(page);
    await expect.poll(() => kayar(page)).toBe(true);
    await page.locator(".cihazlar__alan").evaluate((a) => {
      window.scrollTo({ top: a.getBoundingClientRect().top + scrollY - 80, behavior: "instant" });
    });
    await expect.poll(() => kayar(page)).toBe(false);
  });

  test("fare üstündeyken durur, gidince sürer; klavye odağı da durdurur", async ({ page }) => {
    await ac(page);
    await seride(page);
    await expect.poll(() => kayar(page)).toBe(true);
    await serit(page).locator("h2").first().hover();
    await expect.poll(() => kayar(page)).toBe(false);
    const durum = await ad(page, 0).evaluate(
      (d) => getComputedStyle(d, "::after").animationPlayState,
    );
    expect(durum).toBe("paused");
    await page.mouse.move(2, 2);
    await expect.poll(() => kayar(page)).toBe(true);
    await page.keyboard.press("Tab");
    await ad(page, 0).focus();
    await expect.poll(() => kayar(page)).toBe(false);
  });

  test("durdur düğmesi: adı değişir, şerit fare gitse de bekler; yeniden basınca kayar", async ({
    page,
  }) => {
    await ac(page);
    await seride(page);
    const dur = page.locator("[data-serit-dur]");
    await expect(dur).toHaveAttribute("aria-label", "Kaymayı durdur");
    await dur.click();
    await expect(dur).toHaveAttribute("aria-label", "Kendiliğinden kaysın");
    await page.mouse.move(2, 2);
    expect(await kayar(page)).toBe(false);
    await dur.click();
    await page.mouse.move(2, 2);
    await expect.poll(() => kayar(page)).toBe(true);
  });

  test("ekranda değilken bekler", async ({ page }) => {
    await ac(page);
    await seride(page);
    await expect.poll(() => kayar(page)).toBe(true);
    await page.evaluate(() => scrollTo({ top: 99_999, behavior: "instant" }));
    await expect.poll(() => kayar(page)).toBe(false);
  });

  test("uygulama açılınca şerit bir daha kendiliğinden kaymaz", async ({ page }) => {
    await gosterimiKoy(page);
    await ac(page);
    await seride(page);
    await cihaz(page, "ekran").locator("[data-cihaz-ac]").click();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    await page.mouse.move(2, 2);
    await expect(serit(page)).toHaveAttribute("data-durdu", "");
    expect(await kayar(page)).toBe(false);
  });
});

test.describe("azaltılmış hareket", () => {
  test.use({ reducedMotion: "reduce" });

  test("çizgi dolmaz, durdur düğmesi gerekmez", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await ac(page);
    await seride(page);
    const canlandirma = await ad(page, 0).evaluate(
      (d) => getComputedStyle(d, "::after").animationName,
    );
    expect(canlandirma).toBe("none");
    await expect(page.locator("[data-serit-dur]")).toBeHidden();
  });

  for (const [width, height] of [
    [1366, 768],
    [820, 1180],
    [390, 844],
    [320, 640],
  ] as const) {
    test(`${width}: ad ürüne götürür, oklar iki uçta da döner; tek slayt görünür`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await ac(page);
      const tek = async (n: number) => {
        await expect.poll(() => etkin(page)).toBe(n);
        await expect.poll(async () => (await gorunen(page)).filter((g) => g > 1).length).toBe(1);
        expect((await gorunen(page))[n]).toBeGreaterThan(width * 0.75);
        const kapali = await page
          .locator(".slayt")
          .evaluateAll((s) => s.map((x) => (x as HTMLElement).inert));
        expect(kapali).toEqual([0, 1, 2].map((i) => i !== n));
      };
      await tek(0);
      await ad(page, 2).click();
      await tek(2);
      await page.locator('[data-serit-ok="1"]').click();
      await tek(0);
      await page.locator('[data-serit-ok="-1"]').click();
      await tek(2);
      await ad(page, 1).click();
      await tek(1);
    });
  }

  for (const tema of ["açık", "koyu"]) {
    for (const width of [1366, 390]) {
      test(`axe ${width}, ${tema}: üç ürün de`, async ({ page }) => {
        if (tema === "koyu") await koyuSec(page);
        await page.setViewportSize({ width, height: 844 });
        await ac(page);
        for (const n of [0, 1, 2]) {
          await ad(page, n).click();
          await expect.poll(() => etkin(page)).toBe(n);
          await axe(page, `${n}. ürün`);
        }
      });
    }
  }

  test("hazırlanan ürünler: soru şıkkı seçilir; yalnız ad ve durum yazar", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await ac(page);
    await ad(page, 2).click();
    const slayt = page.locator(".slayt").nth(2);
    await expect(slayt.locator("h2")).toHaveText("Soru üretim atölyesi");
    await expect(slayt).toContainText("Hazırlanıyor");
    await expect(slayt.locator("a")).toHaveCount(0);
  });
});

test.describe("parmakla", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("kaydırınca sıradaki ürün gelir ve şerit kendiliğinden kaymayı bırakır", async ({
    page,
  }) => {
    await ac(page);
    const h2 = page.locator(".slayt h2").first();
    await h2.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
    const y = ((await h2.boundingBox())?.y ?? 0) + 10;
    const oturum = await page.context().newCDPSession(page);
    const dokun = (type: "touchStart" | "touchMove" | "touchEnd", x?: number) =>
      oturum.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x === undefined ? [] : [{ x, y }],
      });
    await dokun("touchStart", 330);
    for (let x = 320; x >= 60; x -= 10) await dokun("touchMove", x);
    await dokun("touchEnd");
    await expect.poll(() => etkin(page)).toBe(1);
    await expect(serit(page)).toHaveAttribute("data-durdu", "");
  });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("düğmeler gizli; öbür ürünler sayfadadır, uygulamanın görüntüsü durur", async ({ page }) => {
    await page.goto("/tr/");
    await expect(page.locator("[data-serit-dugmeler]")).toBeHidden();
    await expect(page.locator(".slayt h2").first()).toContainText("Çizelge");
    await expect(page.getByRole("heading", { name: "Soru üretim atölyesi" })).toBeVisible();
    await expect(page.locator("[data-cihaz-ac]").first()).toBeHidden();
    await expect(page.locator(".cihaz--ekran img").first()).toBeVisible();
  });
});
