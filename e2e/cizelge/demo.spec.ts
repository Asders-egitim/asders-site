// Canlı önizlemenin davranışı: dizme, gün sayfası, taşıma (tıkla, sürükle, dokun, klavye), ret, yer
// değiştirme, geri alma, baştan başlama, tek canlı bölge, betiksiz hâl. Çubuktaki sözler uygulamanınkidir.
import { expect, type Locator, type Page, test } from "@playwright/test";
import {
  ac,
  bildirim,
  CARSAMBA,
  CUMA,
  cubuk,
  dizilmis,
  gorunenKartlar,
  goz,
  ihlaller,
  kart,
  orta,
  PAZAR,
  PERSEMBE,
  parca,
  SALI,
  sahne,
} from "./onizleme";

test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

const IPUCU = "Yerleşmiş dersi taşımak için seçin ya da sürükleyin · Klavye: T ile alın";
const durum = (page: Page) => parca(page, "durum");

async function surukle(page: Page, nereden: Locator, nereye: Locator): Promise<void> {
  const a = await orta(nereden);
  const b = await orta(nereye);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
}

test("dizmeden önce yol gösterir; Programı diz 45 dersi yerleştirir; Tamam ipucuna geçer", async ({
  page,
}) => {
  await ac(page);
  await expect(cubuk(page)).toHaveText("Dersleri yerleştirmek için Programı diz düğmesine basın.");
  await expect(parca(page, "havuz-basi")).toHaveText("90 saat bekliyor");
  await expect(gorunenKartlar(page)).toHaveCount(0);
  await expect(parca(page, "geri")).toBeDisabled();
  await parca(page, "bekleyen").locator("li").first().click();
  await expect(parca(page, "dugme")).toHaveAttribute("data-vurgu", "");

  await parca(page, "dugme").click();
  await expect(cubuk(page)).toHaveText("Bütün 90 saat yerleşti.");
  await expect(gorunenKartlar(page)).toHaveCount(25);
  await expect(parca(page, "gizli-sayi")).toHaveText(/^Cum–Pzr: 20\sders$/);
  await expect(parca(page, "dugme")).toBeHidden();
  await expect(parca(page, "bitti")).toHaveText("Hepsi yerleşti");
  await expect(parca(page, "havuz-basi")).toHaveText("Hepsi yerleşti");
  await expect(parca(page, "bekleyen")).toBeHidden();

  await parca(page, "tamam").click();
  await expect(cubuk(page)).toHaveText(IPUCU);
  await expect(parca(page, "tamam")).toBeHidden();
  // Uygulamanın durum hapı yeniden yazılıyor: önizlemede yoktur.
  await expect(sahne(page).getByText("Sorun yok")).toHaveCount(0);
  expect(await ihlaller(page)).toEqual([]);
});

test("gün okları sayfayı çevirir; son sayfada ok durur", async ({ page }) => {
  await dizilmis(page);
  const aralik = parca(page, "aralik");
  await expect(aralik).toHaveText("Sal–Per");
  await parca(page, "sonraki").click();
  await expect(aralik).toHaveText("Cum–Pzr");
  await expect(gorunenKartlar(page)).toHaveCount(20);
  await expect(parca(page, "gizli-sayi")).toHaveText(/^Sal–Per: 25\sders$/);
  await expect(parca(page, "sonraki")).toHaveAttribute("aria-disabled", "true");
  await parca(page, "sonraki").click({ force: true });
  await expect(aralik).toHaveText("Cum–Pzr");
  await expect(durum(page)).toHaveText("Cuma–Pazar gösteriliyor.");
  await parca(page, "onceki").click();
  await expect(aralik).toHaveText("Sal–Per");
});

