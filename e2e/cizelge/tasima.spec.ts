// Canlı önizlemede taşımanın dürüstlüğü: konacak yer görünür ya da nerede olduğu yazar, söz ile ekran birbirini
// tutar, süreli sözler süresinde kapanır, hiçbir parça gün oklarını ve ızgarayı örtmez. Dokunma 390 ve 360'ta.
import { expect, type Locator, type Page, test } from "@playwright/test";
import {
  ac,
  bildirim,
  CARSAMBA,
  CUMA,
  cubuk,
  dizilmis,
  goz,
  kart,
  orta,
  PERSEMBE,
  parca,
  SALI,
  sahne,
} from "./onizleme";

const kutu = async (oge: Locator) => {
  const k = await oge.boundingBox();
  if (!k) throw new Error("öge görünmüyor");
  return k;
};

/** Ögenin ortasına basınca o öge mi basılır (üstünde başka bir şey yok mu). */
const acikta = (oge: Locator) =>
  oge.evaluate((e) => {
    e.scrollIntoView({ block: "center", behavior: "instant" });
    const r = e.getBoundingClientRect();
    return [0.15, 0.5, 0.85].every((x) =>
      [0.2, 0.5, 0.8].every((y) =>
        e.contains(document.elementFromPoint(r.left + r.width * x, r.top + r.height * y)),
      ),
    );
  });

/** Gün okları, gün başlıkları ve sınıf satırı hiçbir hâlde örtülmez. */
async function ortusuz(page: Page): Promise<void> {
  for (const oge of [
    parca(page, "onceki"),
    parca(page, "sonraki"),
    sahne(page).locator(".cz-kose"),
    sahne(page).locator("th.cz-gun:visible").first(),
    goz(page, "A", SALI, 0),
  ]) {
    if (await oge.isVisible()) expect(await acikta(oge)).toBe(true);
  }
}

async function surukleBirak(page: Page, nereden: Locator, nereye: Locator): Promise<void> {
  const [a, b] = [await orta(nereden), await orta(nereye)];
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.mouse.up();
}

