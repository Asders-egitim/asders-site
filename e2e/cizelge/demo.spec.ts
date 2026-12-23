// Canlı dizme: dizme, sürükleme (fare ve parmak), tıkla-bırak, klavye, geri al, betiksiz hâl, CSP, axe.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const [SALI, CARSAMBA, PERSEMBE, PAZAR] = [0, 1, 2, 5];

const demo = (page: Page) => page.locator("[data-demo]");
const goz = (page: Page, gun: number, saat: number) =>
  demo(page).locator(`.demo-goz[data-gun="${gun}"][data-saat="${saat}"]`);
const kutu = (page: Page, gun: number, saat: number) => goz(page, gun, saat).locator(".demo-ders");
const yerlesen = (page: Page) => demo(page).locator(".demo-goz > .demo-ders");
const dugme = (page: Page) => demo(page).locator("[data-dugme]");
const durum = (page: Page) => demo(page).locator("[data-durum]");
const geri = (page: Page) => demo(page).locator("[data-geri]");

async function ac(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const ihlaller: string[] = [];
    Object.assign(window, { ihlaller });
    document.addEventListener("securitypolicyviolation", (o) => {
      ihlaller.push(`${o.violatedDirective} ${o.blockedURI}`);
    });
  });
  await page.goto("/tr/cizelge/");
  await expect(dugme(page)).toBeVisible();
}

async function dizilmis(page: Page): Promise<void> {
  await ac(page);
  await dugme(page).click();
  await expect(dugme(page)).toHaveText("Baştan başla");
}

async function kutusu(hedef: Locator) {
  const k = await hedef.boundingBox();
  if (!k) throw new Error("öge görünmüyor");
  return k;
}

async function orta(hedef: Locator): Promise<{ x: number; y: number }> {
  const k = await kutusu(hedef);
  return { x: k.x + k.width / 2, y: k.y + k.height / 2 };
}

async function surukle(page: Page, nereden: Locator, nereye: Locator): Promise<void> {
  // Izgaranın tamamı görünsün: kenarda otomatik kaydırma araya girmesin.
  await demo(page)
    .locator("[data-izgara]")
    .evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const a = await orta(nereden);
  const b = await orta(nereye);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
}

const ihlaller = (page: Page) =>
  page.evaluate(() => (window as unknown as { ihlaller: string[] }).ihlaller);

async function axe(page: Page): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).include("[data-demo]").withTags(ETIKETLER).analyze();
  expect(sonuc.violations.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
}

/** Izgaranın sayfadaki üst kenarı (kaydırmadan bağımsız). */
const izgaraUstu = (page: Page) =>
  demo(page)
    .locator("[data-izgara]")
    .evaluate((e) => Math.round(e.getBoundingClientRect().top + window.scrollY));
const satirAlti = async (page: Page, sira: number) => {
  const k = await kutusu(demo(page).locator("[data-izgara] tbody tr").nth(sira));
  return k.y + k.height;
};

test("dizmeden önce derse basınca yol gösterir; diz 36 dersi yerleştirir, Baştan boşaltır", async ({
  page,
}) => {
  await ac(page);
  await expect(yerlesen(page)).toHaveCount(0);
  await expect(demo(page).locator(".demo-kume")).toHaveCount(9);
  await expect(demo(page).locator('.demo-kume[data-ad="Matematik"]')).toHaveText("Matematik 8");
  const serit = demo(page).locator(".demo-bekleyen");
  const boy = (await serit.boundingBox())?.height;

  await demo(page).locator(".demo-kume").first().click();
  await expect(durum(page)).toHaveText("Önce “Programı diz” düğmesine basın.");
  await expect(serit).toBeHidden();
  await expect(dugme(page)).toHaveAttribute("data-vurgu", "");

  await dugme(page).click();
  await expect(yerlesen(page)).toHaveCount(36);
  await expect(durum(page)).toContainText("36 ders saatinin hepsi yerleşti");
  await expect(demo(page).locator('.demo-kume[data-ad="Matematik"]')).toHaveText("Matematik 0");
  // Hepsi yerleşince şerit kapanır; "Baştan" ile aynı boyda geri gelir.
  await expect(serit).toBeHidden();
  await expect(demo(page).locator("[data-dizilince]")).toBeVisible();
  // Sayfa, örneğin altındaki çağrıyı bu öznitelikle birincil yapar.
  await expect(demo(page)).toHaveAttribute("data-dizildi", "");
  await expect(dugme(page)).not.toHaveClass(/birincil/);

  await dugme(page).click();
  await expect(yerlesen(page)).toHaveCount(0);
  await expect(dugme(page)).toHaveText("Programı diz");
  await expect(serit).toBeVisible();
  await expect(demo(page)).not.toHaveAttribute("data-dizildi");
  await expect.poll(async () => (await serit.boundingBox())?.height).toBe(boy);
  expect(await ihlaller(page)).toEqual([]);
});