test("tıkla-seç, tıkla-bırak: işaretler, boş göze taşıma, geri alma", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "B", SALI, 2).click();
  await expect(cubuk(page)).toHaveText(
    "Mezun Sayısal B · HK Türkçe (Salı 3–4. saat) alındı. Koymak istediğiniz yeşil kutuyu seçin.",
  );
  await expect(goz(page, "B", SALI, 2)).toHaveAttribute("data-isaret", "kaynak");
  await expect(goz(page, "B", PERSEMBE, 4)).toHaveAttribute("data-isaret", "olur");
  await expect(goz(page, "B", PERSEMBE, 6)).toHaveAttribute("data-isaret", "engel");
  await expect(sahne(page).locator('td[data-sinif="A"][data-isaret]')).toHaveCount(0);

  await goz(page, "B", PERSEMBE, 4).hover();
  await expect(cubuk(page)).toHaveText("Buraya bırakılabilir.");
  await goz(page, "B", PERSEMBE, 4).click();
  await expect(kart(goz(page, "B", PERSEMBE, 4))).toHaveText("Kaya Trk");
  await expect(kart(goz(page, "B", SALI, 2))).toBeHidden();
  await expect(bildirim(page)).toHaveText("Mezun Sayısal B · HK Türkçe yerleşti.");
  await expect(cubuk(page)).toHaveText(IPUCU);
  await expect(sahne(page).locator("[data-isaret]")).toHaveCount(0);

  await parca(page, "bildirim-geri").click();
  await expect(kart(goz(page, "B", SALI, 2))).toHaveText("Kaya Trk");
  await expect(parca(page, "bildirim")).toBeHidden();
  await expect(durum(page)).toContainText("Geri alındı: Mezun Sayısal B · HK Türkçe.");
});

test("aynı derse yeniden basmak, Vazgeç, Esc ve dışarı basmak dersi bırakır", async ({ page }) => {
  await dizilmis(page);
  const ders = goz(page, "A", SALI, 0);
  const birakildi = () => expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  for (const yol of [
    () => ders.click(),
    () => parca(page, "vazgec").click(),
    () => page.keyboard.press("Escape"),
    () => page.locator(".ana-ilk h1").click(),
  ]) {
    await ders.click();
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
    await yol();
    await birakildi();
  }
  await expect(kart(ders)).toHaveText("Kaya Trk");
});

for (const [ad, sinif, kaynak, hedef, neden, kural] of [
  ["kapalı gün", "A", [CARSAMBA, 0], [SALI, 0], "Ayşe Uçar, Salı 1. saatte kapalı", "Ayşe Uçar"],
  [
    "öğretmen başka sınıfta",
    "B",
    [SALI, 4],
    [PERSEMBE, 4],
    "Elif Avcı Perşembe 5. saatte Mezun Sayısal A sınıfında",
    null,
  ],
  [
    "günlük sınır",
    "A",
    [SALI, 0],
    [CARSAMBA, 4],
    "Mezun Sayısal A sınıfı Çarşamba günü Türkçe dersinden en çok 2 saat görmeli, burada 4 saat olur",
    "günde en çok 2 saat",
  ],
  ["gün sonu", "A", [SALI, 0], [SALI, 6], "2 saatlik ders güne sığmıyor", null],
  [
    "yer değişmez",
    "A",
    [SALI, 2],
    [CARSAMBA, 0],
    "Takas olmaz, Mezun Sayısal A · Ayşe Uçar (Çarşamba 1. saat) eski yerine geçemiyor: Ayşe Uçar, Salı 3. saatte kapalı",
    "Ayşe Uçar",
  ],
] as const) {
  test(`ret, ${ad}: neden yazar, ilgili kural vurgulanır, ders elde kalır`, async ({ page }) => {
    await dizilmis(page);
    await goz(page, sinif, kaynak[0], kaynak[1]).click();
    const yer = goz(page, sinif, hedef[0], hedef[1]);
    await expect(yer).toHaveAttribute("data-isaret", "engel");
    await yer.click();
    await expect(cubuk(page)).toHaveText(neden);
    await expect(bildirim(page)).toHaveText(
      `Bırakılamadı, ders hâlâ elinizde: ${neden}. Başka saat seçin ya da Esc’ye basın.`,
    );
    await expect(goz(page, sinif, kaynak[0], kaynak[1])).toHaveAttribute("data-isaret", "kaynak");
    const vurgu = sahne(page).locator("[data-kural][data-etkin]");
    await expect(vurgu).toHaveCount(kural ? 1 : 0);
    if (kural) await expect(vurgu).toContainText(kural);
    await page.keyboard.press("Escape");
    await expect(vurgu).toHaveCount(0);
  });
}

test("başka sınıfın satırına bırakılmaz", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "B", SALI, 0).click();
  await expect(cubuk(page)).toHaveText("Bu ders yalnız Mezun Sayısal A satırına bırakılır.");
  await expect(kart(goz(page, "B", SALI, 0))).toHaveText("Ünal Fzk");
});

