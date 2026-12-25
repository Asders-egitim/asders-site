// Sahnenin davranışı, canlı ana sayfada (ürün kapalı): taşıma (tıkla, sürükle, dokun, klavye), eşzamanlı cihazlar, öne
// alma, dizme, geri alma, ret, yer değiştirme sorusu, betiksiz hâl. Şeritteki sözler uygulamanınkidir.
import { expect, type Locator, type Page, test } from "@playwright/test";
import {
  sahneyiAc as ac,
  aynadaki,
  CARSAMBA,
  CUMA,
  cubuk,
  gorunenKartlar,
  goz,
  ihlaller,
  kart,
  kucuk,
  orta,
  PAZAR,
  PERSEMBE,
  parca,
  SALI,
  sahne,
  soru,
} from "../sahne-yollari";

test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

const durum = (page: Page) => parca(page, "durum");
const tutuyor = (page: Page) => expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
const birakti = (page: Page) => expect(sahne(page)).not.toHaveAttribute("data-tutuyor");

async function surukle(page: Page, nereden: Locator, nereye: Locator): Promise<void> {
  const [a, b] = [await orta(nereden), await orta(nereye)];
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
}

test("dizilmiş haftayla açılır: sunucunun çizdiği hafta betikle değişmez, CSP ihlali yok", async ({
  page,
}) => {
  const yanit = await page.request.get("/tr/");
  const sunucunun = [...(await yanit.text()).matchAll(/data-ders="([^"]+)"/g)].map((e) => e[1]);
  await ac(page);
  const simdi = await sahne(page)
    .locator('[data-ders]:not([data-ders=""])')
    .evaluateAll((d) => d.map((x) => (x as HTMLElement).dataset.ders));
  expect(simdi).toEqual(sunucunun);
  await expect(cubuk(page)).toHaveText("Program hazır");
  await expect(gorunenKartlar(page)).toHaveCount(22);
  await expect(parca(page, "geri")).toHaveAttribute("aria-disabled", "true");
  expect(await ihlaller(page)).toEqual([]);
});

test("bas, yeşil saate bas: üç cihaz birden değişir, geri alınca üçü de döner", async ({
  page,
}) => {
  await ac(page);
  const [tablet, telefon] = [kucuk(page, "tablet"), kucuk(page, "telefon")];
  await goz(page, "A", SALI, 2).click();
  await expect(cubuk(page)).toHaveText(
    "Yeşil, noktalı saate basın. ⇄ işaretli dersle yer değişir.",
  );
  await expect(goz(page, "A", CARSAMBA, 4)).toHaveAttribute("data-isaret", "olur");
  await expect(sahne(page).locator('td[data-sinif="B"][data-isaret]')).toHaveCount(0);
  // Telefon dokunulan dersin öğretmenine geçer, ders iki küçük cihazda da işaretlidir.
  await expect(telefon.locator("[data-ad]")).toHaveText("Hasan Kaya");
  await expect(telefon.locator("[data-hafta-gunu]").first()).toHaveText("11:50 Say\u00a0A");
  await expect(aynadaki(tablet, "A-HK-1")).toHaveAttribute("data-elde", "");
  // Tek satır sözün yerini işaretlerin anlamı alır.
  await expect(sahne(page).getByRole("list", { name: "İşaretler" })).toBeVisible();
  await expect(sahne(page).getByText("Bir derse basın.")).toBeHidden();

  await goz(page, "A", CARSAMBA, 4).hover();
  await expect(cubuk(page)).toHaveText("Buraya bırakılabilir.");
  await expect(sahne(page).locator("td[data-hedef]")).toHaveCount(2);
  const once = await orta(aynadaki(tablet, "A-HK-1"));
  await goz(page, "A", CARSAMBA, 4).click();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Kaya Trk");
  await expect(kart(goz(page, "A", SALI, 2))).toBeHidden();
  expect((await orta(aynadaki(tablet, "A-HK-1"))).x).toBeGreaterThan(once.x + 20);
  await expect(telefon.locator("[data-hafta-gunu]").nth(0)).toHaveText("Ders yok");
  await expect(telefon.locator("[data-hafta-gunu]").nth(1)).toContainText("14:20 Say\u00a0A");
  await expect(telefon.locator("[data-ayna-gunu]")).toHaveText("Çarşamba");
  await expect(cubuk(page)).toHaveText("Program hazır");

  // Aynı ders yeniden taşınabilir (sahnede sabitlenmez).
  await goz(page, "A", CARSAMBA, 4).click();
  await tutuyor(page);
  await page.keyboard.press("Escape");

  await parca(page, "geri").click();
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
  await expect(telefon.locator("[data-hafta-gunu]").first()).toHaveText("11:50 Say\u00a0A");
  expect((await orta(aynadaki(tablet, "A-HK-1"))).x).toBeCloseTo(once.x, 0);
  await expect(parca(page, "geri")).toHaveAttribute("aria-disabled", "true");
});

