// Canlı önizlemenin davranışı: dizme, gün sayfası, taşıma (tıkla, sürükle, dokun, klavye), ret, yer
// değiştirme sorusu, sabitleme, geri ve ileri alma, baştan başlama, tek canlı bölge, betiksiz hâl. Çubuktaki sözler uygulamanınkidir.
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
  soru,
} from "./onizleme";

test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

const durum = (page: Page) => parca(page, "durum");

async function surukle(page: Page, nereden: Locator, nereye: Locator): Promise<void> {
  const a = await orta(nereden);
  const b = await orta(nereye);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
}

test("dizmeden önce kaç ders saati dizilmediği yazar; Programı diz 45 dersi dizer, program hazır olur", async ({
  page,
}) => {
  await ac(page);
  await expect(cubuk(page)).toHaveText("90 ders saati dizilmedi");
  await expect(parca(page, "havuz-basi")).toHaveText("Dizilmeyen dersler: 90 saat");
  await expect(gorunenKartlar(page)).toHaveCount(0);
  for (const ad of ["geri", "ileri"]) await expect(parca(page, ad)).toBeDisabled();
  await parca(page, "havuz").click();
  await expect(parca(page, "dugme")).toHaveAttribute("data-vurgu", "");

  await parca(page, "dugme").click();
  await expect(cubuk(page)).toHaveText("Program hazır");
  await expect(parca(page, "cubuk")).toHaveAttribute("data-tur", "hazir");
  await expect(gorunenKartlar(page)).toHaveCount(22);
  await expect(parca(page, "dugme")).toBeHidden();
  // Uygulamadaki gibi: dizilince dizilmeyen dersler kalkar, bildirim çıkmaz.
  await expect(parca(page, "havuz")).toBeHidden();
  await expect(parca(page, "bildirim")).toBeHidden();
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
  await expect(cubuk(page)).toHaveText("Yeşil saate basın: Sal 5, Sal 6, Çar 5…");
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
    "Mezun Sayısal A · HK Türkçe dizildi ve sabitlendi: Çarşamba 5–6. saat.",
  );
  await expect(cubuk(page)).toHaveText("Program hazır");
  await expect(sahne(page).locator("[data-isaret]")).toHaveCount(0);

  await expect(parca(page, "bildirim-eylem")).toHaveText("Geri al");
  await parca(page, "bildirim-eylem").click();
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Kaya Trk");
  await expect(bildirim(page)).toHaveText("Mezun Sayısal A · HK Türkçe eski yerine döndü");
  await expect(parca(page, "bildirim-eylem")).toHaveText("İleri al");
  await parca(page, "bildirim-eylem").click();
  await expect(kart(goz(page, "A", CARSAMBA, 4))).toHaveText("Kaya Trk");
  await expect(bildirim(page)).toHaveText("İleri alındı: Mezun Sayısal A · HK Türkçe taşındı");
});