test("dolu göz: iki ders yer değiştirir; Ctrl+Z geri alır, bir daha basınca hafta boşalır", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", SALI, 4).hover();
  const soz =
    "Mezun Sayısal A · Hasan Kaya (Salı 1. saat) ile Mezun Sayısal A · Zeynep Koç (Salı 5. saat) yer değiştir";
  await expect(cubuk(page)).toHaveText(`${soz}ecek`);
  await goz(page, "A", SALI, 4).click();
  await expect(bildirim(page)).toHaveText(`${soz}di.`);
  await expect(kart(goz(page, "A", SALI, 4))).toHaveText("Kaya Trk");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Koç Kim");
  await page.keyboard.press("Control+z");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  // Uygulamadaki gibi: dizmenin kendisi de bir adımdır.
  await page.keyboard.press("Control+z");
  await expect(gorunenKartlar(page)).toHaveCount(0);
  await expect(parca(page, "dugme")).toBeFocused();
});

test("Baştan başla haftayı ilk sayfadan boşaltır", async ({ page }) => {
  await ac(page);
  await expect(parca(page, "bastan")).toBeHidden();
  await parca(page, "dugme").click();
  await parca(page, "sonraki").click();
  await parca(page, "bastan").click();
  await expect(gorunenKartlar(page)).toHaveCount(0);
  await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  await expect(parca(page, "havuz-basi")).toHaveText("90 saat bekliyor");
  await expect(parca(page, "bastan")).toBeHidden();
  await expect(parca(page, "geri")).toBeDisabled();
});

test("çerçevenin boyu dizmeden, dizilince, tutarken ve retten sonra aynıdır", async ({ page }) => {
  for (const [width, height] of [
    [1366, 900],
    [820, 900],
    [390, 844],
    [320, 640],
  ] as const) {
    await page.setViewportSize({ width, height });
    await ac(page);
    const olc = () =>
      sahne(page).evaluate((k) => {
        const ust = (s: string) => k.querySelector(s)?.getBoundingClientRect() as DOMRect;
        return [
          Math.round(ust(".cz").height),
          Math.round(ust("[data-izgaralar]").top - ust(".cz").top),
        ];
      });
    const once = await olc();
    await parca(page, "dugme").click();
    expect(await olc()).toEqual(once);
    await goz(page, "A", SALI, 0).click();
    expect(await olc()).toEqual(once);
    await goz(page, "A", SALI, 2).click();
    expect(await olc()).toEqual(once);
  }
});

test("fareyle sürükleme: hayalet imleci izler, bırakınca yerleşir", async ({ page }) => {
  await dizilmis(page);
  const hayalet = parca(page, "hayalet");
  await expect(hayalet).toBeHidden();
  await surukle(page, goz(page, "B", SALI, 2), goz(page, "B", PERSEMBE, 4));
  await expect(hayalet).toBeVisible();
  await expect(hayalet).toHaveText("HKTrk");
  const [h, g] = [await orta(hayalet), await orta(goz(page, "B", PERSEMBE, 4))];
  expect(Math.hypot(h.x - g.x, h.y - g.y)).toBeLessThan(3);
  await page.mouse.up();
  await expect(hayalet).toBeHidden();
  await expect(kart(goz(page, "B", PERSEMBE, 4))).toHaveText("Kaya Trk");
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  expect(await ihlaller(page)).toEqual([]);
});

test("sürüklerken Esc ve ızgaranın dışına bırakmak vazgeçirir", async ({ page }) => {
  await dizilmis(page);
  await surukle(page, goz(page, "B", SALI, 2), goz(page, "B", PERSEMBE, 4));
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(kart(goz(page, "B", SALI, 2))).toHaveText("Kaya Trk");
  await surukle(page, goz(page, "B", SALI, 2), parca(page, "havuz-basi"));
  await page.mouse.up();
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  await expect(kart(goz(page, "B", SALI, 2))).toHaveText("Kaya Trk");
});

test("sürüklerken gün okunun üstünde bekleyince sayfa döner, ders görünmeyen güne konur", async ({
  page,
}) => {
  await dizilmis(page);
  await surukle(page, goz(page, "A", SALI, 0), parca(page, "sonraki"));
  await expect(parca(page, "aralik")).toHaveText("Cum–Pzr");
  const b = await orta(goz(page, "A", CUMA, 4));
  await page.mouse.move(b.x, b.y, { steps: 4 });
  await expect(cubuk(page)).toHaveText("Buraya bırakılabilir.");
  await page.mouse.up();
  await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Kaya Trk");
});

test("ders eldeyken gün okuna basınca elde kalır, öbür yarıya bırakılır", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await parca(page, "sonraki").click();
  await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  await goz(page, "A", CUMA, 4).click();
  await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Kaya Trk");
  await parca(page, "geri").click();
  // Geri alınan dersin günü açılır.
  await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
});

