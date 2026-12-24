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
  soru,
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

  test("ders alınınca yeşil saatler adıyla yazar; görünen günde yoksa öteki günlerdekiler", async ({
    page,
  }) => {
    await dizilmis(page);
    const noktalar = sahne(page).locator('td[data-isaret="olur"]:visible');
    await goz(page, "A", SALI, 0).click();
    await expect(noktalar).toHaveCount(6);
    await expect(cubuk(page)).toHaveText(
      /^Yeşil saate basın: Sal 5, Sal 6, Çar 5… · HK, \S+: yer değişir, sorar$/,
    );
    await parca(page, "sonraki").click();
    await expect(noktalar).toHaveCount(3);
    await expect(cubuk(page)).toHaveText(
      /^Yeşil saate basın: Cum 5, Cum 6 · .+: yer değişir, sorar$/,
    );
    // Vazgeçince dersin alındığı günler açılır.
    await page.keyboard.press("Escape");
    await expect(parca(page, "aralik")).toHaveText("Sal–Per");
  });

  test("ders 6–7. saate konur; ilk sayfadaki her dersin o sayfada en az bir yeşil saati var", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).click();
    await parca(page, "sonraki").click();
    await goz(page, "A", CUMA, 6).click();
    await expect(kart(goz(page, "A", CUMA, 5))).toHaveText("Avcı Biy");
    await expect(goz(page, "A", CUMA, 6)).toBeHidden();
    await expect(goz(page, "A", CUMA, 4)).toBeVisible();
    await parca(page, "bildirim-eylem").click();
    const dersler = sahne(page).locator("td:has(> .cz-kart:not([hidden])):visible");
    await expect(dersler).toHaveCount(22);
    for (const ders of await dersler.all()) {
      await ders.click();
      const soz = (await cubuk(page).textContent()) ?? "";
      expect(
        await sahne(page).locator('td[data-isaret="olur"]:visible').count(),
        soz,
      ).toBeGreaterThan(0);
      expect(soz).toMatch(/^Yeşil saate basın: (Sal|Çar|Per) \d/);
      await ders.click();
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

  test("sürüklenen ders konamayan saate bırakılınca elde kalır, nedeni yazar", async ({ page }) => {
    await dizilmis(page);
    await surukleBirak(page, goz(page, "A", CARSAMBA, 0), goz(page, "A", SALI, 0));
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
    await expect(cubuk(page)).toContainText("Ayşe Uçar, Salı 1. saatte kapalı");
    await expect(cubuk(page)).toContainText("yer değişir, sorar");
    await expect(parca(page, "vazgec")).toBeVisible();
    await expect(parca(page, "sabitle")).toBeHidden();
    await expect(parca(page, "bildirim")).toBeHidden();
    await expect(sahne(page).locator("[data-kural][data-etkin]")).toContainText("Ayşe Uçar");
    await parca(page, "vazgec").click();
    await expect(cubuk(page)).toHaveText("Program hazır");
    await expect(sahne(page).locator("[data-kural][data-etkin]")).toHaveCount(0);
  });

  test("başka sınıfın satırına sürüklenen ders yerine döner; söz şeritte durur, süresinde kalkar", async ({
    page,
  }) => {
    await page.clock.install();
    await dizilmis(page);
    await surukleBirak(page, goz(page, "A", SALI, 0), goz(page, "B", SALI, 2));
    await expect(sahne(page)).not.toHaveAttribute("data-tutuyor");
    await expect(cubuk(page)).toHaveText("Bu ders yalnız Mezun Sayısal A satırına bırakılır.");
    await expect(parca(page, "bildirim")).toBeHidden();
    await page.clock.runFor(8500);
    await expect(cubuk(page)).toHaveText("Program hazır");
  });

  test("bildirim süresinde kapanır", async ({ page }) => {
    await page.clock.install();
    await dizilmis(page);
    await goz(page, "A", SALI, 0).click();
    await goz(page, "A", SALI, 4).click();
    await expect(parca(page, "bildirim")).toBeVisible();
    await page.mouse.move(5, 5);
    await page.clock.runFor(10_500);
    await expect(parca(page, "bildirim")).toBeHidden();
  });

  test("konamayan saatler uygulamadaki gibi kırmızıdır: boşu taralı, dolusu halkalı", async ({
    page,
  }) => {
    await dizilmis(page);
    await goz(page, "A", CARSAMBA, 0).click();
    const engelli = goz(page, "A", SALI, 4);
    await expect(engelli).toHaveAttribute("data-isaret", "engel");
    await expect(engelli).toHaveCSS("background-image", /repeating-linear-gradient/);
    await expect(engelli).toHaveCSS("background-color", "rgb(253, 228, 226)");
    await expect(kart(goz(page, "A", SALI, 0))).toHaveCSS("box-shadow", /rgb\(176, 32, 28\)/);
    await engelli.click();
    await expect(sahne(page).locator('td[data-hedef="engel"]')).toHaveCount(2);
    await expect(cubuk(page)).toHaveText("Salı 5–6. saat: Ayşe Uçar, Salı 5. saatte kapalı");
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  });

  test("durum yerine ve gün seçicinin boş yerine basmak dersi bıraktırmaz", async ({ page }) => {
    await dizilmis(page);
    await goz(page, "A", SALI, 0).click();
    await cubuk(page).click();
    await parca(page, "aralik").click();
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
  });

  test("çalışmayan düğmeler soluktur, okuyucuya görünmez; basınca bir satır söz çıkar", async ({
    page,
  }) => {
    await ac(page);
    const soluk = sahne(page).locator("[data-sus]:visible");
    expect(await soluk.count()).toBeGreaterThan(6);
    for (const oge of await soluk.all()) {
      expect(await oge.evaluate((e) => e.closest('[aria-hidden="true"]') !== null)).toBe(true);
      expect(await oge.evaluate((e) => e.matches("a, button, [tabindex]"))).toBe(false);
    }
    await parca(page, "sekmeler").getByText("Program", { exact: true }).click();
    await expect(parca(page, "bildirim")).toBeHidden();
    await parca(page, "sekmeler").getByText("Öğretmenler").click();
    await expect(bildirim(page)).toHaveText(
      "Bu düğme önizlemede çalışmaz. Burada haftayı dizip dersleri taşıyabilirsiniz.",
    );
    // Ders eldeyken soluk düğmeye basmak dersi bıraktırmaz.
    await parca(page, "dugme").click();
    await goz(page, "A", SALI, 0).click();
    await parca(page, "sekmeler").getByText("Okul").click();
    await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
    await expect(cubuk(page)).toContainText("Bu düğme önizlemede çalışmaz.");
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
      "Klavyeyle: oklar gezer, T dersi alır, Enter bırakır, P sabitler, Esc vazgeçer, Ctrl+Z geri alır.",
    );
    await expect(parca(page, "yonerge")).toBeVisible();
  });

  test("işaretlerin anlamı çerçevenin hemen altında, dizilince görünür", async ({ page }) => {
    await ac(page);
    const isaretler = sahne(page).getByRole("list", { name: "Taşırken işaretler" });
    await expect(isaretler).toBeHidden();
    await parca(page, "dugme").click();
    await expect(isaretler.getByRole("listitem")).toHaveText([
      "Kesik çizgili: elinizdeki ders",
      "⇄⇄ olan ders: yer değiştirir",
      "Kırmızı: konamaz; basınca nedeni yazar",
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
      await parca(page, "soru-evet").click();
      // Bildirim durum yerinde durur, hiçbir şeyi örtmez.
      await expect(parca(page, "bildirim")).toBeVisible();
      await ortusuz(page);
      // Bildirimin yazısı kutusunun içinde.
      const [soz, cerceve] = [await kutu(bildirim(page)), await kutu(parca(page, "bildirim"))];
      expect(soz.y).toBeGreaterThanOrEqual(cerceve.y - 0.5);
      expect(soz.y + soz.height).toBeLessThanOrEqual(cerceve.y + cerceve.height + 0.5);
      await parca(page, "geri").click();
      await goz(page, "A", SALI, 0).click();
      await parca(page, "sonraki").click();
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
      await ortusuz(page);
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
      await goz(page, "A", SALI, 0).tap();
      await expect(cubuk(page)).toHaveText(
        "Yeşil saate dokunun: Sal 5, Sal 6 · HK: yer değişir, sorar",
      );
      await expect(sahne(page).locator('td[data-isaret="olur"]:visible')).toHaveCount(3);
      await ortusuz(page);
      for (let i = 0; i < 3; i++) await parca(page, "sonraki").tap();
      await expect(parca(page, "aralik")).toHaveText("Cum");
      await goz(page, "A", CUMA, 4).tap();
      await expect(kart(goz(page, "A", CUMA, 4))).toHaveText("Avcı Biy");
      await expect(bildirim(page)).toHaveText(
        "Mezun Sayısal A · EA Biyoloji dizildi ve sabitlendi: Cuma 5–6. saat.",
      );
      await expect(parca(page, "bildirim-eylem")).toBeInViewport({ ratio: 1 });
      await parca(page, "bildirim-eylem").tap();
      await expect(parca(page, "aralik")).toHaveText("Sal");
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Avcı Biy");
    });

    test("görünen günde yeşil saat yoksa öteki günlerdekiler adıyla yazar; konan ders sabitlenince çözülür", async ({
      page,
    }) => {
      await dizilmis(page);
      for (let i = 0; i < 2; i++) await parca(page, "sonraki").tap();
      await expect(parca(page, "aralik")).toHaveText("Per");
      await goz(page, "A", PERSEMBE, 0).tap();
      await expect(sahne(page).locator('td[data-isaret="olur"]:visible')).toHaveCount(0);
      await expect(cubuk(page)).toHaveText(/^Uygun: (Sal|Çar|Cum) \d/);
      await parca(page, "vazgec").tap();
      // Sabitleme tuzak değildir: nedeni ve çözen düğme aynı yerdedir.
      await parca(page, "onceki").tap();
      await goz(page, "A", CARSAMBA, 0).tap();
      await parca(page, "sabitle").tap();
      await goz(page, "A", CARSAMBA, 0).tap();
      await expect(cubuk(page)).toContainText("sabitlenmiş, yerinden oynamaz.");
      await expect(parca(page, "sabitle")).toHaveText("Sabitlemeyi kaldır");
      await parca(page, "sabitle").tap();
      await goz(page, "A", CARSAMBA, 0).tap();
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
      await ortusuz(page);
    });

    test("yer değiştirmeden önce soru çerçevenin içinde açılır, düğmeleri ekrandadır", async ({
      page,
    }) => {
      await dizilmis(page);
      await goz(page, "A", SALI, 0).tap();
      await goz(page, "A", SALI, 2).tap();
      await expect(soru(page)).toBeInViewport({ ratio: 1 });
      for (const ad of ["soru-hayir", "soru-evet"]) {
        expect((await kutu(parca(page, ad))).height).toBeGreaterThanOrEqual(44);
      }
      await parca(page, "soru-evet").tap();
      await expect(kart(goz(page, "A", SALI, 0))).toHaveText("Kaya Trk");
      await ortusuz(page);
    });

    test("kırmızı saate dokununca ders elde kalır, neden görünür ve duyurulur", async ({
      page,
    }) => {
      await dizilmis(page);
      await parca(page, "sonraki").tap();
      await goz(page, "A", CARSAMBA, 0).tap();
      await parca(page, "onceki").tap();
      await goz(page, "A", SALI, 6).tap();
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
      await expect(cubuk(page)).toHaveText("Ayşe Uçar, Salı 6. saatte kapalı");
      await expect(parca(page, "durum")).toHaveText(
        "Bırakılamadı, ders hâlâ elinizde: Ayşe Uçar, Salı 6. saatte kapalı.",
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
      const hedef = await orta(goz(page, "A", SALI, 2));
      const oturum = await page.context().newCDPSession(page);
      const dokun = (type: "touchStart" | "touchMove" | "touchEnd", nokta?: typeof a) =>
        oturum.send("Input.dispatchTouchEvent", { type, touchPoints: nokta ? [nokta] : [] });
      await dokun("touchStart", a);
      await expect(sahne(page)).toHaveAttribute("data-tutuyor", "");
      await dokun("touchMove", hedef);
      await expect(goz(page, "A", SALI, 2)).toHaveAttribute("data-hedef", "takas");
      await expect(cubuk(page)).toContainText("yer değiştirecek");
      const hayalet = await orta(parca(page, "hayalet"));
      expect(hayalet.y).toBeLessThan(hedef.y - 40);
      await dokun("touchEnd");
      await parca(page, "soru-evet").tap();
      await expect(kart(goz(page, "A", SALI, 2))).toHaveText("Avcı Biy");
    });

    test("önizlemenin nereden olduğu açıkta yazar", async ({ page }) => {
      await ac(page);
      await expect(
        sahne(page).getByText("Bilgisayardaki Program ekranından bir bölüm"),
      ).toBeVisible();
    });
  });
}