test("fare: kural engelinde geri döner, boş göze taşınır, geri alınır", async ({ page }) => {
  await dizilmis(page);
  const ders = demo(page).locator(
    `.demo-ders[data-id="${await kutu(page, CARSAMBA, 0).getAttribute("data-id")}"]`,
  );

  await surukle(page, ders, goz(page, SALI, 6));
  await expect(durum(page)).toHaveText("Salı 7. saat: Ayşe Hoca salı gelmiyor.");
  await expect(goz(page, SALI, 6)).toHaveAttribute("data-isaret", "engel");
  await expect(goz(page, PAZAR, 6)).toHaveAttribute("data-isaret", "olur");
  await page.mouse.up();
  await expect(kutu(page, CARSAMBA, 0)).toHaveAttribute("data-ad", "Matematik");
  await expect(durum(page)).toHaveText(
    "Olmadı: Ayşe Hoca salı gelmiyor. Ders hâlâ seçili: ✓ işaretli bir saat seçin.",
  );
  await expect(geri(page)).toBeHidden();
  const kural = demo(page).locator('[data-kural="gelmiyor"]');
  await expect(kural).toHaveAttribute("data-etkin", "");
  // Ders tutulu kalır; aynı derse dokunmak vazgeçirir, bir daha dokunmak yeniden tutar.
  await expect(ders).toHaveAttribute("data-tutulan", "");
  await expect(goz(page, PAZAR, 6)).toHaveAttribute("data-isaret", "olur");
  await expect(ders).not.toHaveAttribute("style", /--x/);
  await kutu(page, CARSAMBA, 0).click();
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");
  await kutu(page, CARSAMBA, 0).click();
  await expect(kural).not.toHaveAttribute("data-etkin");
  await goz(page, SALI, 3).hover();
  await expect(kural).toHaveAttribute("data-etkin", "");
  await page.keyboard.press("Escape");
  await expect(kural).not.toHaveAttribute("data-etkin");

  await surukle(page, ders, goz(page, PAZAR, 6));
  await expect(durum(page)).toContainText("boş, buraya konabilir");
  await page.mouse.up();
  await expect(kutu(page, PAZAR, 6)).toHaveAttribute("data-ad", "Matematik");
  // Az önce Esc'e basıldı: odak halkası görünürken geri alma tuşu da söylenir.
  await expect(durum(page)).toContainText("Matematik Pazar 7. saate geçti.");
  await expect(demo(page).locator("[data-isaret]")).toHaveCount(0);

  await geri(page).click();
  await expect(kutu(page, CARSAMBA, 0)).toHaveAttribute("data-ad", "Matematik");
  await expect(durum(page)).toHaveText("Geri alındı: Matematik Çarşamba 1. saate döndü.");
  await expect(geri(page)).toBeHidden();
  expect(await ihlaller(page)).toEqual([]);
});