test("gün okları: öbür yarım hafta küçük cihazlarda da açılır; son sayfada ok durur", async ({
  page,
}) => {
  await ac(page);
  await parca(page, "sonraki").click();
  await expect(parca(page, "aralik")).toHaveText("Cum–Pzr");
  await expect(gorunenKartlar(page)).toHaveCount(23);
  await expect(kucuk(page, "tablet").locator("[data-ayna-gunu]")).toHaveText([
    "Cuma",
    "Cumartesi",
    "Pazar",
  ]);
  await expect(parca(page, "sonraki")).toHaveAttribute("aria-disabled", "true");
  await expect(durum(page)).toHaveText("Cuma–Pazar gösteriliyor.");
  await parca(page, "onceki").click();
  await expect(parca(page, "aralik")).toHaveText("Sal–Per");
});

test("üç cihaz da denenir: öne alınan cihazda ders taşınır, durum hepsinde aynı kalır", async ({
  page,
}) => {
  await ac(page);
  await kucuk(page, "tablet").click();
  await expect(sahne(page)).toHaveAttribute("data-onde", "tablet");
  await expect(durum(page)).toHaveText("Tablet önde.");
  // Basılan düğme kalktı: odak öndeki cihazın ızgarasındadır.
  await expect(sahne(page).locator("td:focus")).toHaveCount(1);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", CARSAMBA, 4).click();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Avcı Biy");

  await kucuk(page, "telefon").click();
  // Telefon son dokunulan dersin gününü ve öğretmenini açar.
  await expect(parca(page, "aralik")).toHaveText("Çar");
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Avcı Biy");
  await expect(sahne(page).locator(".cz [data-ad]")).toHaveText("Elif Avcı");
  await goz(page, "A", CARSAMBA, 4).click();
  // Ders eldeyken cihaz değişir: ders elde kalır.
  await kucuk(page, "ekran").click();
  await tutuyor(page);
  await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(3);
  await goz(page, "A", SALI, 0).click();
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  await expect(aynadaki(kucuk(page, "tablet"), "A-EA-1")).toHaveCount(1);
});

