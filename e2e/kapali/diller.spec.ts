// İngilizce ve Almanca sayfalar (ADR 0017): axe, dokunma hedefi, taşma, 320 px'te bölünmeyen sözcük, geniş dizilen yazı,
// dil değiştirici, dildeki sahne, form ve 404. Sahnenin ölçüleri e2e/ortak/sahne.spec.ts'te üç dilde koşar.
import { expect, type Page, test } from "@playwright/test";
import { YABANCI_SAYFALAR } from "../diller";
import { kutulariAc, olc } from "../olcu";
import { ac, axe, cubuk, goz, kucuk, parca, sahne } from "../sahne-yollari";

const TURNSTILE = "https://challenges.cloudflare.com/**";

test.use({ reducedMotion: "reduce" });
test.beforeEach(async ({ page }) => {
  await page.route(TURNSTILE, (yol) => yol.abort());
});

const kucukHedefler = (page: Page) =>
  page.locator("a:not(.as-atla), button, input:not([type=hidden]), textarea").evaluateAll((o) =>
    o
      .map((e) => ({ ad: e.textContent?.trim() || e.id, k: e.getBoundingClientRect() }))
      .filter(({ k }) => k.width > 0 && (k.height < 43.5 || k.width < 43.5))
      .map(({ ad, k }) => `${ad} ${Math.round(k.width)}x${Math.round(k.height)}`),
  );

/** Ortasından bölünen sözcükler; tire ve eğik çizgiden bölünmek olağandır. */
const bolunenSozcukler = (page: Page) =>
  page.evaluate(() => {
    const sonuc: string[] = [];
    const gezgin = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let d = gezgin.nextNode(); d; d = gezgin.nextNode()) {
      if (d.parentElement?.closest("script, style, .as-gorunmez, .kucuk")) continue;
      for (const m of (d.textContent ?? "").matchAll(/[\p{L}\p{N}’]+/gu)) {
        const alan = document.createRange();
        alan.setStart(d, m.index);
        alan.setEnd(d, m.index + m[0].length);
        const satirlar = new Set(
          [...alan.getClientRects()].filter((k) => k.width > 0.5).map((k) => Math.round(k.top / 4)),
        );
        if (satirlar.size > 1) sonuc.push(m[0]);
      }
    }
    return sonuc;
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
  test(`${yol}: yazı %5 geniş dizilse de düğme ve ana sayfanın başlığı satır artırmaz, taşma olmaz`, async ({
    page,
  }) => {
    const boylar = () =>
      page
        .locator(
          `body > header, main a.as-dugme, .as-serit__secici${yol.length === 4 ? ", main h1" : ""}`,
        )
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
  test(`${dil} 320 ve 360: tanıtım %9 geniş yazıyla da en çok iki satır; şeridin iki düğmesi yan yana`, async ({
    page,
  }) => {
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 740 });
      await page.goto(`/${dil}/`);
      await page.evaluate(() => document.fonts.ready);
      const dugme = page.locator(".as-serit__secici button:visible");
      const ustler = await dugme.evaluateAll((d) => d.map((e) => e.getBoundingClientRect().top));
      expect(new Set(ustler).size, `${width}`).toBe(1);
      const satir = await page.locator("main h1").evaluate((h) => {
        const stil = new CSSStyleSheet();
        stil.replaceSync("h1 { letter-spacing: 0.045em !important; }");
        document.adoptedStyleSheets.push(stil);
        return h.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(h).lineHeight);
      });
      expect(Math.round(satir), `${width}`).toBeLessThanOrEqual(2);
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
  await page.getByRole("navigation", { name: "Sprache wählen" }).getByText("English").click();
  await expect(page).toHaveURL("/en/legal-notice/");
  for (const yol of ["/tr/tarz/", "/en/no-such-page/"]) {
    await page.goto(yol);
    await expect(page.locator(".as-diller"), yol).toHaveCount(0);
  }
});

const SAHNE = {
  en: {
    gunler: ["Monday", "Tuesday", "Wednesday"],
    ilk: "Mon–Wed",
    son: "Wed–Fri",
    hazir: "Timetable done",
    yesil: "Click a green hour with a dot. ⇄ swaps lessons.",
    duyuru: "Showing Wednesday–Friday.",
    onde: "Phone in front.",
    kart: "Avcı Bio",
    ders: "10:00 12-A",
    tek: "Fri",
  },
  de: {
    gunler: ["Montag", "Dienstag", "Mittwoch"],
    ilk: "Mo–Mi",
    son: "Mi–Fr",
    hazir: "Plan fertig",
    yesil: "Grüne Stunde mit Punkt anklicken. ⇄ tauscht die Stunden.",
    duyuru: "Angezeigt: Mittwoch–Freitag.",
    onde: "Telefon ist vorn.",
    kart: "Avcı Bio",
    ders: "10:00 12-A",
    tek: "Fr",
  },
} as const;