test("tıkla-seç, tıkla-bırak: iki ders yer değiştirir; Ctrl+Z geri alır", async ({ page }) => {
  await dizilmis(page);
  await kutu(page, CARSAMBA, 0).click();
  await expect(durum(page)).toHaveText(
    /^Ayşe Hoca’nın Matematik dersi seçildi\. \d+\s+saat uygun\. Şimdi ✓ işaretli bir saat seçin\.$/,
  );
  await kutu(page, CARSAMBA, 0).click();
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");

  await kutu(page, CARSAMBA, 0).click();
  await goz(page, PAZAR, 2).hover();
  await expect(durum(page)).toHaveText("Pazar 3. saat: Geometri ile yer değişir.");
  await goz(page, PAZAR, 2).click();
  await expect(kutu(page, PAZAR, 2)).toHaveAttribute("data-ad", "Matematik");
  await expect(kutu(page, CARSAMBA, 0)).toHaveAttribute("data-ad", "Geometri");
  await expect(durum(page)).toHaveText(
    "Matematik Pazar 3. saate, Geometri Çarşamba 1. saate geçti.",
  );

  await page.keyboard.press("Control+z");
  await expect(kutu(page, CARSAMBA, 0)).toHaveAttribute("data-ad", "Matematik");
  await expect(geri(page)).toBeHidden();
});

test("klavye: ızgara tek Tab durağı; oklarla gezer, tutar, bırakır; Esc vazgeçer", async ({
  page,
}) => {
  await dizilmis(page);
  await expect(demo(page).locator('.demo-goz[tabindex="0"]')).toHaveCount(1);
  await expect(goz(page, SALI, 0)).toHaveAccessibleName("Türkçe, Hasan Hoca, Salı 1. saat");
  await goz(page, SALI, 0).focus();
  await page.keyboard.press("ArrowRight");
  await expect(goz(page, CARSAMBA, 0)).toBeFocused();

  await page.keyboard.press("Enter");
  for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");

  // Çizelge'deki gibi T de dersi alır.
  await goz(page, CARSAMBA, 0).focus();
  await page.keyboard.press("t");
  await expect(durum(page)).toContainText("dersi seçildi");
  await page.keyboard.press("Escape");

  await goz(page, CARSAMBA, 0).focus();
  await page.keyboard.press("Space");
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
  for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(goz(page, PAZAR, 6)).toHaveAccessibleName("Matematik, Ayşe Hoca, Pazar 7. saat");
  await expect(goz(page, PAZAR, 6)).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(demo(page).locator(".demo-goz:focus")).toHaveCount(0);
});

test("Home, End, PageUp, PageDown satırın ve sütunun ucuna gider; sayfa kaymaz", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, CARSAMBA, 3).focus();
  const kaydirma = () => page.evaluate(() => window.scrollY);
  const once = await kaydirma();
  for (const [tus, gun, saat] of [
    ["End", PAZAR, 3],
    ["Home", SALI, 3],
    ["PageDown", SALI, 6],
    ["PageUp", SALI, 0],
  ] as const) {
    await page.keyboard.press(tus);
    await expect(goz(page, gun, saat)).toBeFocused();
  }
  await expect(goz(page, SALI, 0)).toBeInViewport();
  expect(Math.abs((await kaydirma()) - once)).toBeLessThan(200);
});

test("tutulan ve konabilir durum yardımcı teknolojiye verilir; klavye taşıması geri almayı söyler", async ({
  page,
}) => {
  await ac(page);
  const izgara = demo(page).locator("[data-izgara]");
  await dugme(page).focus();
  await page.keyboard.press("Enter");
  await expect(goz(page, SALI, 0)).toBeFocused();
  await expect(durum(page)).toContainText("T ile tutun, Enter ile bırakın");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("t");
  await expect(goz(page, CARSAMBA, 0)).toHaveAttribute("aria-selected", "true");
  await expect(izgara.locator('[aria-selected="true"]')).toHaveCount(1);
  await expect(goz(page, PAZAR, 6)).toHaveAccessibleName("Boş, Pazar 7. saat, konabilir");
  const uygun = await izgara.locator('[data-isaret="olur"]').count();
  await expect(durum(page)).toContainText(`${uygun}\u00a0saat uygun.`);
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
  await page.keyboard.press("PageDown");
  await page.keyboard.press("Enter");
  await expect(durum(page)).toContainText("Geri almak için Ctrl+Z.");
  await expect(izgara.locator("[aria-selected]")).toHaveCount(0);
  await expect(goz(page, PAZAR, 6)).toHaveAccessibleName("Matematik, Ayşe Hoca, Pazar 7. saat");
});