test("elle konan ders sabitlenir: oynamadığını söyler, sabitleme kaldırılınca taşınır", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", SALI, 4).click();
  const ders = goz(page, "A", SALI, 4);
  await expect(ders).toHaveAttribute("data-sabit", "");
  await ders.click();
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
  await expect(cubuk(page)).toHaveText(
    "Mezun Sayısal A · EA Biyoloji sabitlenmiş, yerinden oynamaz.",
  );
  await expect(parca(page, "yonerge")).toContainText("Elle koyduğunuz ders yerinde sabitlenir.");
  await expect(parca(page, "sabitle")).toHaveText("Sabitlemeyi kaldır");
  await parca(page, "sabitle").click();
  await expect(bildirim(page)).toHaveText("Sabitleme kaldırıldı.");
  await expect(ders).not.toHaveAttribute("data-sabit");
  await ders.click();
  await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  await expect(parca(page, "sabitle")).toHaveText("Yerine sabitle");
  await parca(page, "sabitle").click();
  await expect(bildirim(page)).toHaveText("Ders sabitlendi.");
  await expect(ders).toHaveAttribute("data-sabit", "");
  // Sabitlenmiş dersin yerine başka ders konmaz.
  await goz(page, "A", SALI, 2).click();
  await ders.click();
  await expect(cubuk(page)).toHaveText(
    "Salı 5–6. saat: Mezun Sayısal A sınıfının Salı 5. saatindeki ders sabitlenmiş",
  );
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
    "günün son saati",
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

test("iki saat sığmayan boş saatte yanındaki ders yer değiştirir: harfiyle işaretlidir, önce sorulur", async ({
  page,
}) => {
  await dizilmis(page);
  await goz(page, "A", SALI, 0).click();
  const bos = goz(page, "A", PERSEMBE, 6);
  await expect(bos).toHaveAttribute("data-isaret", "takas");
  await expect(bos).toHaveAttribute("data-harf", "MÜ");
  await bos.click();
  await expect(soru(page)).toHaveAccessibleDescription(
    "Mezun Sayısal A · Elif Avcı (Salı 1. saat) ile Mezun Sayısal A · Murat Ünal (Perşembe 5. saat) yer değiştirecek.",
  );
  await parca(page, "soru-evet").click();
  await expect(kart(goz(page, "A", PERSEMBE, 4))).toHaveText("Avcı Biy");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Ünal Fzk");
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

test("dolu saat: yer değiştirmeden önce sorulur; Vazgeç bir şey değiştirmez, Yer değiştir ikisini de sabitler", async ({
  page,
}) => {
  await dizilmis(page);
  const olay =
    "Mezun Sayısal A · Elif Avcı (Salı 1. saat) ile Mezun Sayısal A · Hasan Kaya (Salı 3. saat) yer değiştir";
  await goz(page, "A", SALI, 0).click();
  await expect(goz(page, "A", SALI, 2)).toHaveAttribute("data-isaret", "takas");
  await goz(page, "A", SALI, 2).hover();
  await expect(cubuk(page)).toHaveText(`Salı 3–4. saat: ${olay}ecek`);
  await goz(page, "A", SALI, 2).click();
  await expect(soru(page)).toHaveAccessibleName("Dersler yer değiştirsin mi?");
  await expect(soru(page)).toHaveAccessibleDescription(`${olay}ecek.`);
  // Odak Vazgeç'te başlar; çerçevenin gerisi basılmaz.
  await expect(parca(page, "soru-hayir")).toBeFocused();
  expect(await parca(page, "izgaralar").evaluate((e) => e.inert)).toBe(true);
  await parca(page, "soru-hayir").click();
  await expect(soru(page)).toBeHidden();
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");

  await goz(page, "A", SALI, 0).click();
  await goz(page, "A", SALI, 2).click();
  await parca(page, "soru-evet").click();
  await expect(bildirim(page)).toHaveText(`${olay}di, yerlerinde sabitlendi.`);
  await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Avcı Biy");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
  await expect(sahne(page).locator("td[data-sabit]")).toHaveCount(2);

  await page.keyboard.press("Control+z");
  await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
  await expect(bildirim(page)).toHaveText("4 saat eski yerine döndü");
  await expect(sahne(page).locator("td[data-sabit]")).toHaveCount(0);
  // Uygulamadaki gibi: dizmenin kendisi de bir adımdır; ileri alınca hafta geri gelir.
  await page.keyboard.press("Control+z");
  await expect(gorunenKartlar(page)).toHaveCount(0);
  await expect(bildirim(page)).toHaveText("90 saat haftadan çıktı");
  await expect(parca(page, "dugme")).toBeFocused();
  await page.keyboard.press("Control+y");
  await expect(gorunenKartlar(page)).toHaveCount(22);
  await expect(bildirim(page)).toHaveText("İleri alındı: 90 saat dizildi");
});

test("Baştan başla haftayı ilk sayfadan boşaltır", async ({ page }) => {
  await ac(page);
  await expect(parca(page, "bastan")).toBeHidden();
  await parca(page, "dugme").click();
  await parca(page, "sonraki").click();
  await parca(page, "bastan").click();
  await expect(gorunenKartlar(page)).toHaveCount(0);
  await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  await expect(parca(page, "havuz-basi")).toHaveText("Dizilmeyen dersler: 90 saat");
  await expect(parca(page, "bastan")).toBeHidden();
  await expect(parca(page, "geri")).toBeDisabled();
});

test("çerçevenin boyu dizmeden, dizilince, tutarken, sorarken ve taşıdıktan sonra aynıdır", async ({
  page,
}) => {
  for (const [width, height] of [
    [1920, 1080],
    [1366, 900],
    [820, 900],
    [640, 900],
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
    // En uzun nedenlerden biri: yer değişmez, öbür ders eski yere geçemez.
    if (width > 1000) await goz(page, "A", CARSAMBA, 0).click();
    expect(await olc()).toEqual(once);
    await goz(page, "A", SALI, 2).click();
    expect(await olc()).toEqual(once);
    await parca(page, "soru-evet").click();
    expect(await olc()).toEqual(once);
    await goz(page, "A", SALI, 0).click();
    expect(await olc()).toEqual(once);
  }
});

test("fareyle sürükleme: hayalet imleci izler, bırakınca konur", async ({ page }) => {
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
  await surukle(page, goz(page, "A", SALI, 2), parca(page, "cubuk"));
  await page.mouse.up();
  await expect(durum(page)).toHaveText("Taşımadan vazgeçildi.");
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
    await expect(durum(page)).toHaveText(
      "Elif Avcı dersi alındı. Yeşil saate basın: Sal 5, Sal 6, Çar 5…",
    );
    await expect(cubuk(page)).toContainText("← → saat · Ctrl+← → uygun saat · ↑ ↓ gün");
    // Ders eldeyken satır değişmez: aşağı ok sonraki gündür, Ctrl ile yan ok uygun saate atlar.
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    await expect(goz(page, "A", CUMA, 0)).toBeFocused();
    await page.keyboard.press("Control+ArrowRight");
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName("Boş, Cuma 5. saat, konabilir");
    await page.keyboard.press("Enter");
    await expect(goz(page, "A", CUMA, 4)).toBeFocused();
    await expect(goz(page, "A", CUMA, 4)).toHaveAccessibleName(
      "Elif Avcı, Biyoloji, Cuma 5. saat, sabitlenmiş",
    );
    await expect(durum(page)).toHaveText(
      "Elif Avcı, Biyoloji, Mezun Sayısal A: dizildi ve sabitlendi, Cuma 5–6. saat.",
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

  test("P sabitler, sabitlenmiş ders T ile alınmaz; soruyu Esc kapatır, odak ızgaraya döner", async ({
    page,
  }) => {
    await dizilmis(page);
    const ders = goz(page, "A", SALI, 0);
    await ders.focus();
    await page.keyboard.press("p");
    await expect(ders).toHaveAttribute("data-sabit", "");
    await expect(ders).toBeFocused();
    await page.keyboard.press("t");
    await expect(durum(page)).toHaveText(
      "Mezun Sayısal A · EA Biyoloji sabitlenmiş, yerinden oynamaz.",
    );
    await page.keyboard.press("p");
    await expect(ders).not.toHaveAttribute("data-sabit");
    await page.keyboard.press("t");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect(parca(page, "soru-hayir")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(parca(page, "soru-evet")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(soru(page)).toBeHidden();
    await expect(ders).toBeFocused();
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
  test(`${width}x${height}: dizince durum yeri ve ilk satır ekrandadır`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await ac(page);
    await parca(page, "dugme").click();
    await expect(cubuk(page)).toBeInViewport({ ratio: 1 });
    await expect(goz(page, "A", SALI, 0)).toBeInViewport({ ratio: 0.9 });
  });
}

test("sayfa kayınca durum yeri ızgarayı örtmez, çerçevede kalır", async ({ page }) => {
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