test("Programı diz: hafta başa döner; hareket varken dersler sırayla oturur", async ({ page }) => {
  await ac(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", CARSAMBA, 4).click();
  await parca(page, "diz").click();
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  // Elle taşınan ders eski yerine döndü: söylenir ve geri alınabilir.
  await expect(cubuk(page)).toHaveText("Hafta baştan dizildi.");
  await expect(durum(page)).toHaveText(/^Hafta baştan dizildi, 90 ders saati\. .+ eski yerine/);
  await parca(page, "geri").click();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Avcı Biy");
  await expect(cubuk(page)).toHaveText("Program hazır");

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await parca(page, "diz").click();
  await expect(cubuk(page)).toHaveText("Diziliyor…");
  const kucukler = sahne(page).locator(".kucuk:visible [data-ayna-durum]");
  await expect(kucukler).toHaveText(["Diziliyor…", "Diziliyor…"]);
  const oynayan = await sahne(page).evaluate(
    (k) => k.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
  );
  expect(oynayan).toBeGreaterThan(40);
  // Gözle izlenir: son ders 1,4 saniyede oturur.
  const sure = await sahne(page).evaluate((k) =>
    Math.max(
      ...[...k.querySelectorAll(".cz-kart")]
        .flatMap((e) => e.getAnimations())
        .map((a) => Number(a.effect?.getComputedTiming().endTime)),
    ),
  );
  expect(sure).toBeCloseTo(1400, 0);
  await expect(cubuk(page)).toHaveText("Hafta baştan dizildi.", { timeout: 3000 });
  await expect(kucukler).toHaveText(["Program hazır", "Program hazır"]);
  await expect(gorunenKartlar(page)).toHaveCount(22);
  // Dokunulmamış haftada da basılır; geri alınacak adım eklemez.
  await parca(page, "geri").click();
  await parca(page, "geri").click();
  await expect(parca(page, "geri")).toHaveAttribute("aria-disabled", "true");
  await parca(page, "diz").click();
  await expect(cubuk(page)).toHaveText("Diziliyor…");
  await expect(cubuk(page)).toHaveText("Program hazır", { timeout: 3000 });
  await expect(durum(page)).toHaveText("Program hazır, 90 ders saati dizildi.");
  await expect(parca(page, "geri")).toHaveAttribute("aria-disabled", "true");
});

test("konamaz ve yer değiştirir renksiz de ayrılır: kartta ✕ ve ⇄, boş saatte nokta, ⇄ ve tarama", async ({
  page,
}) => {
  await ac(page);
  await goz(page, "A", SALI, 2).click();
  const kartIsareti = (gun: number, saat: number) =>
    kart(goz(page, "A", gun, saat))
      .locator("span")
      .evaluate((e) => getComputedStyle(e, "::after").content);
  expect(await kartIsareti(SALI, 0)).toContain("⇄");
  expect(await kartIsareti(CARSAMBA, 0)).toContain("✕");
  await expect(goz(page, "A", CARSAMBA, 0)).toHaveAttribute("data-isaret", "engel");
  // İşaret adın üstüne binmez.
  const binen = await sahne(page).evaluate((k) =>
    [...k.querySelectorAll<HTMLElement>("td[data-isaret] > .cz-kart:not([hidden])")].filter(
      (e) => e.scrollWidth > e.clientWidth + 1,
    ),
  );
  expect(binen).toEqual([]);
  await expect(sahne(page).locator(".sahne-im")).toHaveText(["●", "⇄", "✕"]);
});

test("hareket: taşınan ders yerine kayar, öbür cihazlarda bir kez parlar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await ac(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", CARSAMBA, 4).click();
  const oynayan = await sahne(page).evaluate((k) => ({
    kart: k.querySelectorAll(".cz-izgara")[0]?.getAnimations({ subtree: true }).length,
    kucuk: [...k.querySelectorAll(".kucuk")].map(
      (e) => e.getAnimations({ subtree: true }).filter((a) => a instanceof Animation).length,
    ),
  }));
  expect(oynayan.kart).toBeGreaterThan(0);
  expect(oynayan.kucuk.filter((n) => n > 0).length).toBeGreaterThanOrEqual(2);
});

test("aynı derse yeniden basmak, Vazgeç, Esc ve dışarı basmak dersi bırakır", async ({ page }) => {
  await ac(page);
  const ders = goz(page, "A", SALI, 0);
  for (const yol of [
    () => ders.click(),
    () => parca(page, "vazgec").click(),
    () => page.keyboard.press("Escape"),
    () => page.locator("main h1").click(),
  ]) {
    await ders.click();
    await tutuyor(page);
    await yol();
    await birakti(page);
  }
  await expect(kart(ders)).toHaveText("Avcı Biy");
});

for (const [ad, sinif, kaynak, hedef, soz, neden] of [
  [
    "kapalı gün",
    "A",
    [CARSAMBA, 0],
    [SALI, 0],
    "Ayşe Uçar, Salı 1. saatte kapalı",
    "Ayşe Uçar, Salı 1. saatte kapalı",
  ],
  [
    "öğretmen başka sınıfta",
    "A",
    [SALI, 2],
    [PERSEMBE, 0],
    "Hasan Kaya Perşembe 1. saatte Mezun Sayısal B sınıfında",
    "Hasan Kaya Perşembe 1. saatte Mezun Sayısal B sınıfında",
  ],
  [
    "günlük sınır",
    "B",
    [CARSAMBA, 2],
    [PERSEMBE, 0],
    "Mezun Sayısal B sınıfı Perşembe günü Matematik dersinden en çok 2 saat görmeli, burada 4 saat olur",
    "Mezun Sayısal B sınıfı Perşembe günü Matematik dersinden en çok 2 saat görmeli, burada 4 saat olur",
  ],
  [
    "yer değişmez",
    "A",
    [SALI, 2],
    [CARSAMBA, 0],
    "Takas olmaz: Ayşe Uçar, Salı 3. saatte kapalı",
    "Takas olmaz, Mezun Sayısal A · Ayşe Uçar (Çarşamba 1. saat) eski yerine geçemiyor: Ayşe Uçar, Salı 3. saatte kapalı",
  ],
] as const) {
  test(`ret, ${ad}: neden yazar, ders elde kalır`, async ({ page }) => {
    await ac(page);
    await goz(page, sinif, kaynak[0], kaynak[1]).click();
    const yer = goz(page, sinif, hedef[0], hedef[1]);
    await expect(yer).toHaveAttribute("data-isaret", "engel");
    await yer.click();
    await expect(cubuk(page)).toHaveText(soz);
    await expect(parca(page, "vazgec")).toBeVisible();
    await expect(durum(page)).toHaveText(`Bırakılamadı, ders hâlâ elinizde: ${neden}.`);
    await expect(goz(page, sinif, kaynak[0], kaynak[1])).toHaveAttribute("data-isaret", "kaynak");
  });
}