for (const genislik of [1366, 390]) {
  test(`ders tutuluyken ${genislik} px: axe ihlali yok, konamayan kutunun yazısı solmaz`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: genislik, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await dizilmis(page);
    await kutu(page, CARSAMBA, 0).click();
    const solan = demo(page).locator('.demo-goz[data-isaret="engel"] .demo-ders').first();
    await expect(solan).toHaveCSS("opacity", "1");
    await axe(page);
  });
}

test("zorlanmış renklerde tutulan ders kalın kenarla ayrılır", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await dizilmis(page);
  await kutu(page, CARSAMBA, 0).click();
  await expect(demo(page).locator(".demo-ders[data-tutulan]")).toHaveCSS("border-top-width", "4px");
});

test("telefonda kısaltma listesi ızgaranın hemen altında, çağrı ondan sonra", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ac(page);
  const izgara = await kutusu(demo(page).locator("[data-izgara]"));
  const liste = await kutusu(demo(page).locator(".demo-kisaltma"));
  const cagri = await kutusu(demo(page).locator(".demo-sonra"));
  expect(liste.y - (izgara.y + izgara.height)).toBeLessThan(24);
  expect(cagri.y).toBeGreaterThanOrEqual(liste.y + liste.height);
});

for (const genislik of [390, 360]) {
  test(`${genislik} px: Geri al görünürken iletiler ızgarayı oynatmaz`, async ({ page }) => {
    await page.setViewportSize({ width: genislik, height: 740 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await dizilmis(page);
    const once = await izgaraUstu(page);
    await kutu(page, SALI, 4).click();
    await goz(page, PAZAR, 6).click();
    expect(await izgaraUstu(page)).toBe(once);
    // En uzun ileti: yer değiştirme reddi (ders elde kalır).
    await kutu(page, SALI, 0).click();
    await goz(page, PERSEMBE, 0).click();
    await expect(durum(page)).toContainText("Ders hâlâ seçili");
    expect(await izgaraUstu(page)).toBe(once);
    // Aynı derse dokununca vazgeçilir, "Geri al" döner.
    await kutu(page, SALI, 0).click();
    await expect(geri(page)).toBeVisible();
    expect(await izgaraUstu(page)).toBe(once);
  });
}

test("fareyle sürüklerken Esc: kutuda kayma kalmaz", async ({ page }) => {
  await dizilmis(page);
  const ders = demo(page).locator(
    `.demo-ders[data-id="${await kutu(page, CARSAMBA, 0).getAttribute("data-id")}"]`,
  );
  await surukle(page, ders, goz(page, PAZAR, 4));
  await page.keyboard.press("Escape");
  await page.mouse.move(600, 300, { steps: 4 });
  await page.mouse.up();
  await expect(ders).not.toHaveAttribute("style", /--x/);
  await expect(ders).not.toHaveAttribute("data-tutulan");
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");
});

test("sürüklerken sayfa kayarsa kutu imleçte kalır", async ({ page }) => {
  await dizilmis(page);
  const ders = demo(page).locator(
    `.demo-ders[data-id="${await kutu(page, CARSAMBA, 0).getAttribute("data-id")}"]`,
  );
  await surukle(page, ders, goz(page, PAZAR, 3));
  const once = await orta(ders);
  await page.mouse.wheel(0, 60);
  await expect.poll(async () => Math.abs((await orta(ders)).y - once.y)).toBeLessThan(3);
  await page.mouse.up();
});

test.describe("dokunma, dar ekran", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("altı gün sığar; basılı tutup sürükleyince kutu parmağın üstünde taşınır", async ({
    page,
  }) => {
    await dizilmis(page);
    await expect(durum(page)).toContainText("Bir derse dokunun, sonra gideceği saate dokunun.");
    await expect(durum(page)).not.toContainText("sürükle");
    // Telefonda yedi satır ve durum kutusu aynı ekranda: hiçbir şey ızgarayı örtmez.
    await expect.poll(() => satirAlti(page, 6)).toBeLessThanOrEqual(844);
    expect((await kutusu(demo(page).locator("[data-serit]"))).y).toBeGreaterThanOrEqual(0);
    const tasma = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(tasma).toBeLessThanOrEqual(0);
    const son = await goz(page, PAZAR, 0).boundingBox();
    expect((son?.x ?? 999) + (son?.width ?? 0)).toBeLessThanOrEqual(390);

    const ders = demo(page).locator(
      `.demo-ders[data-id="${await kutu(page, CARSAMBA, 0).getAttribute("data-id")}"]`,
    );
    await goz(page, PAZAR, 6).evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const a = await orta(ders);
    const hedef = await orta(goz(page, PAZAR, 6));
    // Kutu parmağın 56 px üstünde durur: parmak hedefin 56 px altına gider.
    const b = { x: hedef.x, y: hedef.y + 56 };
    const oturum = await page.context().newCDPSession(page);
    const dokun = (type: "touchStart" | "touchMove" | "touchEnd", nokta?: typeof a) =>
      oturum.send("Input.dispatchTouchEvent", { type, touchPoints: nokta ? [nokta] : [] });

    await dokun("touchStart", a);
    await expect(ders).toHaveAttribute("data-tutulan", "");
    await dokun("touchMove", b);
    await expect(durum(page)).toContainText("Pazar 7. saat: boş");
    await dokun("touchEnd");
    await expect(kutu(page, PAZAR, 6)).toHaveAttribute("data-ad", "Matematik");
  });
});

for (const genislik of [320, 360, 390]) {
  test.describe(`dokunma ${genislik} px`, () => {
    test.use({ viewport: { width: genislik, height: 740 }, hasTouch: true, isMobile: true });

    test("ret iletileri (günlük sınır, yer değiştirme) ızgarayı oynatmaz", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await dizilmis(page);
      const once = await izgaraUstu(page);
      await kutu(page, CARSAMBA, 0).tap();
      await goz(page, PERSEMBE, 6).tap();
      await expect(durum(page)).toContainText("o gün zaten 2");
      expect(await izgaraUstu(page)).toBe(once);
      await kutu(page, CARSAMBA, 0).tap();
      await kutu(page, SALI, 0).tap();
      await goz(page, PERSEMBE, 0).tap();
      await expect(durum(page)).toContainText("Yer değiştiremez");
      expect(await izgaraUstu(page)).toBe(once);
    });
  });
}

