// İngilizce ve Almanca sayfalar (ADR 0017): axe, dokunma hedefi, taşma, 320 px'te bölünmeyen sözcük, geniş dizilen yazı,
// dil değiştirici, form ve 404. Cihaz sahnesi e2e/ortak/cihazlar.spec.ts'te üç dilde koşar.
import { expect, test } from "@playwright/test";
import { adres } from "../../src/lib/adres";
import { YABANCI_SAYFALAR } from "../diller";
import { axe } from "../gosterim";
import { bolunenSozcukler, kucukHedefler, kutulariAc, olc } from "../olcu";

const TURNSTILE = "https://challenges.cloudflare.com/**";

test.use({ reducedMotion: "reduce" });
test.beforeEach(async ({ page }) => {
  await page.route(TURNSTILE, (yol) => yol.abort());
});

for (const yol of YABANCI_SAYFALAR) {
  for (const width of [1366, 683, 390]) {
    test(`${yol} ${width}: axe, yana kayma yok, hedefler 44 px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(yol);
      if (/contact|kontakt/.test(yol)) {
        await page.locator("#iletisim-ad").focus();
        await expect(page.locator("[data-yedek-uyari]")).toBeVisible();
      }
      await axe(page, yol);
      expect((await olc(page)).tasma).toBeLessThanOrEqual(0);
      expect(await kucukHedefler(page)).toEqual([]);
    });
  }

  test(`${yol} 320: hiçbir sözcük ortasından bölünmez; üst bilgi iki satır`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(yol);
    await page.evaluate(() => document.fonts.ready);
    await kutulariAc(page);
    expect(await bolunenSozcukler(page)).toEqual([]);
    const { tasma, ustBilgi } = await olc(page);
    expect(tasma).toBeLessThanOrEqual(0);
    expect(ustBilgi).toBeLessThanOrEqual(89);
  });

  // CI'ın yazısı yerelden %3-4 geniştir; yerelde 0.045em (%9) ile de denenmeli.
  test(`${yol}: yazı %5 geniş dizilse de düğmeler ve üst bilgi satır artırmaz, taşma olmaz`, async ({
    page,
  }) => {
    const boylar = () =>
      page
        .locator("body > header, main a.as-dugme, .serit__secici")
        .evaluateAll((o) => o.map((e) => Math.round(e.getBoundingClientRect().height)));
    for (const [width, height] of [
      [1920, 1080],
      [1366, 768],
      [1024, 768],
      [390, 844],
      [360, 740],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      const dar = await boylar();
      await page.evaluate(() => {
        const stil = new CSSStyleSheet();
        stil.replaceSync("body * { letter-spacing: 0.025em !important; }");
        document.adoptedStyleSheets.push(stil);
      });
      expect(await boylar(), `${width}`).toEqual(dar);
      expect((await olc(page)).tasma, `${width}`).toBeLessThanOrEqual(0);
    }
  });
}

for (const dil of ["en", "de"]) {
  test(`${dil} 320 ve 360: başlık geniş yazıyla da en çok dört satır; şeridin üç düğmesi yan yana`, async ({
    page,
  }) => {
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 740 });
      await page.goto(`/${dil}/`);
      await page.evaluate(() => document.fonts.ready);
      const dugme = page.locator(".serit__secici button:visible");
      const ustler = await dugme.evaluateAll((d) => d.map((e) => e.getBoundingClientRect().top));
      expect(new Set(ustler).size, `${width}`).toBe(1);
      const satir = await page.locator("main h1").evaluate((h) => {
        const stil = new CSSStyleSheet();
        stil.replaceSync("h1 { letter-spacing: 0.045em !important; }");
        document.adoptedStyleSheets.push(stil);
        return h.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(h).lineHeight);
      });
      expect(Math.round(satir), `${width}`).toBeLessThanOrEqual(4);
    }
  });
}

test("dil değiştirici aynı sayfanın karşılığına gider; açık dil işaretli; karşılığı olmayanda yok", async ({
  page,
}) => {
  await page.goto("/tr/kunye/");
  const ust = page.getByRole("navigation", { name: "Dil", exact: true });
  await expect(ust.getByRole("link")).toHaveText([/^\s*TR/, /^\s*EN/, /^\s*DE/]);
  await expect(ust.locator("[aria-current]")).toHaveText(/^\s*TR/);
  await ust.getByRole("link", { name: /^DE/ }).click();
  await expect(page).toHaveURL("/de/impressum/");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  // Dil yalnız üsttedir (ADR 0023).
  await expect(page.locator("body > footer a[hreflang]")).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Sprache" })
    .getByRole("link", { name: /^EN/ })
    .click();
  await expect(page).toHaveURL("/en/legal-notice/");
  for (const yol of ["/tr/tarz/", "/en/no-such-page/"]) {
    await page.goto(yol);
    await expect(page.locator(".as-diller"), yol).toHaveCount(0);
  }
});

const FORM = {
  en: {
    yol: "/en/contact/",
    haber: "Subject: Release of ASDers Çizelge",
    bos: "Enter your name.",
    tamam: "Thank you. We have received your message.",
    ozet: "Fields missing or incorrect: 3.",
    uyari: "The bot check did not load",
    eylem: "Notify me",
  },
  de: {
    yol: "/de/kontakt/",
    haber: "Betreff: Veröffentlichung von ASDers Çizelge",
    bos: "Geben Sie Ihren Namen ein.",
    tamam: "Vielen Dank, Ihre Nachricht ist angekommen.",
    ozet: "Leere oder falsch ausgefüllte Felder: 3.",
    uyari: "Die Bot-Prüfung konnte nicht geladen werden",
    eylem: "Start-Info erhalten",
  },
} as const;

for (const dil of ["en", "de"] as const) {
  const b = FORM[dil];

  test(`${dil} formu: etiket, hata, özet ve teşekkür o dilde; gövdede dil gider`, async ({
    page,
  }) => {
    await page.route(TURNSTILE, (yol) =>
      yol.fulfill({
        contentType: "text/javascript",
        body: `window.turnstile = { reset() {} };
          document.querySelector(".cf-turnstile").insertAdjacentHTML("beforeend",
            '<input type="hidden" name="cf-turnstile-response" value="deneme">');`,
      }),
    );
    let govde: unknown;
    await page.route("**/api/iletisim", (yol) => {
      govde = yol.request().postDataJSON();
      return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
    });
    await page.goto(b.yol);
    await expect(page.locator(".cf-turnstile")).toHaveAttribute("data-language", dil);
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("#iletisim-ad-hata")).toHaveText(b.bos);
    await expect(page.locator("[data-ozet]")).toHaveText(b.ozet);

    await page.goto(`/${dil}/`);
    await page.getByRole("link", { name: b.eylem }).first().click();
    await expect(page).toHaveURL(`${b.yol}?konu=haber`);
    await expect(page.locator("[data-haber]")).toHaveText(b.haber);
    await page.locator("#iletisim-ad").fill("Test");
    await page.locator("#iletisim-adres").fill("ad@example.com");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("#gonderildi")).toBeFocused();
    await expect(page.locator("#gonderildi")).toContainText(b.tamam);
    expect(govde).toMatchObject({ dil, konu: "haber", ad: "Test", mesaj: "" });
  });

  test(`${dil} formu: robot denetimi açılmazsa uyarı o dilde; betiksiz gönderim o dile döner`, async ({
    page,
    request,
  }) => {
    await page.goto(b.yol);
    await page.locator("#iletisim-ad").focus();
    await expect(page.locator("[data-yedek-uyari]")).toContainText(b.uyari);
    const yanit = await request.post("/api/iletisim", {
      form: { dil, ad: "Test", adres: "ad@example.com", mesaj: "Test" },
      maxRedirects: 0,
    });
    expect(yanit.headers().location).toMatch(
      new RegExp(`^${b.yol}#(hata|dogrulama-hatasi|cok-fazla)$`),
    );
  });
}

test("404 adresin dilindedir; kapalı alt sayfa o dilin ana sayfasına gider", async ({
  page,
  request,
}) => {
  for (const [yol, dil] of [
    ["/en/a/b/", "en"],
    ["/de/keine-seite/", "de"],
    ["/fr/", "tr"],
  ] as const) {
    const yanit = await page.goto(yol);
    expect(yanit?.status(), yol).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", dil);
  }
  for (const dil of ["en", "de"] as const) {
    const yanit = await request.get(adres(dil, "cizelge/yardim/"), { maxRedirects: 0 });
    expect(yanit.status()).toBe(302);
    expect(yanit.headers().location).toBe(`/${dil}/#urunler`);
  }
});