test.describe("fare", () => {
  test.use({ viewport: { width: 1366, height: 900 }, reducedMotion: "reduce" });

  test("görünen günlerde noktalı kutu yoksa çubuk söyler, hangi günde kaç kutu olduğu okun yanında yazar", async ({
    page,
  }) => {
    await dizilmis(page);
    await expect(parca(page, "uygun")).toBeHidden();
    await goz(page, "A", SALI, 0).click();
    await expect(sahne(page).locator('td[data-isaret="olur"]:visible')).toHaveCount(0);
    await expect(cubuk(page)).toContainText(
      "Bu günlerde noktalı kutu yok. Öbür günlere geçin ya da “!” olan dersle yer değiştirin.",
    );
    await expect(parca(page, "uygun")).toHaveText(/^Noktalı kutu: Cum\s3 · Cmt\s3$/);
    await parca(page, "sonraki").click();
    await expect(sahne(page).locator('td[data-isaret="olur"]:visible')).toHaveCount(6);
    await expect(cubuk(page)).toContainText("Koymak istediğiniz noktalı kutuyu seçin.");
    await expect(parca(page, "uygun")).toBeHidden();
    // Vazgeçince dersin alındığı günler açılır.
    await page.keyboard.press("Escape");
    await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  });

  test("ders 6–7. saate konur; bütün dersler için çubuğun sözü görünen işaretlerle tutar", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).click();
    await parca(page, "sonraki").click();
    await goz(page, "A", CUMA, 6).click();
    await expect(kart(goz(page, "A", CUMA, 5))).toHaveText("Kaya Trk");
    await expect(goz(page, "A", CUMA, 6)).toBeHidden();
    await expect(goz(page, "A", CUMA, 4)).toBeVisible();
    await parca(page, "bildirim-geri").click();
    for (const sinif of ["A", "B", "E"] as const) {
      for (const gun of [SALI, CARSAMBA, PERSEMBE] as const) {
        const ders = goz(page, sinif, gun, 0);
        await ders.click();
        const nokta = await sahne(page).locator('td[data-isaret="olur"]:visible').count();
        const soz = (await cubuk(page).textContent()) ?? "";
        expect(soz.includes("Koymak istediğiniz noktalı kutuyu"), soz).toBe(nokta > 0);
        await ders.click();
      }
    }
  });

  test("Ayşe Uçar’ın dersi alınınca salının bütün saatleri kapalıdır, basınca nedeni yazar", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", CARSAMBA, 0).click();
    const sali = sahne(page).locator(`td[data-sinif="A"][data-gun="${SALI}"]:visible`);
    for (const g of await sali.all()) await expect(g).toHaveAttribute("data-isaret", "engel");
    await goz(page, "A", SALI, 6).click();
    await expect(cubuk(page)).toHaveText("Salı 6–7. saat: Ayşe Uçar, Salı 6. saatte kapalı");
    await expect(parca(page, "durum")).toContainText("Ayşe Uçar, Salı 6. saatte kapalı");
  });

  test("sürüklenen ders konamayan yere bırakılınca yerine döner; söz bunu söyler ve süresinde kapanır", async ({
    page,
  }) => {
    await page.clock.install();
    await dizilmis(page);
    await surukleBirak(page, goz(page, "A", CARSAMBA, 0), goz(page, "A", SALI, 0));
    await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
    await expect(parca(page, "vazgec")).toBeHidden();
    await expect(bildirim(page)).toHaveText("Taşınmadı: Ayşe Uçar, Salı 1. saatte kapalı.");
    await expect(cubuk(page)).toHaveText("Ayşe Uçar, Salı 1. saatte kapalı");
    await expect(sahne(page).locator("[data-kural][data-etkin]")).toContainText("Ayşe Uçar");
    await page.mouse.move(5, 5);
    await page.clock.runFor(6000);
    await expect(cubuk(page)).toHaveText("Bütün 90 saat yerleşti.");
    await expect(sahne(page).locator("[data-kural][data-etkin]")).toHaveCount(0);
    await expect(parca(page, "bildirim")).toBeVisible();
    await page.clock.runFor(5000);
    await expect(parca(page, "bildirim")).toBeHidden();
  });

  test("reddin bildirimi yeni hedefte, Vazgeç’te ve dışarı basınca kapanır", async ({ page }) => {
    await dizilmis(page);
    const ret = async () => {
      await goz(page, "A", CARSAMBA, 0).click();
      await goz(page, "A", SALI, 0).click();
      await expect(parca(page, "bildirim")).toBeVisible();
    };
    await ret();
    await goz(page, "A", CARSAMBA, 4).hover();
    await expect(parca(page, "bildirim")).toBeHidden();
    await page.keyboard.press("Escape");
    for (const kapat of [
      () => parca(page, "vazgec").click(),
      () => page.locator(".ana-ilk h1").click(),
    ]) {
      await ret();
      await kapat();
      await expect(parca(page, "bildirim")).toBeHidden();
      await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
    }
  });

  test("neden çubuğuna ve gün seçicinin boş yerine basmak dersi bıraktırmaz", async ({ page }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).click();
    await cubuk(page).click();
    await parca(page, "aralik").click();
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  });

  test("süs sekmeye basınca yalnız Program ekranının açık olduğu yazar", async ({ page }) => {
    await ac(page);
    const sekmeler = parca(page, "sekmeler");
    await expect(sekmeler).toHaveAttribute("aria-hidden", "true");
    await sekmeler.getByText("Program", { exact: true }).click();
    await expect(parca(page, "bildirim")).toBeHidden();
    await sekmeler.getByText("Öğretmenler").click();
    await expect(bildirim(page)).toHaveText("Bu önizlemede yalnız Program ekranı açık.");
  });

  test("Ctrl+Z yalnız odak örnekteyken geri alır", async ({ page }) => {
    await dizilmis(page);
    await page.locator("footer a").first().focus();
    await page.keyboard.press("Control+z");
    await expect(kart(goz(page, "A", SALI, 0))).toBeVisible();
  });

  test("klavye kullanınca çerçevenin altında görünür yönerge çıkar", async ({ page }) => {
    await ac(page);
    await parca(page, "dugme").focus();
    await page.keyboard.press("Enter");
    await expect(parca(page, "yonerge")).toHaveText(
      "Klavyeyle: oklar gezer, T dersi alır, Enter bırakır, Esc vazgeçer, Ctrl+Z geri alır.",
    );
    await expect(parca(page, "yonerge")).toBeVisible();
  });

  test("işaretlerin anlamı çerçevenin hemen altında, dizilince görünür", async ({ page }) => {
    await ac(page);
    const isaretler = sahne(page).getByRole("list", { name: "Taşırken işaretler" });
    await expect(isaretler).toBeHidden();
    await parca(page, "dugme").click();
    await expect(isaretler.getByRole("listitem")).toHaveText([
      "Elinizdeki ders",
      "Boş, konabilir",
      "!İki ders yer değiştirir",
      "Konamaz; basınca nedeni yazar",
    ]);
  });
});

/** WCAG 1.4.12: metin aralığı büyütülür. */
const METIN_ARALIGI =
  "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }";