test("titreyen el: gözden taşan küçük kayma tıklamadır", async ({ page }) => {
  await dizilmis(page);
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
    await parca(page, "dugme").focus();
    await page.keyboard.press("Enter");
    // Düğme yok olur: odak ızgaraya geçer.
    await expect(goz(page, "A", SALI, 0)).toBeFocused();
    await expect(sahne(page).locator('td[tabindex="0"]')).toHaveCount(1);
    await expect(goz(page, "A", SALI, 0)).toHaveAccessibleName("Hasan Kaya, Türkçe, Salı 1. saat");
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
    for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowRight");
    await expect(goz(page, "A", CUMA, 0)).toBeFocused();
    await expect(parca(page, "aralik")).toHaveText("Cum–Pzr");
    await page.keyboard.press("Tab");
    await expect(sahne(page).locator("td:focus")).toHaveCount(0);
  });

  test("T alır, Enter bırakır, odak dersi izler; Esc vazgeçer; Ctrl+Z geri alır", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).focus();
    await page.keyboard.press("t");
    await expect(goz(page, "A", SALI, 0)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Escape");
    await expect(durum(page)).toHaveText("Taşımadan vazgeçildi.");
    await expect(goz(page, "A", SALI, 0)).toBeFocused();

    await page.keyboard.press("t");
    await expect(durum(page)).toHaveText(/^Hasan Kaya dersi alındı, haftada \d+ yer uygun\.$/);
    // Ders eldeyken satır değişmez.
    await page.keyboard.press("ArrowDown");
    await expect(goz(page, "A", SALI, 0)).toBeFocused();
    for (let i = 0; i < 3; i++) await page.keyboard.press("PageDown");
    for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight");
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Boş, Cuma 5. saat, konabilir");
    await page.keyboard.press("Enter");
    await expect(goz(page, "A", CUMA, 4)).toBeFocused();
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Hasan Kaya, Türkçe, Cuma 5. saat");
    await expect(durum(page)).toHaveText(
      "Mezun Sayısal A · HK Türkçe yerleşti. Cuma 5. saat. Öğretmenin PDF önizlemesi de güncellendi.",
    );
    await page.keyboard.press("Control+z");
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  });

  test("reddin nedeni gün ve saati yinelemeden bir kez duyurulur; kalıcı yönerge vardır", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", CARSAMBA, 0).focus();
    await page.keyboard.press("t");
    await page.keyboard.press("PageUp");
    await expect(durum(page)).toHaveText("Konamaz: Ayşe Uçar o gün kapalı.");
    await page.keyboard.press("Enter");
    await expect(durum(page)).toHaveText("Konamaz: Ayşe Uçar o gün kapalı.");
    await expect(goz(page, "A", CARSAMBA, 0)).toHaveAttribute("aria-selected", "true");
    const tablo = sahne(page).locator("table:visible");
    await expect(tablo).toHaveAccessibleDescription(/T ile dersi alın, Enter ile bırakın/);
    await expect(tablo).toHaveAccessibleName(/Salı–Perşembe gösteriliyor/);
  });

  test("Alt, Ctrl ya da Cmd ile basılan tuş tarayıcınındır", async ({ page }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).focus();
    for (const tus of [
      { key: "ArrowLeft", altKey: true },
      { key: "Home", ctrlKey: true },
      { key: "Enter", metaKey: true },
    ]) {
      const yutuldu = await goz(page, "A", SALI, 0).evaluate(
        (e, t) =>
          !e.dispatchEvent(new KeyboardEvent("keydown", { ...t, bubbles: true, cancelable: true })),
        tus,
      );
      expect(yutuldu, tus.key).toBe(false);
    }
    await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  });
});

test("tek canlı bölge; fareyle gezerken konuşmaz, taşımada bir kez konuşur", async ({ page }) => {
  await dizilmis(page);
  await expect(sahne(page).locator("[aria-live], [role=status], [role=alert]")).toHaveCount(1);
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
  await goz(page, "B", SALI, 2).click();
  for (const saat of [0, 2, 4]) await goz(page, "B", CARSAMBA, saat).hover();
  expect(await duyurular()).toHaveLength(1);
  await goz(page, "B", PERSEMBE, 4).click();
  const hepsi = await duyurular();
  expect(hepsi).toHaveLength(2);
  expect(hepsi[1]).toContain("Öğretmenin PDF önizlemesi de güncellendi.");
});