test("başka sınıfın satırına bırakılmaz; sürüklenen yerine döner, söz süresinde kalkar", async ({
  page,
}) => {
  await page.clock.install();
  await ac(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "B", SALI, 0).click();
  await expect(cubuk(page)).toHaveText("Bu ders yalnız Mezun Sayısal A satırına bırakılır.");
  await tutuyor(page);
  await page.keyboard.press("Escape");
  await surukle(page, goz(page, "A", SALI, 0), goz(page, "B", SALI, 2));
  await page.mouse.up();
  await birakti(page);
  await expect(cubuk(page)).toHaveText("Bu ders yalnız Mezun Sayısal A satırına bırakılır.");
  await page.clock.runFor(8500);
  await expect(cubuk(page)).toHaveText("Program hazır");
});

test("dolu saat: önce sorulur; Vazgeç bir şey değiştirmez, Yer değiştir üç cihazda da değiştirir", async ({
  page,
}) => {
  await ac(page);
  await goz(page, "A", SALI, 0).click();
  await expect(goz(page, "A", SALI, 2)).toHaveAttribute("data-isaret", "takas");
  await goz(page, "A", SALI, 2).click();
  await expect(soru(page)).toHaveAccessibleName("Dersler yer değiştirsin mi?");
  // Soru açıkken yan cihazlara da geçilmez.
  expect(await kucuk(page, "tablet").evaluate((e) => (e as HTMLElement).inert)).toBe(true);
  await expect(soru(page)).toHaveAccessibleDescription(
    "Mezun Sayısal A · Elif Avcı (Salı 1. saat) ile Mezun Sayısal A · Hasan Kaya (Salı 3. saat) yer değiştirecek.",
  );
  await expect(parca(page, "soru-hayir")).toBeFocused();
  expect(await parca(page, "izgaralar").evaluate((e) => e.inert)).toBe(true);
  await parca(page, "soru-hayir").click();
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");

  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", SALI, 2).click();
  await parca(page, "soru-evet").click();
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Avcı Biy");
  const [kaya, avci] = [
    await orta(aynadaki(kucuk(page, "tablet"), "A-HK-1")),
    await orta(aynadaki(kucuk(page, "tablet"), "A-EA-1")),
  ];
  expect(kaya.x).toBeLessThan(avci.x);
});

test("fareyle sürükleme: hayalet imleci izler, bırakınca konur; Esc ve ızgara dışı vazgeçirir", async ({
  page,
}) => {
  await ac(page);
  const hayalet = parca(page, "hayalet");
  await surukle(page, goz(page, "A", SALI, 2), goz(page, "A", CARSAMBA, 4));
  await expect(hayalet).toBeVisible();
  await expect(hayalet).toHaveText("KayaTrk");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
  await surukle(page, goz(page, "A", SALI, 2), parca(page, "cubuk"));
  await page.mouse.up();
  await birakti(page);
  await surukle(page, goz(page, "A", SALI, 2), goz(page, "A", CARSAMBA, 4));
  await page.mouse.up();
  await expect(hayalet).toBeHidden();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Kaya Trk");
  expect(await ihlaller(page)).toEqual([]);
});

test("sürüklerken gün okunun üstünde bekleyince sayfa döner, ders görünmeyen güne konur", async ({
  page,
}) => {
  await ac(page);
  await surukle(page, goz(page, "A", SALI, 0), parca(page, "sonraki"));
  await expect(parca(page, "aralik")).toHaveText("Cum–Pzr");
  const b = await orta(goz(page, "A", CUMA, 4));
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await page.mouse.up();
  await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Avcı Biy");
});

test("titreyen el: gözden taşan küçük kayma tıklamadır", async ({ page }) => {
  await ac(page);
  const k = await goz(page, "A", SALI, 0).boundingBox();
  if (!k) throw new Error("göz yok");
  await page.mouse.move(k.x + k.width - 3, k.y + 30);
  await page.mouse.down();
  await page.mouse.move(k.x + k.width + 5, k.y + 30, { steps: 3 });
  await page.mouse.up();
  await expect(goz(page, "A", SALI, 0)).toHaveAttribute("data-isaret", "kaynak");
});

