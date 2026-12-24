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
  await expect(gorunenKartlar(page)).toHaveCount(22);
  await expect(parca(page, "dugme")).toBeHidden();
  await expect(parca(page, "bitti")).toHaveText("Hepsi yerleşti");
  // Uygulamadaki gibi: dizilince bekleyenler bölümü kalkar.
  await expect(parca(page, "havuz")).toBeHidden();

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
  await expect(gorunenKartlar(page)).toHaveCount(23);
  await expect(parca(page, "sonraki")).toHaveAttribute("aria-disabled", "true");
  await parca(page, "sonraki").click({ force: true });
  await expect(aralik).toHaveText("Cum–Pzr");
  await expect(durum(page)).toHaveText("Cuma–Pazar gösteriliyor.");
  await parca(page, "onceki").click();
  await expect(aralik).toHaveText("Sal–Per");
});

test("tıkla-seç, tıkla-bırak: işaretler, boş göze taşıma, geri alma", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 2).click();
  await expect(cubuk(page)).toHaveText(
    "Mezun Sayısal A · Kaya (Türkçe, Salı 3–4. saat) alındı. Koymak istediğiniz noktalı kutuyu seçin.",
  );
  await expect(goz(page, "A", SALI, 2)).toHaveAttribute("data-isaret", "kaynak");
  await expect(goz(page, "A", CARSAMBA, 4)).toHaveAttribute("data-isaret", "olur");
  await expect(goz(page, "A", CARSAMBA, 6)).toHaveAttribute("data-isaret", "olur");
  await expect(sahne(page).locator('td[data-sinif="B"][data-isaret]')).toHaveCount(0);

  await goz(page, "A", CARSAMBA, 4).hover();
  await expect(cubuk(page)).toHaveText("Çarşamba 5–6. saat: Buraya bırakılabilir.");
  // Dersin kaplayacağı iki saat birlikte boyanır.
  await expect(sahne(page).locator("td[data-hedef]")).toHaveCount(2);
  await goz(page, "A", CARSAMBA, 4).click();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Kaya Trk");
  await expect(kart(goz(page, "A", SALI, 2))).toBeHidden();
  await expect(bildirim(page)).toHaveText(
    "Mezun Sayısal A · Kaya (Türkçe) yerleşti: Çarşamba 5–6. saat.",
  );
  await expect(cubuk(page)).toHaveText(IPUCU);
  await expect(sahne(page).locator("[data-isaret]")).toHaveCount(0);

  await parca(page, "bildirim-geri").click();
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
  await expect(parca(page, "bildirim")).toBeHidden();
  await expect(durum(page)).toContainText("Geri alındı: Hasan Kaya, Türkçe, Mezun Sayısal A.");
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
  await expect(kart(ders)).toHaveText("Avcı Biy");
});

test("ders eldeyken Geri al yalnız dersi bırakır; dizilen hafta durur", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await parca(page, "geri").click();
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  await expect(gorunenKartlar(page)).toHaveCount(22);
});