for (const dil of ["en", "de"] as const) {
  const b = SAHNE[dil];

  test(`${dil} sahnesi: beş günlük hafta, ders taşınır, bütün sözler o dilde`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    const metin = await (await page.request.get(`/${dil}/`)).text();
    await ac(page, `/${dil}/`);
    const dersler = await sahne(page)
      .locator('[data-ders]:not([data-ders=""])')
      .evaluateAll((d) => d.map((x) => (x as HTMLElement).dataset.ders));
    expect(dersler).toEqual([...metin.matchAll(/data-ders="([^"]+)"/g)].map((e) => e[1]));
    await expect(sahne(page).locator("th.cz-gun:visible")).toHaveText(b.gunler);
    await expect(cubuk(page)).toHaveText(b.hazir);
    await expect(goz(page, "A", 0, 0).locator(".cz-kart")).toHaveText(b.kart);

    // İkinci sayfa da üç gündür: çarşambadan cumaya; küçük tablet aynı günleri gösterir.
    await expect(parca(page, "aralik")).toHaveText(b.ilk);
    await parca(page, "sonraki").click();
    await expect(parca(page, "aralik")).toHaveText(b.son);
    await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(3);
    await expect(parca(page, "sonraki")).toHaveAttribute("aria-disabled", "true");
    await expect(sahne(page).locator("[data-durum]")).toHaveText(b.duyuru);
    const tablet = kucuk(page, "tablet").locator("[data-ayna-gunu]");
    await expect(tablet.first()).toHaveText(b.gunler[2]);
    // Ortak günde (çarşamba) alınan ders sayfayı çevirmez.
    await goz(page, "A", 2, 0).click();
    await expect(parca(page, "aralik")).toHaveText(b.son);
    await expect(tablet.first()).toHaveText(b.gunler[2]);
    await page.keyboard.press("Escape");
    await expect(parca(page, "aralik")).toHaveText(b.son);
    await parca(page, "onceki").click();
    await expect(parca(page, "aralik")).toHaveText(b.ilk);
    await expect(parca(page, "onceki")).toHaveAttribute("aria-disabled", "true");

    await goz(page, "A", 0, 0).click();
    await expect(cubuk(page)).toHaveText(b.yesil);
    await sahne(page).locator('td[data-isaret="olur"]:visible').first().click();
    await expect(cubuk(page)).toHaveText(b.hazir);
    await parca(page, "geri").click();
    await expect(goz(page, "A", 0, 0).locator(".cz-kart")).toHaveText(b.kart);

    await kucuk(page, "telefon").click();
    await expect(sahne(page).locator("[data-durum]")).toHaveText(b.onde);
    await expect(sahne(page).locator(".cz [data-hafta-gunu]")).toHaveCount(5);
    await expect(sahne(page).locator(".cz [data-hafta-gunu]").first()).toHaveText(b.ders);
    for (let i = 0; i < 4; i++) await parca(page, "sonraki").click();
    await expect(parca(page, "aralik")).toHaveText(b.tek);
    await expect(parca(page, "sonraki")).toHaveAttribute("aria-disabled", "true");
    await axe(page, "telefon önde");
  });

  test(`${dil} sahnesi: klavyeyle haftanın sonuna ve sınıflar arasında gidilir`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await ac(page, `/${dil}/`);
    await goz(page, "A", 0, 0).focus();
    await page.keyboard.press("End");
    await expect(goz(page, "A", 4, 6)).toBeFocused();
    await expect(parca(page, "aralik")).toHaveText(b.son);
    await page.keyboard.press("ArrowDown");
    await expect(goz(page, "B", 4, 6)).toBeFocused();
    await page.keyboard.press("Home");
    await expect(goz(page, "B", 0, 0)).toBeFocused();
  });
}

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
    eylem: "Info zum Start",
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
    await page.getByRole("link", { name: b.eylem }).click();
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

test("404 adresin dilindedir; kapalı ürün adresi o dilin ana sayfasına gider", async ({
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
  for (const dil of ["en", "de"]) {
    const yanit = await request.get(`/${dil}/cizelge/`, { maxRedirects: 0 });
    expect(yanit.status()).toBe(302);
    expect(yanit.headers().location).toBe(`/${dil}/#urunler`);
  }
});