test.describe("dokunma, reddedilen bırakış", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("ders seçili kalır; ✓ işaretli saate dokununca oraya geçer, ızgara oynamaz", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await dizilmis(page);
    const once = await izgaraUstu(page);
    await kutu(page, CARSAMBA, 0).tap();
    await goz(page, SALI, 3).tap();
    await expect(durum(page)).toHaveText(
      "Olmadı: Ayşe Hoca salı gelmiyor. Ders hâlâ seçili: ✓ işaretli bir saat seçin.",
    );
    expect(await izgaraUstu(page)).toBe(once);
    await axe(page);
    await goz(page, PAZAR, 6).tap();
    await expect(kutu(page, PAZAR, 6)).toHaveAttribute("data-ad", "Matematik");
    await geri(page).tap();
    await expect(durum(page)).toContainText("Geri alındı");
    await axe(page);
  });
});

test("geniş ekranda kurallar sağda, durum kutusu ızgaranın hemen üstünde", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await dizilmis(page);
  const izgara = await kutusu(demo(page).locator("[data-izgara]"));
  const serit = await kutusu(demo(page).locator("[data-serit]"));
  const kurallar = await kutusu(demo(page).locator(".demo-kurallar"));
  expect(kurallar.x).toBeGreaterThan(izgara.x + izgara.width - 1);
  expect(izgara.y - (serit.y + serit.height)).toBeGreaterThanOrEqual(0);
  expect(izgara.y - (serit.y + serit.height)).toBeLessThan(16);
});