for (const [width, height] of [
  [1366, 768],
  // %175 ve %200 büyütme.
  [780, 439],
  [683, 384],
  [390, 844],
  [360, 740],
  [320, 640],
] as const) {
  for (const aralik of [false, true]) {
    test(`${width}x${height}${aralik ? ", metin aralığı büyük" : ""}: gün okları ve başlıklar hiçbir hâlde örtülmez`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await dizilmis(page);
      if (aralik) {
        await page.evaluate((css) => {
          const stil = new CSSStyleSheet();
          stil.replaceSync(css);
          document.adoptedStyleSheets.push(stil);
        }, METIN_ARALIGI);
      }
      await ortusuz(page);
      await goz(page, "A", SALI, 0).click();
      await ortusuz(page);
      await goz(page, "A", SALI, 2).click();
      await expect(parca(page, "bildirim")).toBeVisible();
      await ortusuz(page);
      // Neden çubuğunun yazısı kutusunun içinde.
      const [soz, cerceve] = [await kutu(cubuk(page)), await kutu(parca(page, "cubuk"))];
      expect(soz.y).toBeGreaterThanOrEqual(cerceve.y - 0.5);
      expect(soz.y + soz.height).toBeLessThanOrEqual(cerceve.y + cerceve.height + 0.5);
      await parca(page, "sonraki").click();
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
    });
  }
}

for (const [width, height] of [
  [390, 844],
  [360, 740],
] as const) {
  test.describe(`dokunma ${width}`, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: true });

    test("al, başka güne geç, bırak, geri al", async ({ page }) => {
      await dizilmis(page);
      await expect(parca(page, "aralik")).toHaveText("Sal");
      await parca(page, "tamam").tap();
      await expect(cubuk(page)).toHaveText("Yerleşmiş dersi taşımak için dokunun");
      await goz(page, "A", SALI, 0).tap();
      await expect(cubuk(page)).toHaveText(
        "Bu günde noktalı kutu yok. Öbür günlere geçin ya da “!” olan dersle yer değiştirin.",
      );
      await expect(parca(page, "uygun-gunler")).toHaveText(/^Cum\s3 · Cmt\s3$/);
      await ortusuz(page);
      for (let i = 0; i < 3; i++) await parca(page, "sonraki").tap();
      await expect(parca(page, "aralik")).toHaveText("Cum");
      await expect(cubuk(page)).toHaveText("Koymak istediğiniz noktalı kutuya dokunun.");
      await goz(page, "A", CUMA, 4).tap();
      await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Kaya Trk");
      await expect(parca(page, "bildirim-geri")).toBeInViewport({ ratio: 1 });
      await parca(page, "bildirim-geri").tap();
      await expect(parca(page, "aralik")).toHaveText("Sal");
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
    });

    test("yer değiştirmeyi ilk dokunuş kısaca sorar ve duyurur, ikincisi yapar", async ({
      page,
    }) => {
      await dizilmis(page);
      await goz(page, "A", SALI, 0).tap();
      await goz(page, "A", SALI, 4).tap();
      await expect(cubuk(page)).toHaveText("Yer değiştirmek için aynı kutuya yeniden dokunun.");
      await expect(parca(page, "durum")).toHaveText(
        "Mezun Sayısal A · Hasan Kaya (Salı 1. saat) ile Mezun Sayısal A · Zeynep Koç (Salı 5. saat) yer değiştirecek. Yer değiştirmek için aynı kutuya yeniden dokunun.",
      );
      await ortusuz(page);
      await goz(page, "A", SALI, 4).tap();
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Koç Kim");
      await ortusuz(page);
    });

    test("taralı saate dokununca ders elde kalır, neden görünür ve duyurulur", async ({ page }) => {
      await dizilmis(page);
      await parca(page, "sonraki").tap();
      await goz(page, "A", CARSAMBA, 0).tap();
      await parca(page, "onceki").tap();
      await goz(page, "A", SALI, 6).tap();
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
      await expect(cubuk(page)).toHaveText("Ayşe Uçar, Salı 6. saatte kapalı");
      await expect(parca(page, "durum")).toHaveText(
        "Bırakılamadı, ders hâlâ elinizde: Ayşe Uçar, Salı 6. saatte kapalı. Başka saat seçin ya da Vazgeç’e dokunun.",
      );
      await expect(parca(page, "vazgec")).toBeVisible();
      await ortusuz(page);
    });

    test("basılı tutup sürükleyince hedef parmağın altındaki gözdür ve boyanır", async ({
      page,
    }) => {
      // "Programı diz"den sonraki yumuşak kaydırma ölçü alınırken sürmesin: iki gözün yeri aynı andan olsun.
      await page.emulateMedia({ reducedMotion: "reduce" });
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
      await dokun("touchMove", hedef);
      await expect(goz(page, "A", SALI, 4)).toHaveAttribute("data-hedef", "takas");
      await expect(cubuk(page)).toContainText("yer değiştirecek");
      const hayalet = await orta(parca(page, "hayalet"));
      expect(hayalet.y).toBeLessThan(hedef.y - 40);
      await dokun("touchEnd");
      await expect(kart(goz(page, "A", SALI, 4))).toHaveText("Kaya Trk");
    });

    test("önizlemenin nereden olduğu açıkta yazar", async ({ page }) => {
      await ac(page);
      await expect(
        sahne(page).getByText("Bilgisayardaki Program ekranından bir bölüm"),
      ).toBeVisible();
    });
  });
}