for (const [ad, sinif, kaynak, hedef, saat, neden, kural] of [
  [
    "kapalı gün",
    "A",
    [CARSAMBA, 0],
    [SALI, 0],
    "Salı 1–2. saat",
    "Ayşe Uçar, Salı 1. saatte kapalı",
    "Ayşe Uçar",
  ],
  [
    "öğretmen başka sınıfta",
    "A",
    [SALI, 2],
    [PERSEMBE, 0],
    "Perşembe 1–2. saat",
    "Hasan Kaya Perşembe 1. saatte Mezun Sayısal B sınıfında",
    "aynı saatte iki sınıfa konmaz",
  ],
  [
    "günlük sınır",
    "B",
    [CARSAMBA, 2],
    [PERSEMBE, 0],
    "Perşembe 1–2. saat",
    "Mezun Sayısal B sınıfı Perşembe günü Matematik dersinden en çok 2 saat görmeli, burada 4 saat olur",
    "günde en çok 2 saat",
  ],
  [
    "taralı son saat",
    "A",
    [CARSAMBA, 0],
    [SALI, 6],
    "Salı 6–7. saat",
    "Ayşe Uçar, Salı 6. saatte kapalı",
    "Ayşe Uçar",
  ],
  [
    "yer değişmez",
    "A",
    [SALI, 2],
    [CARSAMBA, 0],
    "Çarşamba 1–2. saat",
    "Takas olmaz, Uçar (Matematik, Çarşamba 1–2. saat) eski yerine geçemiyor: Ayşe Uçar, Salı 3. saatte kapalı",
    "Ayşe Uçar",
  ],
] as const) {
  test(`ret, ${ad}: neden yazar, ilgili kural vurgulanır, ders elde kalır`, async ({ page }) => {
    await dizilmis(page);
    await goz(page, sinif, kaynak[0], kaynak[1]).click();
    const yer = goz(page, sinif, hedef[0], hedef[1]);
    await expect(yer).toHaveAttribute("data-isaret", "engel");
    await yer.click();
    await expect(cubuk(page)).toHaveText(`${saat}: ${neden}`);
    await expect(parca(page, "vazgec")).toBeVisible();
    // Aynı neden ikinci bir kutuda yinelenmez; ekran okuyucu bütün cümleyi duyar.
    await expect(parca(page, "bildirim")).toBeHidden();
    await expect(durum(page)).toHaveText(
      `Bırakılamadı, ders hâlâ elinizde: ${neden}. Başka saat seçin ya da Esc’ye basın.`,
    );
    await expect(goz(page, sinif, kaynak[0], kaynak[1])).toHaveAttribute("data-isaret", "kaynak");
    const vurgu = sahne(page).locator("[data-kural][data-etkin]");
    await expect(vurgu).toHaveCount(1);
    await expect(vurgu).toContainText(kural);
    await page.keyboard.press("Escape");
    await expect(vurgu).toHaveCount(0);
  });
}

test("boş saat komşu dersi oynatmaz: “!” yalnız dolu saatte, sığmayan saatte neden yazar", async ({
  page,
}) => {
  await dizilmis(page);
  for (const [gun, saat] of [
    [SALI, 0],
    [CARSAMBA, 2],
    [PERSEMBE, 4],
  ] as const) {
    await goz(page, "A", gun, saat).click();
    const takaslar = sahne(page).locator('td[data-isaret="takas"]:not([data-ortulu])');
    expect(await takaslar.count()).toBe(await takaslar.locator(".cz-kart:not([hidden])").count());
    await page.keyboard.press("Escape");
  }
  await goz(page, "A", SALI, 0).click();
  const bos = goz(page, "A", PERSEMBE, 6);
  await expect(bos).toHaveAttribute("data-isaret", "engel");
  await bos.click();
  await expect(cubuk(page)).toHaveText(
    "Perşembe 6–7. saat: 2 saatlik ders buraya sığmıyor: yanında Ünal (Fizik, Perşembe 5–6. saat) var",
  );
  await expect(kart(goz(page, "A", PERSEMBE, 4))).toHaveText("Ünal Fzk");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
});

test("başka sınıfın satırına bırakılmaz", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "B", SALI, 0).click();
  await expect(cubuk(page)).toHaveText("Bu ders yalnız Mezun Sayısal A satırına bırakılır.");
  await expect(parca(page, "bildirim")).toBeHidden();
  await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  await expect(kart(goz(page, "B", SALI, 0))).toHaveText("Koç Kim");
});

test("dolu göz: iki ders yer değiştirir; Ctrl+Z geri alır, bir daha basınca hafta boşalır", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", SALI, 2).hover();
  const soz = "Avcı (Biyoloji, Salı 1–2. saat) ile Kaya (Türkçe, Salı 3–4. saat) yer değiştir";
  await expect(cubuk(page)).toHaveText(`Salı 3–4. saat: ${soz}ecek`);
  await goz(page, "A", SALI, 2).click();
  await expect(bildirim(page)).toHaveText(`${soz}di.`);
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Avcı Biy");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  await page.keyboard.press("Control+z");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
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
  await surukle(page, goz(page, "A", SALI, 2), goz(page, "A", CARSAMBA, 4));
  await expect(hayalet).toBeVisible();
  await expect(hayalet).toHaveText("KayaTrk");
  const [h, g] = [await orta(hayalet), await orta(goz(page, "A", CARSAMBA, 4))];
  expect(Math.hypot(h.x - g.x, h.y - g.y)).toBeLessThan(3);
  await page.mouse.up();
  await expect(hayalet).toBeHidden();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Kaya Trk");
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  expect(await ihlaller(page)).toEqual([]);
});