for (const [width, height, satir] of [
  [1366, 768, 7],
  [1280, 650, 4],
  [1093, 614, 4],
  [911, 512, 4],
  [844, 390, 4],
] as const) {
  test(`${width}x${height}: dizince kutu ve ${satir} satır ekranda, ızgara zıplamaz`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    const once = await izgaraUstu(page);
    await dugme(page).click();
    await expect(dugme(page)).toHaveText("Baştan başla");
    await expect.poll(() => satirAlti(page, satir - 1)).toBeLessThanOrEqual(height);
    expect((await kutusu(demo(page).locator("[data-serit]"))).y).toBeGreaterThanOrEqual(0);
    expect(await izgaraUstu(page)).toBe(once);
  });
}

test("titreyen el: küçük kayma tıklamadır, komşu göze taşsa da", async ({ page }) => {
  await dizilmis(page);
  await demo(page)
    .locator("[data-izgara]")
    .evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const bas = async (hedef: Locator, dx: number, dy: number) => {
    const k = await kutusu(hedef);
    // Sağa kayma sağ kenarın 3 px içinden başlar: imleç komşu göze geçer.
    const x = dx > 0 ? k.x + k.width - 3 : k.x + k.width / 2;
    const y = k.y + k.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 3 });
    await page.mouse.up();
  };

  await bas(goz(page, CARSAMBA, 0), 0, 11);
  await expect(durum(page)).toContainText("Ayşe Hoca’nın Matematik dersi seçildi.");
  await bas(goz(page, PAZAR, 6), 8, 0);
  await expect(kutu(page, PAZAR, 6)).toHaveAttribute("data-ad", "Matematik");
  await bas(goz(page, CARSAMBA, 1), 8, 0);
  await expect(durum(page)).toContainText("Ayşe Hoca’nın Matematik dersi seçildi.");
});

test("yer değiştirme reddi öbür dersi söyler; Geri al yalnız ders eldeyken gizlenir", async ({
  page,
}) => {
  await dizilmis(page);
  await kutu(page, SALI, 4).click();
  await goz(page, PAZAR, 6).click();
  await expect(durum(page)).toHaveText("Kimya Pazar 7. saate geçti. Salı 5. saat boş kaldı.");
  await expect(geri(page)).toBeVisible();

  // Salı 1. saatteki Türkçe perşembedeki Matematiğin yerine: Matematik salıya geçemez.
  await kutu(page, SALI, 0).click();
  await expect(geri(page)).toBeHidden();
  await goz(page, PERSEMBE, 0).hover();
  await expect(durum(page)).toHaveText(
    "Perşembe 1. saat: yer değiştiremez. Matematik salıya geçer, Ayşe Hoca salı gelmiyor.",
  );
  await goz(page, PERSEMBE, 0).click();
  await expect(durum(page)).toHaveText(
    "Yer değiştiremez: Ayşe Hoca salı gelmiyor. Matematik salıya geçecekti. Ders hâlâ seçili.",
  );
  // Ders elde kaldı; aynı derse dokununca vazgeçilir ve geri alma düğmesi döner.
  await expect(geri(page)).toBeHidden();
  await kutu(page, SALI, 0).click();
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");
  await expect(geri(page)).toBeVisible();
  await geri(page).click();
  await expect(durum(page)).toContainText("Geri alındı: Kimya Salı 5. saate döndü.");
  await expect(geri(page)).toBeHidden();
});

test("günlük sınır reddi", async ({ page }) => {
  await dizilmis(page);
  await kutu(page, CARSAMBA, 0).click();
  await goz(page, PERSEMBE, 6).click();
  await expect(durum(page)).toHaveText(
    "Olmadı: o gün zaten 2 saat Matematik var. Ders hâlâ seçili: ✓ işaretli bir saat seçin.",
  );
});