test.describe("dokunma", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("tek gün görünür; yer değiştirmeyi ilk dokunuş sorar, ikincisi yapar", async ({ page }) => {
    await dizilmis(page);
    await expect(parca(page, "aralik")).toHaveText("Sal");
    await expect(parca(page, "gizli-sayi")).toHaveText(/^Öbür 5 gün: 36\sders$/);
    await parca(page, "tamam").tap();
    await expect(cubuk(page)).toHaveText("Yerleşmiş dersi taşımak için dokunun");
    await goz(page, "A", SALI, 0).tap();
    await expect(cubuk(page)).toContainText("Koymak istediğiniz yeşil kutuya dokunun.");
    await goz(page, "A", SALI, 4).tap();
    await expect(cubuk(page)).toContainText("Yer değiştirmek için aynı kutuya yeniden dokunun.");
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
    await goz(page, "A", SALI, 4).tap();
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Koç Kim");
    // Bildirim alçak havuzun altına taşar: "Geri al" yine ekranda, ızgarayı da örtmez.
    await expect(parca(page, "bildirim-geri")).toBeInViewport({ ratio: 1 });
    const ust = async (ad: string) => (await parca(page, ad).boundingBox()) ?? { y: 0, height: 0 };
    const [izgara, kutu] = [await ust("izgaralar"), await ust("bildirim")];
    expect(kutu.y).toBeGreaterThanOrEqual(izgara.y + izgara.height);
    await parca(page, "bildirim-geri").tap();
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  });

  test("ret Vazgeç’i söyler; gün oklarıyla başka güne konur", async ({ page }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).tap();
    await goz(page, "A", SALI, 6).tap();
    await expect(bildirim(page)).toContainText("Başka saat seçin ya da Vazgeç’e dokunun.");
    for (let i = 0; i < 3; i++) await parca(page, "sonraki").tap();
    await expect(parca(page, "aralik")).toHaveText("Cum");
    await goz(page, "A", CUMA, 4).tap();
    await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Kaya Trk");
  });

  test("basılı tutup sürükleyince hayalet parmağın üstünde taşınır", async ({ page }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).evaluate((e) =>
      e.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const a = await orta(goz(page, "A", SALI, 0));
    const hedef = await orta(goz(page, "A", SALI, 4));
    const oturum = await page.context().newCDPSession(page);
    const dokun = (type: "touchStart" | "touchMove" | "touchEnd", nokta?: typeof a) =>
      oturum.send("Input.dispatchTouchEvent", { type, touchPoints: nokta ? [nokta] : [] });
    await dokun("touchStart", a);
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
    // Hayalet parmağın 56 px üstündedir.
    await dokun("touchMove", { x: hedef.x, y: hedef.y + 56 });
    await expect(cubuk(page)).toContainText("yer değiştirecek");
    await dokun("touchEnd");
    await expect(kart(goz(page, "A", SALI, 4))).toHaveText("Kaya Trk");
  });
});

for (const [width, height] of [
  [1366, 657],
  [1366, 384],
  [844, 390],
  [390, 844],
] as const) {
  test(`${width}x${height}: dizince neden çubuğu ve ilk satır ekrandadır`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await parca(page, "dugme").click();
    await expect(cubuk(page)).toBeInViewport({ ratio: 1 });
    await expect(goz(page, "A", SALI, 0)).toBeInViewport({ ratio: 0.9 });
  });
}

test("ızgaranın üstü ekrandan çıkınca neden çubuğu üstte kalır", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 400 });
  await dizilmis(page);
  await sahne(page)
    .locator("[data-izgaralar]")
    .evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top - 20));
  await expect(cubuk(page)).toBeInViewport({ ratio: 1 });
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("dizilmiş hafta iki tablo olarak okunur; düğme ve yönerge görünmez", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(gorunenKartlar(page)).toHaveCount(45);
    await expect(sahne(page).locator("table:visible")).toHaveCount(2);
    await expect(
      sahne(page).getByText("Dizilmiş hafta: üç sınıf, altı gün, 90 ders saati"),
    ).toBeVisible();
    await expect(sahne(page).getByRole("button")).toHaveCount(0);
    await expect(cubuk(page)).toBeHidden();
    await expect(sahne(page).getByText("Burada deneyin")).toBeHidden();
  });

  test("dar ekranda sayfa yana taşmaz", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/tr/cizelge/");
    await expect(gorunenKartlar(page).first()).toBeVisible();
    // Betik kapalıyken ölçü ekran görüntüsünün eninden okunur.
    const { width } = (await page.locator("html").boundingBox()) ?? { width: 0 };
    expect(width).toBe(360);
  });
});
