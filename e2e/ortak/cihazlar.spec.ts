// Cihaz sahnesi (ADR 0020), ana sayfada ve Çizelge sayfasında: üç cihaz, öndekinde uygulama kendiliğinden açılır (ADR 0023);
// açılmazsa görüntü kalır, düğmeyle denenince söylenir; görünüm değişince uygulama yeniden yüklenir. Örnekteki kâğıdın
// PDF'i sitede iner, odak uygulamadayken halka yanar (ADR 0024).
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import {
  ac,
  axe,
  cihaz,
  cihazSec,
  gosterimiKoy,
  ihlaller,
  iletilerIslendi,
  ornekten,
  uygulamayaDokun,
} from "../gosterim";

test.use({ reducedMotion: "reduce" });

const YOLLAR = ["/tr/", "/tr/cizelge/"];
const SOZ = {
  tr: { dene: "Canlı deneyin", adlar: ["Bilgisayar", "Tablet", "Telefon"] },
  en: { dene: "Try it live", adlar: ["Computer", "Tablet", "Phone"] },
  de: { dene: "Live ausprobieren", adlar: ["Computer", "Tablet", "Smartphone"] },
} as const;

for (const yol of YOLLAR) {
  test(`${yol}: kıpırdamadan istek gitmez; fare oynayınca düğmesiz açılır, odağı çalmaz`, async ({
    page,
  }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 1400 });
    await ac(page, yol);
    await page.waitForTimeout(400);
    expect(istenen).toEqual([]);
    await page.mouse.move(300, 300);
    await cihaz(page, "ekran").scrollIntoViewIfNeeded();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen).toHaveLength(1);
    expect(istenen[0]).toContain("gosterim.asders.net");
    await expect(cihaz(page, "ekran").locator("iframe")).not.toBeFocused();
    // Kullanılmadan yandaki cihazlar yerinde kalır; uygulamadan "dokunuldu" gelince kenara çekilir.
    await expect(cihaz(page, "ekran")).not.toHaveAttribute("data-kullaniliyor");
    await uygulamayaDokun(page, "ekran");
    expect(await ihlaller(page)).toEqual([]);
  });

  test(`${yol}: seçilen cihaz öne gelir; yandaki cihaza tıklamak da öne alır; tablet kâğıtla açılır`, async ({
    page,
  }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await ac(page, yol);
    await cihazSec(page, "tablet").click();
    await expect(cihaz(page, "tablet")).toHaveAttribute("data-yer", "orta");
    await expect(cihazSec(page, "tablet")).toHaveAttribute("aria-pressed", "true");
    await expect(cihazSec(page, "ekran")).toHaveAttribute("aria-pressed", "false");
    await cihaz(page, "telefon").click();
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-yer", "orta");
    await axe(page, "telefon önde");
    await expect(cihaz(page, "telefon")).toHaveAttribute("data-canli", "");
    await cihazSec(page, "tablet").click();
    await expect(cihaz(page, "tablet")).toHaveAttribute("data-canli", "");
    // Tablet kâğıtla, telefon Program'la açıldı.
    expect(istenen.filter((u) => u.includes("sayfa=kagit"))).toHaveLength(1);
    expect(istenen.some((u) => !u.includes("sayfa="))).toBe(true);
  });

  for (const width of [390, 320]) {
    test(`${yol} ${width}: yalnız telefon görünür, sayfa taşmaz`, async ({ page }) => {
      await gosterimiKoy(page);
      await page.setViewportSize({ width, height: 844 });
      await ac(page, yol);
      await expect(cihaz(page, "telefon")).toBeVisible();
      await expect(cihaz(page, "ekran")).toBeHidden();
      await expect(cihaz(page, "tablet")).toBeHidden();
      await expect(cihazSec(page, "tablet")).toBeHidden();
      await page.mouse.move(100, 300);
      await cihaz(page, "telefon").scrollIntoViewIfNeeded();
      await expect(cihaz(page, "telefon")).toHaveAttribute("data-canli", "");
      const k = await cihaz(page, "telefon").boundingBox();
      expect(k?.x ?? -1).toBeGreaterThanOrEqual(0);
      expect((k?.x ?? 0) + (k?.width ?? width)).toBeLessThanOrEqual(width);
    });
  }
}