test.describe("klavye", () => {
  test("tek Tab durağı; oklar göz, sınıf ve gün gezer; son günü geçince sayfa döner", async ({
    page,
  }) => {
    await ac(page);
    await expect(sahne(page).locator('td[tabindex="0"]')).toHaveCount(1);
    await goz(page, "A", SALI, 0).focus();
    await expect(goz(page, "A", SALI, 0)).toHaveAccessibleName(
      "Elif Avcı, Biyoloji, Salı 1–2. saat",
    );
    for (const [tus, sinif, gun, saat] of [
      ["ArrowRight", "A", SALI, 2],
      ["ArrowDown", "B", SALI, 2],
      ["PageDown", "B", CARSAMBA, 2],
      ["ArrowUp", "A", CARSAMBA, 2],
      ["End", "A", PAZAR, 6],
      ["Home", "A", SALI, 0],
      ["ArrowLeft", "A", SALI, 0],
    ] as const) {
      await page.keyboard.press(tus);
      await expect(goz(page, sinif, gun, saat)).toBeFocused();
      await expect(goz(page, sinif, gun, saat)).toBeVisible();
    }
    // Izgaradan sonra odak küçük cihazların düğmelerine geçer.
    await page.keyboard.press("Tab");
    await expect(kucuk(page, "tablet")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(sahne(page)).toHaveAttribute("data-onde", "tablet");
    await expect(goz(page, "A", SALI, 0)).toBeFocused();
  });

  test("klavyeyle öne alınca odak halkası görünür ve görünen alandadır; fareyle sayfa kaymaz", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 600 });
    await ac(page);
    const ilk = goz(page, "A", SALI, 0);
    const halka = () =>
      kart(ilk).evaluate((e) => {
        const { outlineStyle, outlineWidth } = getComputedStyle(e);
        return `${outlineStyle} ${outlineWidth}`;
      });
    for (const cihaz of ["tablet", "telefon", "ekran"] as const) {
      await kucuk(page, cihaz).focus();
      await page.evaluate(() => window.scrollTo({ top: 500, behavior: "instant" }));
      await page.keyboard.press("Enter");
      await expect(ilk).toBeFocused();
      expect(await halka(), cihaz).toBe("solid 3px");
      await expect(ilk, cihaz).toBeInViewport({ ratio: 1 });
    }
    await kucuk(page, "tablet").scrollIntoViewIfNeeded();
    const once = await page.evaluate(() => window.scrollY);
    await kucuk(page, "tablet").click();
    await expect(ilk).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(once);
  });

  test("Vazgeç'e Shift+Tab ile ulaşılır: ders elde kalır, Enter bırakır, odak ızgaraya döner", async ({
    page,
  }) => {
    await ac(page);
    await goz(page, "A", SALI, 0).focus();
    await page.keyboard.press("t");
    await page.keyboard.press("Shift+Tab");
    await expect(parca(page, "vazgec")).toBeFocused();
    await tutuyor(page);
    await page.keyboard.press("Shift+Tab");
    await expect(parca(page, "sonraki")).toBeFocused();
    await tutuyor(page);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await birakti(page);
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
    await expect(goz(page, "A", SALI, 0)).toBeFocused();
    // Şeritten dışarı (yan cihaza değil, sayfaya) çıkınca ders bırakılır.
    await page.keyboard.press("t");
    await page.locator("header a").first().focus();
    await birakti(page);
  });

  for (const [width, onde] of [
    [1366, "ekran"],
    [1366, "telefon"],
    [820, "ekran"],
    [390, "ekran"],
  ] as const) {
    test(`${width}, ${onde} önde: ders eldeyken Tab ile sahneden çıkınca ders bırakılır`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await ac(page);
      if (onde !== "ekran") await kucuk(page, onde).click();
      await goz(page, "A", SALI, 0).focus();
      await page.keyboard.press("t");
      await tutuyor(page);
      const sahnede = () => sahne(page).evaluate((k) => k.contains(document.activeElement));
      // Yan cihazların düğmelerinde ders elde kalır; oradan çıkınca bırakılır.
      for (let i = 0; i < 4 && (await sahnede()); i++) {
        await tutuyor(page);
        await page.keyboard.press("Tab");
      }
      expect(await sahnede()).toBe(false);
      await birakti(page);
      await expect(parca(page, "diz")).toBeVisible();
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
    });
  }

  test("T alır, Enter bırakır, odak dersi izler; Esc vazgeçer; Ctrl+Z yalnız odak sahnedeyken geri alır", async ({
    page,
  }) => {
    await ac(page);
    await goz(page, "A", SALI, 0).focus();
    await page.keyboard.press("t");
    await expect(goz(page, "A", SALI, 0)).toHaveAttribute("aria-selected", "true");
    await expect(cubuk(page)).toContainText("← → saat · Ctrl+← → uygun saat · ↑ ↓ gün");
    await expect(durum(page)).toHaveText(
      /^Elif Avcı alındı\. Uygun: Salı 5\. saat, .+ saat daha\. Ctrl ile yan oklar uygun saate götürür\.$/,
    );
    await page.keyboard.press("Escape");
    await expect(durum(page)).toHaveText("Taşımadan vazgeçildi.");
    await expect(goz(page, "A", SALI, 0)).toBeFocused();
    await page.keyboard.press("t");
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    await expect(goz(page, "A", CUMA, 0)).toBeFocused();
    await page.keyboard.press("Control+ArrowRight");
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Boş, Cuma 5. saat, konabilir");
    await page.keyboard.press("Enter");
    await expect(goz(page, "A", CUMA, 4)).toBeFocused();
    await expect(durum(page)).toHaveText(
      "Elif Avcı, Biyoloji, Mezun Sayısal A: taşındı, Cuma 5–6. saat. Öbür cihazlarda da değişti.",
    );
    await page.locator("footer a[href]").first().focus();
    await page.keyboard.press("Control+z");
    await expect(kart(goz(page, "A", CUMA, 4))).toBeVisible();
    await goz(page, "A", CUMA, 4).focus();
    await page.keyboard.press("Control+z");
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  });

  test("reddin nedeni gezerken gözün adındadır, bırakınca tam söylenir; aynı cümle yeniden yazılır", async ({
    page,
  }) => {
    await ac(page);
    await goz(page, "A", CARSAMBA, 0).focus();
    await page.keyboard.press("t");
    await page.keyboard.press("PageUp");
    await expect(goz(page, "A", SALI, 0)).toHaveAccessibleName(
      "Elif Avcı, Biyoloji, Salı 1–2. saat, konamaz: Ayşe Uçar o gün kapalı",
    );
    // Aynı neden iki kez okunmasın: canlı bölge susar.
    await expect(durum(page)).toHaveText("");
    const ret = "Bırakılamadı, ders hâlâ elinizde: Ayşe Uçar, Salı 1. saatte kapalı.";
    await page.keyboard.press("Enter");
    await expect(durum(page)).toHaveText(ret);
    const ilk = await durum(page).evaluate((e) => e.textContent);
    await page.keyboard.press("Enter");
    await expect(durum(page)).toHaveText(ret);
    expect(await durum(page).evaluate((e) => e.textContent)).not.toBe(ilk);
  });
});