test("klavye: reddedilen bırakıştan sonra ders elde kalır, uygun saate bırakılır ya da Esc", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, CARSAMBA, 0).focus();
  await page.keyboard.press("t");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(durum(page)).toContainText("Ders hâlâ seçili");
  await expect(durum(page)).toContainText("✓ işaretli bir saat seçin. Esc vazgeçer.");
  await expect(goz(page, SALI, 0)).toHaveAttribute("data-ret", "");
  await expect(goz(page, CARSAMBA, 0)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Escape");
  await expect(durum(page)).toHaveText("Vazgeçildi, ders yerinde.");
  await expect(demo(page).locator("[data-ret], [data-isaret]")).toHaveCount(0);

  await goz(page, CARSAMBA, 0).focus();
  await page.keyboard.press("t");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  // Başka göze geçince eski ✕ kalmaz; uygun saatte Enter bırakır.
  for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowRight");
  await expect(demo(page).locator("[data-ret]")).toHaveCount(0);
  await page.keyboard.press("PageDown");
  await page.keyboard.press("Enter");
  await expect(kutu(page, PAZAR, 6)).toHaveAttribute("data-ad", "Matematik");
  await expect(demo(page).locator("[data-tutulan]")).toHaveCount(0);
});

test("klavyeyle dizince odak ızgaraya geçer: ipucu görünür, ikinci Enter haftayı silmez", async ({
  page,
}) => {
  await ac(page);
  await dugme(page).focus();
  await page.keyboard.press("Enter");
  await expect(goz(page, SALI, 0)).toBeFocused();
  await expect(durum(page)).toContainText("Klavyeyle: oklarla gezin");
  await page.keyboard.press("Enter");
  await expect(yerlesen(page)).toHaveCount(36);
  await expect(durum(page)).toContainText("Oklarla ✓ işaretli bir saate gidin");
});

test("ızgaranın üstü ekrandan çıkınca tek satır üstte yapışır; alçak pencerede yapışmaz", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  // Yumuşak kaydırma testin kaydırmasıyla yarışmasın.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await dizilmis(page);
  // Kabın boyu 0'dır (yer tutmaz); görünen, içindeki satırdır.
  const yapisan = demo(page).locator(".demo-yapiskan p");
  await expect(yapisan).toBeHidden();
  const gec = () =>
    demo(page)
      .locator("[data-izgara]")
      .evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top + 100));
  await gec();
  await expect(yapisan).toBeVisible();
  await expect(yapisan).toContainText("36 ders saatinin hepsi yerleşti");
  await page.setViewportSize({ width: 455, height: 256 });
  await gec();
  await expect(yapisan).toBeHidden();
});

/** Öge bütünüyle görünüm alanında ve üstte yapışan satırın ya da gün adlarının altında değil. */
async function ortulmuyor(hedef: Locator): Promise<boolean> {
  return hedef.evaluate((e) => {
    const r = e.getBoundingClientRect();
    const orta = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return r.top >= 0 && r.bottom <= window.innerHeight && e.contains(orta);
  });
}