for (const dil of ["tr", "en", "de"] as const) {
  test(`${dil}: sözler ve uygulamanın dili sayfanınki`, async ({ page }) => {
    const istenen = await gosterimiKoy(page);
    await page.setViewportSize({ width: 1366, height: 900 });
    await ac(page, `/${dil}/cizelge/`);
    await expect(page.locator("[data-cihaz-sec]")).toHaveText([...SOZ[dil].adlar]);
    const perde = cihaz(page, "ekran").locator("[data-cihaz-ac]");
    await expect(perde).toHaveText(SOZ[dil].dene);
    await page.mouse.move(100, 300);
    await cihaz(page, "ekran").scrollIntoViewIfNeeded();
    await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
    expect(istenen[0]).toContain(`dil=${dil}`);
  });
}

test("sahne ekrandan çıkınca uygulama uyur; görünüm değişince uygulama o görünümle yeniden yüklenir", async ({
  page,
}) => {
  const istenen = await gosterimiKoy(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await uygulamayaDokun(page, "ekran");
  await page.evaluate(() => scrollTo(0, 99_999));
  await expect(ekran).not.toHaveAttribute("data-kullaniliyor");
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("header").getByRole("button", { name: "Koyu renk" }).click();
  await expect(ekran.locator('iframe[src*="tema=koyu"]')).toHaveCount(1);
  await expect(ekran.locator(".cihaz__resim--koyu")).toBeVisible();
  await expect(ekran.locator(".cihaz__resim--acik")).toBeHidden();
  await ekran.scrollIntoViewIfNeeded();
  await expect(ekran).toHaveAttribute("data-canli", "");
  expect(istenen.filter((u) => u.includes("tema=koyu"))).toHaveLength(1);
});

test("uygulama açılmazsa görüntü kalır ve yeniden denenebilir", async ({ page }) => {
  await page.clock.install();
  await gosterimiKoy(page, false);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await ekran.locator("[data-cihaz-ac]").click();
  await expect(ekran.locator("[data-soz]")).toHaveText("Açılıyor…");
  await page.clock.fastForward(13_000);
  await expect(ekran.locator("[data-soz]")).toHaveText("Şu an açılamadı. Yeniden deneyin.");
  await expect(ekran.locator("img:visible")).toHaveCount(1);
  await expect(ekran).not.toHaveAttribute("data-canli");
});

test("telefonda gizli cihazların görüntüsü inmez", async ({ page }) => {
  const inen: string[] = [];
  const hatalar: string[] = [];
  page.on("console", (m) => m.type() === "error" && hatalar.push(m.text()));
  page.on("request", (r) => {
    if (/\/(ekran|tablet|telefon)-tr-/.test(r.url())) inen.push(r.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tr/cizelge/", { waitUntil: "networkidle" });
  expect(inen.length).toBeGreaterThan(0);
  expect(inen.filter((u) => !u.includes("/telefon-"))).toEqual([]);
  expect(hatalar).toEqual([]);
});

test("örnekteki kâğıt basışın ardından sitede PDF olarak iner; basılmadan, art arda ve PDF olmayan inmez (ADR 0024)", async ({
  page,
}) => {
  const KAGIT = "Örnek okul – Mehmet Çelik – 2026-12-25 20.16.pdf";
  const baslayanlar = () =>
    page.evaluate(() => (window as unknown as { baslayan: string[] }).baslayan);
  // Playwright'ın her komutu basış sayılır: "ziyaretçi az önce bir şeye bastı mı" bilgisi testte elle verilir.
  // Gerçek basışın çerçeveden siteye geçtiği üç tarayıcı motorunda ayrıca denendi (ADR 0024).
  await page.addInitScript(() => {
    Object.defineProperty(Navigator.prototype, "userActivation", {
      get: () => ({ isActive: (window as unknown as { basildi?: boolean }).basildi === true }),
    });
  });
  const basildi = (deger: boolean) =>
    page.evaluate((d) => Object.assign(window, { basildi: d }), deger);
  await gosterimiKoy(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  // Sitenin başlattığı her indirme: bağlantıya basış iletiyle aynı anda olur.
  await page.evaluate(() => {
    const baslayan: string[] = [];
    Object.assign(window, { baslayan });
    const asil = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function tikla(this: HTMLAnchorElement) {
      if (this.download) baslayan.push(this.download);
      asil.call(this);
    };
  });
  await uygulamayaDokun(page, "ekran");
  // Ziyaretçi az önce bir şeye basmadı: örnek kendi başına dosya indiremez.
  await basildi(false);
  await ornekten(page, "ekran", { tur: "gosterim-pdf", ad: KAGIT, metin: "%PDF-1.4\n%%EOF" });
  await iletilerIslendi(page, "ekran");
  expect(await baslayanlar()).toEqual([]);

  await basildi(true);
  await ornekten(page, "ekran", { tur: "gosterim-pdf", ad: "kacak.pdf", metin: "<html>değil" });
  await ornekten(page, "ekran", { tur: "gosterim-hazir", ad: "kacak.pdf", metin: "%PDF-1.4" });
  const bekle = page.waitForEvent("download");
  await ornekten(page, "ekran", { tur: "gosterim-pdf", ad: KAGIT, metin: "%PDF-1.4\n%%EOF" });
  const inen = await bekle;
  expect(inen.suggestedFilename()).toBe(KAGIT);
  expect(readFileSync(await inen.path(), "utf8")).toBe("%PDF-1.4\n%%EOF");
  // Hemen ardından gelen ikinci dosya inmez: iki indirme arasında en az bir saniye geçer.
  await ornekten(page, "ekran", {
    tur: "gosterim-pdf",
    ad: "ikinci.pdf",
    metin: "%PDF-1.4\n%%EOF",
  });
  await iletilerIslendi(page, "ekran");
  expect(await baslayanlar()).toEqual([KAGIT]);
  // Yana geçen cihazdan dosya inmez (süre dolmuş olsa da); yeniden öne gelince iner.
  await cihazSec(page, "tablet").click();
  await page.waitForTimeout(1100);
  await ornekten(page, "ekran", {
    tur: "gosterim-pdf",
    ad: "yandan.pdf",
    metin: "%PDF-1.4\n%%EOF",
  });
  await iletilerIslendi(page, "ekran");
  expect(await baslayanlar()).toEqual([KAGIT]);
  await cihazSec(page, "ekran").click();
  await expect(cihaz(page, "ekran")).toHaveAttribute("data-canli", "");
  await ornekten(page, "ekran", { tur: "gosterim-pdf", ad: "onde.pdf", metin: "%PDF-1.4\n%%EOF" });
  await iletilerIslendi(page, "ekran");
  expect(await baslayanlar()).toEqual([KAGIT, "onde.pdf"]);
  expect(await ihlaller(page)).toEqual([]);
});

test("klavyeyle gezenin odağı uygulamadayken cihazın çevresinde halka yanar; fareyle yanmaz (ADR 0024)", async ({
  page,
}) => {
  await gosterimiKoy(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  await uygulamayaDokun(page, "ekran");
  const ekran = cihaz(page, "ekran");
  const cam = ekran.locator(".cihaz__cam");
  await expect(cam).toHaveCSS("outline-style", "none");
  // Sitede Tab'la gezen: odak uygulamaya geçince yanar, çıkınca söner.
  await page.locator("header a").first().focus();
  await page.keyboard.press("Tab");
  await ornekten(page, "ekran", { tur: "gosterim-odak" });
  await expect(ekran).toHaveAttribute("data-odak", "");
  await expect(cam).toHaveCSS("outline-style", "solid");
  // Odakla ilgisi olmayan ileti halkayı söndürmez.
  await ornekten(page, "ekran", { tur: "gosterim-dokunuldu" });
  await iletilerIslendi(page, "ekran");
  await expect(ekran).toHaveAttribute("data-odak", "");
  await ornekten(page, "ekran", { tur: "gosterim-odaksiz" });
  await expect(ekran).not.toHaveAttribute("data-odak");
  await expect(cam).toHaveCSS("outline-style", "none");
  // Sitede fareye geçen: son girdi klavye değildir, gelen odak halkayı yakmaz.
  await page.locator("h1").click();
  await ornekten(page, "ekran", { tur: "gosterim-odak" });
  await iletilerIslendi(page, "ekran");
  await expect(ekran).not.toHaveAttribute("data-odak");
  // Tab uygulamanın içinde basıldı: yanar. Uygulamaya fareyle basılınca söner ve dönen odak yakmaz.
  await ornekten(page, "ekran", { tur: "gosterim-odak", girdi: "klavye" });
  await expect(ekran).toHaveAttribute("data-odak", "");
  await ornekten(page, "ekran", { tur: "gosterim-odaksiz", girdi: "fare" });
  await expect(ekran).not.toHaveAttribute("data-odak");
  await ornekten(page, "ekran", { tur: "gosterim-odak" });
  await iletilerIslendi(page, "ekran");
  await expect(ekran).not.toHaveAttribute("data-odak");
  // Uygulamanın bildirdiği girdi akılda kalır. Sitede Tab'dan sonra uygulamaya fareyle basıldı: dönen odak yakmaz.
  await page.keyboard.press("Tab");
  await ornekten(page, "ekran", { tur: "gosterim-odaksiz", girdi: "fare" });
  await ornekten(page, "ekran", { tur: "gosterim-odak" });
  await iletilerIslendi(page, "ekran");
  await expect(ekran).not.toHaveAttribute("data-odak");
  // Tersi: sitede fareden sonra uygulamada Tab'a basıldı; pencereden çıkıp dönen odak yakar.
  await page.locator("h1").click();
  await ornekten(page, "ekran", { tur: "gosterim-odak", girdi: "klavye" });
  await ornekten(page, "ekran", { tur: "gosterim-odaksiz" });
  await expect(ekran).not.toHaveAttribute("data-odak");
  await ornekten(page, "ekran", { tur: "gosterim-odak" });
  await expect(ekran).toHaveAttribute("data-odak", "");
  // Yana geçen cihazda işaret kalmaz.
  await ornekten(page, "ekran", { tur: "gosterim-odak", girdi: "klavye" });
  await expect(ekran).toHaveAttribute("data-odak", "");
  await cihazSec(page, "tablet").click();
  await expect(ekran).not.toHaveAttribute("data-odak");
  await ornekten(page, "ekran", { tur: "gosterim-odak", girdi: "klavye" });
  await iletilerIslendi(page, "ekran");
  await expect(ekran).not.toHaveAttribute("data-odak");
});

for (const dugmede of [true, false]) {
  test(`örnek kendiliğinden açılırken odak ${dugmede ? "düğmedeyse uygulamaya geçer" : "başka yerdeyse yerinde kalır"}`, async ({
    page,
  }) => {
    await gosterimiKoy(page, true, true);
    await page.setViewportSize({ width: 1440, height: 900 });
    await ac(page, "/tr/cizelge/");
    const ekran = cihaz(page, "ekran");
    const odakli = dugmede ? ekran.locator("[data-cihaz-ac]") : cihazSec(page, "tablet");
    await odakli.focus();
    await ornekten(page, "ekran", { tur: "gosterim-hazir" });
    await expect(ekran).toHaveAttribute("data-canli", "");
    await expect(dugmede ? ekran.locator("iframe") : odakli).toBeFocused();
    // Kendiliğinden açılan örnek kullanılmış sayılmaz: içi dokunulana dek kaymaz.
    await expect(ekran).not.toHaveAttribute("data-kullaniliyor");
  });
}

test("düğmeye basıp başka yere geçenin odağı geri alınmaz; hazır iletisi yinelense de", async ({
  page,
}) => {
  await gosterimiKoy(page, true, true);
  await page.setViewportSize({ width: 1440, height: 900 });
  await ac(page, "/tr/cizelge/");
  const ekran = cihaz(page, "ekran");
  await ekran.locator("[data-cihaz-ac]").click();
  const baska = cihazSec(page, "tablet");
  await baska.focus();
  await ornekten(page, "ekran", { tur: "gosterim-hazir" });
  await expect(ekran).toHaveAttribute("data-canli", "");
  await expect(baska).toBeFocused();
  await ornekten(page, "ekran", { tur: "gosterim-hazir" });
  await iletilerIslendi(page, "ekran");
  await expect(baska).toBeFocused();
});