test("fareyle gezerken okuyucu susar, taşımada bir kez konuşur", async ({ page }) => {
  await ac(page);
  await durum(page).evaluate((kutu) => {
    const soz: string[] = [];
    Object.assign(window, { soz });
    new MutationObserver(() => soz.push(kutu.textContent ?? "")).observe(kutu, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  });
  const duyurular = () => page.evaluate(() => (window as unknown as { soz: string[] }).soz);
  await goz(page, "A", SALI, 2).click();
  for (const saat of [0, 2, 4]) await goz(page, "A", CARSAMBA, saat).hover();
  expect(await duyurular()).toHaveLength(1);
  await goz(page, "A", CARSAMBA, 4).click();
  expect(await duyurular()).toHaveLength(2);
});

for (const [width, height] of [
  [390, 844],
  [360, 740],
] as const) {
  test.describe(`dokunma ${width}`, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: true });

    test("al, başka güne geç, bırak, geri al; alttaki hafta dersi izler", async ({ page }) => {
      await ac(page);
      await expect(parca(page, "aralik")).toHaveText("Sal");
      await goz(page, "A", SALI, 0).tap();
      await expect(cubuk(page)).toHaveText(
        "Yeşil, noktalı saate dokunun. ⇄ işaretli dersle yer değişir.",
      );
      const hafta = sahne(page).locator(".cz [data-hafta]");
      await expect(hafta.locator("[data-ad]")).toHaveText("Elif Avcı");
      for (let i = 0; i < 3; i++) await parca(page, "sonraki").tap();
      await expect(parca(page, "aralik")).toHaveText("Cum");
      await goz(page, "A", CUMA, 4).tap();
      await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Avcı Biy");
      await expect(hafta.locator("[data-hafta-gunu]").nth(CUMA)).toHaveText("14:20 Say\u00a0A");
      await parca(page, "geri").tap();
      await expect(parca(page, "aralik")).toHaveText("Sal");
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
    });

    test("soru telefonun içinde açılır; dersin üstünden kaydırmak sayfayı kaydırır", async ({
      page,
    }) => {
      await ac(page);
      await goz(page, "A", SALI, 0).tap();
      await goz(page, "A", SALI, 2).tap();
      await expect(soru(page)).toBeInViewport({ ratio: 1 });
      await parca(page, "soru-evet").tap();
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
      const a = await orta(goz(page, "A", SALI, 0));
      const oturum = await page.context().newCDPSession(page);
      await oturum.send("Input.synthesizeScrollGesture", { ...a, yDistance: -200, speed: 1200 });
      expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(80);
      await birakti(page);
    });

    test("basılı tutup sürükleyince hedef parmağın altındaki gözdür", async ({ page }) => {
      await ac(page);
      const [a, hedef] = [await orta(goz(page, "A", SALI, 0)), await orta(goz(page, "A", SALI, 2))];
      const oturum = await page.context().newCDPSession(page);
      const dokun = (type: "touchStart" | "touchMove" | "touchEnd", nokta?: typeof a) =>
        oturum.send("Input.dispatchTouchEvent", { type, touchPoints: nokta ? [nokta] : [] });
      await dokun("touchStart", a);
      await tutuyor(page);
      await dokun("touchMove", hedef);
      await expect(goz(page, "A", SALI, 2)).toHaveAttribute("data-hedef", "takas");
      await dokun("touchEnd");
      await parca(page, "soru-evet").tap();
      await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Avcı Biy");
    });
  });
}