for (const [width, height] of [
  [1366, 384],
  [844, 390],
  [320, 256],
] as const) {
  test(`alçak pencere ${width}x${height}: retten sonra neden okunur, Geri al'da odak ekranda`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await dizilmis(page);
    // Klavyeyle: Salı 5. saatteki dersi Pazar 7. saate taşı, sonra Matematiği salı 7. saate bırakmayı dene.
    await goz(page, SALI, 4).focus();
    await page.keyboard.press("t");
    await page.keyboard.press("End");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("Enter");
    await goz(page, CARSAMBA, 0).focus();
    await page.keyboard.press("t");
    for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Enter");

    const hedef = goz(page, SALI, 6);
    await expect(hedef).toHaveAttribute("data-ret", "");
    await expect(hedef).toBeFocused();
    await expect.poll(() => ortulmuyor(hedef)).toBe(true);
    const yapisan = demo(page).locator(".demo-yapiskan p");
    await expect(yapisan).toBeInViewport({ ratio: 1 });
    await expect(yapisan).toContainText("Olmadı: Ayşe Hoca salı gelmiyor.");
    await axe(page);

    // Esc'ten sonra satır kapanır; "Geri al" düğmesine klavyeyle basınca odaklanan göz ekrandadır.
    await page.keyboard.press("Escape");
    await expect(yapisan).toBeHidden();
    await page.keyboard.press("PageDown");
    await geri(page).press("Enter");
    await expect(geri(page)).toBeHidden();
    const odak = demo(page).locator(".demo-goz:focus");
    await expect(odak).toHaveCount(1);
    await expect.poll(() => ortulmuyor(odak)).toBe(true);
    await axe(page);
  });
}

test("ızgaradan çıkınca canlı bölge aynı iletiyi yeniden duyurmaz", async ({ page }) => {
  await ac(page);
  await dugme(page).focus();
  await page.keyboard.press("Enter");
  await expect(goz(page, SALI, 0)).toBeFocused();
  await expect(durum(page)).toContainText("Klavyeyle: oklarla gezin");
  await durum(page).evaluate((kutu) => {
    Object.assign(window, { duyuru: 0 });
    new MutationObserver((l) => {
      (window as unknown as { duyuru: number }).duyuru += l.length;
    }).observe(kutu, { childList: true, characterData: true, subtree: true });
  });
  for (const tus of ["Tab", "Shift+Tab", "Tab"]) await page.keyboard.press(tus);
  expect(await page.evaluate(() => (window as unknown as { duyuru: number }).duyuru)).toBe(0);
});

test("ızgara Alt, Ctrl ya da Cmd ile basılan tuşu tarayıcıya bırakır", async ({ page }) => {
  await dizilmis(page);
  await goz(page, CARSAMBA, 3).focus();
  for (const tus of [
    { key: "ArrowLeft", altKey: true },
    { key: "Home", ctrlKey: true },
    { key: "End", metaKey: true },
    { key: "Enter", ctrlKey: true },
  ]) {
    const yutuldu = await goz(page, CARSAMBA, 3).evaluate(
      (e, t) =>
        !e.dispatchEvent(new KeyboardEvent("keydown", { ...t, bubbles: true, cancelable: true })),
      tus,
    );
    expect(yutuldu, tus.key).toBe(false);
    await expect(goz(page, CARSAMBA, 3)).toBeFocused();
  }
  await expect(demo(page).locator("[data-tutulan]")).toHaveCount(0);
});

test("yazdırmada örnek basılmaz", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await ac(page);
  await page.emulateMedia({ media: "print" });
  await expect(demo(page)).toBeHidden();
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("dizilmiş hafta tablo olarak görünür, düğme görünmez", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(yerlesen(page)).toHaveCount(36);
    await expect(yerlesen(page).first()).toBeVisible();
    await expect(dugme(page)).toBeHidden();
    await expect(durum(page)).toBeHidden();
    await expect(demo(page).locator("p[data-duruk]")).toBeVisible();
    await expect(demo(page).getByText("yerde ✓ çıkar")).toBeHidden();
  });
});

for (const genislik of [1366, 390]) {
  test(`hareketi azalt, ${genislik} px: anında yerleşir; axe ihlali yok`, async ({ page }) => {
    await page.setViewportSize({ width: genislik, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await ac(page);
    await axe(page);
    await dugme(page).click();
    await expect(yerlesen(page)).toHaveCount(36, { timeout: 300 });
    await axe(page);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    await kutu(page, CARSAMBA, 0).click();
    await goz(page, SALI, 3).click();
    await expect(durum(page)).toContainText("Olmadı: Ayşe Hoca salı gelmiyor.");
    await expect(demo(page).locator(".demo-ders[data-tutulan]")).toHaveCount(1);
    await axe(page);
  });
}