test("sürüklerken Esc ve ızgaranın dışına bırakmak vazgeçirir", async ({ page }) => {
  await dizilmis(page);
  await surukle(page, goz(page, "A", SALI, 2), goz(page, "A", CARSAMBA, 4));
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
  await surukle(page, goz(page, "A", SALI, 2), parca(page, "bitti"));
  await page.mouse.up();
  await expect(bildirim(page)).toHaveText("Taşımadan vazgeçildi.");
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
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
  await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Avcı Biy");
});

test("ders eldeyken gün okuna basınca elde kalır, öbür yarıya bırakılır", async ({ page }) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await parca(page, "sonraki").click();
  await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  await goz(page, "A", CUMA, 4).click();
  await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Avcı Biy");
  await parca(page, "geri").click();
  // Geri alınan dersin günü açılır.
  await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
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
    await expect(goz(page, "A", SALI, 0)).toHaveAccessibleName("Elif Avcı, Biyoloji, Salı 1. saat");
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
    for (let i = 0; i < 14; i++) await page.keyboard.press("ArrowRight");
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
    await expect(durum(page)).toHaveText(/^Elif Avcı dersi alındı, haftada \d+ yer uygun\.$/);
    await expect(cubuk(page)).toContainText("← → saat · Ctrl+← → uygun saat · ↑ ↓ gün");
    // Ders eldeyken satır değişmez: aşağı ok sonraki gündür, Ctrl ile yan ok uygun saate atlar.
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    await expect(goz(page, "A", CUMA, 0)).toBeFocused();
    await page.keyboard.press("Control+ArrowRight");
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Boş, Cuma 5. saat, konabilir");
    await page.keyboard.press("Enter");
    await expect(goz(page, "A", CUMA, 4)).toBeFocused();
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Elif Avcı, Biyoloji, Cuma 5. saat");
    await expect(durum(page)).toHaveText(
      "Elif Avcı, Biyoloji, Mezun Sayısal A: yerleşti, Cuma 5–6. saat.",
    );
    await page.keyboard.press("Control+z");
    await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  });

  test("reddin nedeni gün ve saati yinelemeden bir kez duyurulur; kalıcı yönerge vardır", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", CARSAMBA, 0).focus();
    await page.keyboard.press("t");
    await page.keyboard.press("PageUp");
    await expect(durum(page)).toHaveText("Konamaz: Ayşe Uçar o gün kapalı.");
    // Her Enter duyulur: aynı cümle de yeniden yazılır.
    const ret =
      "Bırakılamadı, ders hâlâ elinizde: Ayşe Uçar, Salı 1. saatte kapalı. Başka saat seçin ya da Esc’ye basın.";
    await page.keyboard.press("Enter");
    await expect(durum(page)).toHaveText(ret);
    const ilk = await durum(page).evaluate((e) => e.textContent);
    await page.keyboard.press("Enter");
    await expect(durum(page)).toHaveText(ret);
    expect(await durum(page).evaluate((e) => e.textContent)).not.toBe(ilk);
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
  await goz(page, "A", SALI, 2).click();
  for (const saat of [0, 2, 4]) await goz(page, "A", CARSAMBA, saat).hover();
  expect(await duyurular()).toHaveLength(1);
  await goz(page, "A", CARSAMBA, 4).click();
  const hepsi = await duyurular();
  expect(hepsi).toHaveLength(2);
  expect(hepsi[1]).toContain("Hasan Kaya’nın PDF önizlemesi de güncellendi.");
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

test("sayfa kayınca neden çubuğu ızgarayı örtmez, çerçevede kalır", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 400 });
  await dizilmis(page);
  await sahne(page)
    .locator("[data-izgaralar]")
    .evaluate((e) => window.scrollBy(0, e.getBoundingClientRect().top));
  await expect(cubuk(page)).not.toBeInViewport();
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("dizilmiş hafta tek tablo olarak okunur; düğme ve yönerge görünmez", async ({ page }) => {
    await page.goto("/tr/cizelge/");
    await expect(gorunenKartlar(page)).toHaveCount(45);
    await expect(sahne(page).locator("table:visible")).toHaveCount(1);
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