test("telefonu yan çevirince durum korunur: aynı hafta, aynı gün, elde ders", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ac(page);
  await parca(page, "sonraki").click();
  await goz(page, "A", CARSAMBA, 0).click();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(3);
  await tutuyor(page);
  await goz(page, "A", CARSAMBA, 4).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(parca(page, "aralik")).toHaveText("Çar");
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Uçar Mat");
});

/** WCAG 1.4.12: metin aralığı büyütülür. */
const METIN_ARALIGI =
  "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }";

for (const [width, height] of [
  [1366, 768],
  [683, 384],
  [390, 844],
  [320, 640],
] as const) {
  test(`${width}: metin aralığı büyükken şeridin parçaları ve ızgara birbirini örtmez`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await page.evaluate((css) => {
      const stil = new CSSStyleSheet();
      stil.replaceSync(css);
      document.adoptedStyleSheets.push(stil);
    }, METIN_ARALIGI);
    await goz(page, "B", SALI, 0).click();
    const binen = await sahne(page).evaluate((k) => {
      const parcalar = [
        ...k.querySelectorAll(".cz-cubuk, .cz-gunler, .cz-serit > button, .cz-izgara"),
      ].filter((e) => e.getClientRects().length > 0);
      return parcalar.flatMap((a, i) =>
        parcalar.slice(i + 1).flatMap((b) => {
          const [x, y] = [a.getBoundingClientRect(), b.getBoundingClientRect()];
          const en = Math.min(x.right, y.right) - Math.max(x.left, y.left);
          const boy = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
          return en > 1 && boy > 1 ? [`${a.className} × ${b.className}`] : [];
        }),
      );
    });
    expect(binen).toEqual([]);
  });
}

test("zorlanmış renklerde kart, işaret ve tutulan ders kenarla ayrılır", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await ac(page);
  const kenar = (gun: number, saat: number) =>
    kart(goz(page, "A", gun, saat)).evaluate(
      (e) => `${getComputedStyle(e).borderTopWidth} ${getComputedStyle(e).borderTopStyle}`,
    );
  expect(await kenar(SALI, 0)).toBe("1px solid");
  await goz(page, "A", SALI, 0).click();
  expect(await kenar(SALI, 0)).toBe("4px dashed");
  expect(await kenar(SALI, 2)).toBe("3px solid");
  expect(await kenar(CARSAMBA, 0)).toBe("1px dashed");
  // Göstergenin üç kutusu da ayrıdır.
  const kutular = await sahne(page)
    .locator(".sahne-im")
    .evaluateAll((o) =>
      o.map((e) => {
        const { borderTopWidth, borderTopStyle } = getComputedStyle(e);
        return `${e.textContent} ${borderTopWidth} ${borderTopStyle}`;
      }),
    );
  expect(kutular).toEqual(["● 1px solid", "⇄ 3px solid", "✕ 1px dashed"]);
});

