// İngilizce ve Almanca ürün sayfaları (ADR 0018): axe, dokunma hedefi, taşma, 320 px'te bölünmeyen sözcük, dil değiştirici,
// Yardım araması, büyütme penceresi, "Bağlantıyı kendinize gönderin" ve lisans formu o dilde. Sözcük, boy ve geniş yazı ölçüleri
// Türkçeyle aynı dosyalardadır (e2e/ortak/sozcuk.spec.ts, genis-yazi.spec.ts, yerlesim.spec.ts).
import { expect, test } from "@playwright/test";
import { adres } from "../../src/lib/adres";
import { urunSayfalari, YABANCI_URUN } from "../diller";
import { axe } from "../gosterim";
import { bolunenSozcukler, kucukHedefler, kutulariAc, olc } from "../olcu";

const TURNSTILE = "https://challenges.cloudflare.com/**";

test.use({ reducedMotion: "reduce" });
test.beforeEach(async ({ page }) => {
  await page.route(TURNSTILE, (yol) => yol.abort());
});

for (const yol of YABANCI_URUN) {
  for (const width of [1366, 683, 390]) {
    test(`${yol} ${width}: axe (kutular kapalı ve açık), yana kayma yok, hedefler 44 px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(yol);
      await expect(page.locator("h1")).toHaveCount(1);
      await axe(page, yol);
      expect(await kucukHedefler(page, true)).toEqual([]);
      await kutulariAc(page);
      await axe(page, `${yol} açık`);
      expect((await olc(page)).tasma).toBeLessThanOrEqual(0);
    });
  }

  test(`${yol} koyu görünümde: axe, kutular açık`, async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 844 });
    await page.goto(yol);
    await page.locator("body > header button[aria-pressed]").click();
    await expect(page.locator("html")).toHaveAttribute("data-tema", "koyu");
    await kutulariAc(page);
    await axe(page, `${yol} koyu`);
  });

  test(`${yol} 320: hiçbir sözcük ortasından bölünmez, taşma yok`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto(yol);
    await page.evaluate(() => document.fonts.ready);
    await kutulariAc(page);
    expect(await bolunenSozcukler(page)).toEqual([]);
    expect((await olc(page)).tasma).toBeLessThanOrEqual(0);
  });
}

test("dil değiştirici ürünün aynı sayfasına gider; rehberde çizilmez", async ({ page }) => {
  for (const [i, tr] of urunSayfalari("tr").entries()) {
    await page.goto(tr);
    const baglar = page.locator("body > header .as-diller a");
    const hedefler = (["tr", "en", "de"] as const).map((dil) => urunSayfalari(dil)[i]);
    expect(await baglar.evaluateAll((a) => a.map((e) => e.getAttribute("href")))).toEqual(hedefler);
  }
  await page.goto("/tr/cizelge/lisans/");
  await page.locator("body > header .as-diller a", { hasText: "EN" }).click();
  await expect(page).toHaveURL("/en/cizelge/licence/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/tr/rehber/");
  await expect(page.locator(".as-diller")).toHaveCount(0);
});

const SOZ = {
  en: {
    sorgu: ["double period", "How do I set double lessons (two or three hours in a row)?"],
    bulundu: /^Questions found: \d+\.$/,
    yok: "No question matches these words.",
    buyut: "Weekly timetable screenshot: enlarge",
    dugmeler: ["Enlarge", "Close"],
    kirinti: ["Çizelge", "Licence"],
    gonder: "Send yourself the link",
    elle: "or type asders.net/en/cizelge on your computer",
    bos: "Enter the name of your school or centre. If you have none, enter your own name.",
    tamam: "Thank you. We have received your message.",
    sayi: "Enter a number from 1 to 9999 or leave the field empty.",
    konu: "Something else",
    donus: "Back to ASDers Çizelge",
  },
  de: {
    sorgu: ["Doppelstunde", "Wie lege ich Doppelstunden an (zwei oder drei am Stück)?"],
    bulundu: /^Gefundene Fragen: \d+\.$/,
    yok: "Zu diesen Wörtern gibt es keine Frage.",
    buyut: "Bild: Wochenstundenplan: vergrößern",
    dugmeler: ["Vergrößern", "Schließen"],
    kirinti: ["Çizelge", "Lizenz"],
    gonder: "Link an sich selbst senden",
    elle: "oder am Computer asders.net/de/cizelge eingeben",
    bos: "Geben Sie den Namen Ihrer Einrichtung ein. Haben Sie keine, geben Sie Ihren eigenen Namen ein.",
    tamam: "Vielen Dank, Ihre Nachricht ist angekommen.",
    sayi: "Geben Sie eine Zahl von 1 bis 9999 ein, oder lassen Sie das Feld leer.",
    konu: "Etwas anderes",
    donus: "Zurück zu ASDers Çizelge",
  },
} as const;

for (const dil of ["en", "de"] as const) {
  const s = SOZ[dil];

  test(`${dil}: Yardım araması o dilde bulur; bulunamayınca o dilin formuna gönderir`, async ({
    page,
  }) => {
    await page.goto(adres(dil, "cizelge/yardim/"));
    await page.locator("#suz").fill(s.sorgu[0]);
    await expect(page.locator("[data-suz-durum]")).toHaveText(s.bulundu);
    await expect(page.locator("[data-sonuclar] summary").first()).toHaveText(s.sorgu[1]);
    await page.locator("#suz").fill("qqqxyz");
    await expect(page.locator("[data-suz-durum]")).toContainText(s.yok);
    await expect(page.locator("[data-suz-yaz]")).toHaveAttribute(
      "href",
      `${adres(dil, "iletisim/")}?konu=takildim`,
    );
  });

  test(`${dil}: büyütme penceresi ve kırıntı o dilde; çapa kapalı konuyu açar`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 800 });
    await page.goto(adres(dil, "cizelge/ozellikler/"));
    await page.getByRole("link", { name: s.buyut }).click();
    const pencere = page.locator("dialog[open]");
    await expect(pencere).toBeVisible();
    await expect(pencere.locator("button:visible")).toHaveText([...s.dugmeler]);
    await axe(page, "pencere");
    await page.keyboard.press("Escape");
    await page.goto(adres(dil, "cizelge/lisans/#subeler"));
    await expect(page.locator(".kirinti li")).toHaveText([...s.kirinti]);
    await expect(page.locator("#subeler")).toBeVisible();
  });

  test(`${dil}: iletişimde konu ve dönüş bağlantısı o dilde`, async ({ page }) => {
    await page.goto(adres(dil, "iletisim/?konu=takildim"));
    await expect(page.locator("#iletisim-konu")).toHaveValue("takildim");
    await expect(page.locator("#iletisim-konu option").last()).toHaveText(s.konu);
    await page.getByRole("link", { name: s.donus }).click();
    await expect(page).toHaveURL(adres(dil, "cizelge/"));
  });

  test(`${dil}: lisans formu: hata ve teşekkür o dilde, gövdede dil ve tür gider`, async ({
    page,
    request,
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
    const lisans = adres(dil, "cizelge/lisans/");
    await page.goto(lisans);
    await expect(page.locator(".cf-turnstile")).toHaveAttribute("data-language", dil);
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("#lisans-kurum-hata")).toHaveText(s.bos);
    await axe(page, "hatalı form");
    await page.locator("#lisans-kurum").fill("Test");
    await page.locator("#lisans-ad").fill("Test");
    await page.locator("#lisans-eposta").fill("ad@example.com");
    await page.locator("[data-ek-alanlar] > summary").click();
    await page.locator("#lisans-ogretmen").fill("0");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("#lisans-ogretmen-hata")).toHaveText(s.sayi);
    await page.locator("#lisans-ogretmen").fill("12");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator("#gonderildi")).toBeFocused();
    await expect(page.locator("#gonderildi")).toContainText(s.tamam);
    expect(govde).toMatchObject({ dil, tur: "lisans", kurum: "Test", ogretmen: "12" });
    // Betiksiz gönderim o dilin Lisans sayfasına döner (belirteç yok: e-postaya gidilmez).
    const yanit = await request.post("/api/iletisim", {
      form: { dil, tur: "lisans", kurum: "Test", ad: "Test", eposta: "ad@example.com" },
      maxRedirects: 0,
    });
    expect(yanit.headers().location).toMatch(
      new RegExp(`^${lisans}#(dogrulama-hatasi|cok-fazla)$`),
    );
  });
}

test.describe("dokunmatik", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  for (const dil of ["en", "de"] as const) {
    test(`${dil}: uygulama yerine bağlantı gönderilir; sözler ve adres o dilde`, async ({
      page,
    }) => {
      await page.goto(adres(dil, "cizelge/"));
      const kutu = page.locator(".urun-ilk .as-gonder");
      await expect(kutu.getByRole("button", { name: SOZ[dil].gonder })).toBeVisible();
      await expect(kutu.locator(".as-gonder__adres")).toHaveText(SOZ[dil].elle);
      expect(await kutu.getAttribute("data-metin")).toContain(`https://asders.net/${dil}/cizelge/`);
    });
  }
});