for (const px of [24, 32]) {
  test(`390, yazı %${(px / 16) * 100}: sahne kırpılmaz, başlık küçülmez, sayfalar yana kaymaz`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const boyu = () =>
      page.locator("main h1").evaluate((h) => Number.parseFloat(getComputedStyle(h).fontSize));
    await ac(page);
    const olagan = await boyu();
    // Tarayıcının yazı boyu ayarı: yalnız yazı büyür, sayfa değil.
    const oturum = await page.context().newCDPSession(page);
    await oturum.send("Page.enable");
    await oturum.send("Page.setFontSizes", { fontSizes: { standard: px, fixed: px } });
    for (const yol of ["/tr/", "/tr/iletisim/", "/tr/kunye/", "/tr/gizlilik/"]) {
      await page.goto(yol);
      await page.evaluate(() => document.fonts.ready);
      const { tasma, kesik } = await page.evaluate(() => {
        const en = document.documentElement.clientWidth;
        const yazili = [...document.querySelectorAll("header *, main *, footer *")].filter(
          (e) =>
            e.checkVisibility() &&
            !e.closest(".as-gorunmez, .as-tema__uzun, .kucuk") &&
            [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()),
        );
        return {
          tasma: document.documentElement.scrollWidth - en,
          kesik: yazili
            .filter((e) => {
              // Yalnız kendi yazısı: içindeki görünmez ad ("DE, Deutsch") ayrı kutudadır.
              const alan = document.createRange();
              const yazilar = [...e.childNodes].filter(
                (n) => n.nodeType === 3 && n.textContent?.trim(),
              );
              alan.setStartBefore(yazilar[0] as Node);
              alan.setEndAfter(yazilar.at(-1) as Node);
              const y = alan.getBoundingClientRect();
              const k = (
                e.closest(".cz-kart, button, .cz, .as-serit__slayt") ?? document.body
              ).getBoundingClientRect();
              return y.right > k.right + 1 || y.left < k.left - 1;
            })
            .map((e) => e.textContent?.trim().slice(0, 30)),
        };
      });
      expect(kesik, yol).toEqual([]);
      expect(tasma, yol).toBeLessThanOrEqual(0);
    }
    await page.goto("/tr/");
    expect(await boyu()).toBeGreaterThan(olagan * 1.4);
  });
}

/** Dizilmiş hafta durur; basılamayan düğme görünmez. */
async function duraganHal(page: Page, gun: number): Promise<void> {
  await expect(sahne(page)).not.toHaveAttribute("data-hazir");
  await expect(gorunenKartlar(page)).toHaveCount(gun === 1 ? 6 : 22);
  await expect(sahne(page).locator("th.cz-gun:visible")).toHaveCount(gun);
  await expect(parca(page, "diz")).toBeHidden();
  for (const oge of await sahne(page).locator("button:visible").all()) {
    await expect(oge).toBeDisabled();
  }
  // Basılacak bir şey yokken "basın" denmez, el imleci çıkmaz.
  const soz = sahne(page).locator(".sahne-alt > p");
  await expect(soz).toHaveText("Örnek bir haftalık program.", {
    useInnerText: true,
  });
  await expect(goz(page, "A", SALI, 0)).not.toHaveCSS("cursor", "pointer");
}

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("üç cihaz dizili ve durağan; telefonda tek gün", async ({ page }) => {
    await page.goto("/tr/");
    await duraganHal(page, 3);
    await expect(kucuk(page, "tablet")).toBeVisible();
    await expect(kucuk(page, "telefon")).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await duraganHal(page, 1);
  });
});

test("betik inmezse ya da yarıda hata verirse dizili hafta durur", async ({ page }) => {
  await page.route("**/_astro/Sahne*.js", (yol) => yol.abort());
  await page.goto("/tr/");
  await duraganHal(page, 3);
  await page.unroute("**/_astro/Sahne*.js");
  await page.addInitScript(() => {
    Object.defineProperty(window, "ResizeObserver", {
      value: class {
        observe() {
          throw new Error("deneme hatası");
        }
        disconnect() {}
      },
    });
  });
  await page.goto("/tr/");
  await duraganHal(page, 3);
});
