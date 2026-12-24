// Bilgi sayfaları (Özellikler, İndir, Yardım, Yenilikler, Rehber, 404): axe, yana taşma, sayfa içi
// çapalar, soru açılması, görsel yükleme önceliği ve indirme bağlantıları.
import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const ETIKETLER = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const SAYFALAR = [
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  "/tr/rehber/",
  "/tr/rehber/dershane-ders-programi-hazirlama/",
  "/tr/rehber/ogretmen-degisince-ders-programi/",
  "/tr/rehber/program-kagidi-nereye-asilir/",
  "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/",
];
const surum = JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string };

/** Kimliği verilen çapayı taşıyan açılır kutu. */
const kutu = (page: Page, kimlik: string) => page.locator(`details:has(> #${kimlik})`);

const tasma = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

async function tara(page: Page, ad: string): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(ETIKETLER).analyze();
  expect(sonuc.violations.map((v) => `${ad}: ${v.id} (${v.impact})`)).toEqual([]);
}

for (const [ekran, boyut] of [
  ["1366", { width: 1366, height: 768 }],
  ["390", { width: 390, height: 844 }],
] as const) {
  // Sayfa başına ayrı test: on axe taraması tek testte yük altında 30 saniyeye dayanıyordu.
  for (const yol of [...SAYFALAR, "/yok-boyle-bir-sayfa/"]) {
    test(`${ekran} ${yol}: axe ihlali yok, tek h1, yana taşma yok`, async ({ page }) => {
      await page.setViewportSize(boyut);
      await page.goto(yol);
      await expect(page.locator("h1")).toHaveCount(1);
      await tara(page, yol);
      expect(await tasma(page), `${yol} yana kayıyor`).toBeLessThanOrEqual(0);
    });
  }
}

test("rehber tabloları sözcük bölmeden kendi kabında kayar", async ({ page }) => {
  await page.setViewportSize({ width: 260, height: 600 });
  await page.goto("/tr/rehber/dershane-ders-programi-hazirlama/");
  const kap = page.getByRole("region", { name: "Sınıfların gelebildiği saatler tablosu" });
  expect(await kap.evaluate((k) => k.scrollWidth > k.clientWidth)).toBe(true);
  expect(
    await kap
      .locator("td")
      .first()
      .evaluate((t) => getComputedStyle(t).overflowWrap),
  ).toBe("normal");
});

test("320 piksel (yüzde 200 yakınlaştırma): açık sorularla bile yana taşma yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const yol of SAYFALAR) {
    await page.goto(yol);
    await page.locator("details").evaluateAll((d) => {
      for (const e of d) e.setAttribute("open", "");
    });
    expect(await tasma(page), `${yol} yana kayıyor`).toBeLessThanOrEqual(0);
  }
});

test("bu sayfaların birbirine verdiği çapalı bağlantıların hedefi vardır", async ({ page }) => {
  const kimlikler = new Map<string, Set<string>>();
  const hedefler = new Set<string>();
  for (const yol of SAYFALAR) {
    await page.goto(yol);
    const idler = await page.locator("[id]").evaluateAll((e) => e.map((x) => x.id));
    kimlikler.set(yol, new Set(idler));
    const adresler = await page
      .locator('main a[href*="#"]')
      .evaluateAll((a) => a.map((x) => (x as HTMLAnchorElement).href));
    for (const u of adresler.map((x) => new URL(x))) {
      if (SAYFALAR.includes(u.pathname)) hedefler.add(`${u.pathname}${u.hash}`);
    }
  }
  expect(hedefler.size).toBeGreaterThanOrEqual(25);
  for (const hedef of hedefler) {
    const [yol = "", kimlik = ""] = hedef.split("#");
    // Türkçe harfli çapa (rehber yazısının bölüm listesi) adreste kodlu yazılır.
    expect([...(kimlikler.get(yol) ?? [])], `${hedef} yok`).toContain(decodeURIComponent(kimlik));
  }
});

test("Yardım: adresteki soru açık gelir, sayfa içinde başka soruya geçince o da açılır; CSP ihlali yok", async ({
  page,
}) => {
  const ihlaller: string[] = [];
  page.on("console", (m) => {
    if (/Content Security Policy/i.test(m.text())) ihlaller.push(m.text());
  });
  await page.goto("/tr/cizelge/yardim/#kayip-program");
  await expect(kutu(page, "kayip-program")).toHaveAttribute("open", "");
  await expect(kutu(page, "kurulum")).not.toHaveAttribute("open", "");
  await page.evaluate(() => {
    location.hash = "fiyat";
  });
  await expect(kutu(page, "fiyat")).toHaveAttribute("open", "");
  // Bozuk çapa hata atmaz.
  const hatalar: string[] = [];
  page.on("pageerror", (h) => hatalar.push(h.message));
  await page.evaluate(() => {
    location.hash = "%";
  });
  expect(hatalar).toEqual([]);
  expect(ihlaller).toEqual([]);
});

test.describe("betik kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("Yardım konusu ve sorusu klavyeyle açılır", async ({ page }) => {
    await page.goto("/tr/cizelge/yardim/");
    const konu = kutu(page, "baslarken");
    await konu.locator("> summary").press("Enter");
    await expect(konu).toHaveAttribute("open", "");
    const soru = kutu(page, "kurulum");
    // Konunun açılma geçişi (180 ms) bitince odak alınabilir.
    await expect(async () => {
      await soru.locator("summary").focus();
      await expect(soru.locator("summary")).toBeFocused({ timeout: 100 });
    }).toPass();
    await page.keyboard.press("Enter");
    await expect(soru).toHaveAttribute("open", "");
  });

  test("Yardım: soru çapası betiksiz de açık gelir; süzme kutusu görünmez", async ({ page }) => {
    await page.goto("/tr/cizelge/yardim/#yedek");
    await expect(kutu(page, "yedek")).toHaveAttribute("open", "");
    await expect(page.locator("[data-suz]")).toBeHidden();
  });
});

test("Yardım: arama başta, dokuz konu kapalı; yazdıkça sorular konuların yerini alır", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/yardim/");
  const konular = page.locator(".konular > details");
  const sonuclar = page.locator("[data-sonuclar] details");
  await expect(konular).toHaveCount(9);
  await expect(page.locator(".konular > details[open]")).toHaveCount(0);
  // Arama kutusu ve bütün konular ilk ekranda.
  await expect(page.getByLabel("Sorularda arayın")).toBeInViewport({ ratio: 1 });
  await expect(konular.last()).toBeInViewport({ ratio: 1 });
  await page.getByLabel("Sorularda arayın").fill("YEDEK");
  await expect(page.locator("[data-suz-durum]")).toHaveText(/\d+ soru bulundu\./);
  expect(await sonuclar.count()).toBeGreaterThan(1);
  await expect(konular.locator("visible=true")).toHaveCount(1);
  await page.getByLabel("Sorularda arayın").fill("zzzz");
  await expect(page.locator("[data-suz-durum]")).toContainText("bulunamadı");
  await page.getByLabel("Sorularda arayın").fill("");
  await expect(sonuclar).toHaveCount(0);
  await expect(konular.locator("visible=true")).toHaveCount(9);
});

test("Yardım: görünmeyen arama sözleri de sonuç verir; soru kalmayınca 'Bize yazın' yine durur", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/yardim/");
  const kutuya = page.getByLabel("Sorularda arayın");
  for (const [soz, kimlik] of [
    ["resim atölyesi", "muzik-resim"],
    ["grup dersi", "karma"],
    ["veli", "veliye"],
    ["birebir", "birebir"],
    ["yerine kim", "ogretmen-gelmedi"],
    ["yenilik", "guncelleme"],
  ] as const) {
    await kutuya.fill(soz);
    await expect(kutu(page, kimlik), soz).toBeVisible();
  }
  const yaz = page.locator("[data-suz-yaz]");
  await expect(yaz).toBeHidden();
  await kutuya.fill("zzzz");
  // Sonuç yokken sözün yanında yol da vardır.
  await expect(yaz).toHaveAttribute("href", "/tr/iletisim/?konu=takildim");
  await expect(yaz).toBeVisible();
  // "Bir şey çalışmıyorsa" aramada gizlenmez; sayfa "Bize yazın" ile biter.
  await expect(kutu(page, "olmuyorsa")).toBeVisible();
  await expect(kutu(page, "dizme")).toBeHidden();
  await expect(page.locator(".kapanis").getByRole("link", { name: "Bize yazın" })).toBeVisible();
});

test("Yardım: süzme bölüm başlığını da arar: ödeme, şube ve lisans ilgili soruları getirir", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/yardim/");
  const kutuya = page.getByLabel("Sorularda arayın");
  for (const [soz, kimlikler] of [
    ["ödeme", ["fiyat", "deneme", "lisans-yukleme"]],
    ["şube", ["iki-sube"]],
    ["2 şube", ["iki-sube"]],
    ["lisans", ["fiyat", "kac-bilgisayar", "asders-birakirsa"]],
  ] as const) {
    await kutuya.fill(soz);
    for (const kimlik of kimlikler) await expect(kutu(page, kimlik), soz).toBeVisible();
    await expect(page.locator("[data-suz-durum]"), soz).toHaveText(/\d+ soru bulundu\./);
  }
});

test("Yardım: iki şube sorusu Lisans sayfasındaki sözlerle yanıtlar", async ({ page }) => {
  const soz = "İki şubede ders veren öğretmenin çakışması da kendiliğinden görülmez.";
  await page.goto("/tr/cizelge/lisans/");
  await expect(page.locator("#subeler")).toContainText(soz);
  await page.goto("/tr/cizelge/yardim/#iki-sube");
  await expect(kutu(page, "iki-sube")).toHaveAttribute("open", "");
  await expect(page.locator("#iki-sube")).toContainText(soz);
});

test("Yardım: yanıtın içindeki çapayla gelinen soru açık ve işaretli gelir", async ({ page }) => {
  await page.goto("/tr/cizelge/yardim/#fiyat");
  await expect(kutu(page, "fiyat")).toHaveAttribute("open", "");
  const zemin = (kimlik: string) =>
    kutu(page, kimlik)
      .locator("summary")
      .evaluate((s) => getComputedStyle(s).backgroundColor);
  expect(await zemin("fiyat")).not.toBe(await zemin("deneme"));
});

test("İndir: sürüm yazılı değilken bekleme sözü yalnız başta, bir kez", async ({ page }) => {
  await page.goto("/tr/cizelge/indir/");
  const bos = surum.surum === "";
  await expect(page.locator("main .ic-bekliyor")).toHaveCount(bos ? 1 : 0);
  await expect(page.locator("main")).not.toContainText("burada olacak");
});

test("İndir: baştaki not metin sütunundan geniş değildir", async ({ page }) => {
  test.skip(surum.surum !== "", "not yalnız sürüm yayımlanmadan basılır");
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/indir/");
  const en = (secici: string) =>
    page
      .locator(secici)
      .first()
      .evaluate((e) => e.getBoundingClientRect().width);
  expect(await en(".as-sayfa-basi .ic-bekliyor")).toBeLessThanOrEqual(await en("main h1"));
});

test("İndir: solda tek dolu düğme; sonunda Yardım'a giden tek düğme", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/indir/");
  await expect(page.locator(".as-sayfa-basi .as-dugme--birincil:visible")).toHaveText([
    "Tarayıcıda aç",
  ]);
  await expect(page.locator(".konular > details").last()).toBeInViewport({ ratio: 1 });
  const son = page.locator("main > section").last();
  await expect(son.getByRole("link")).toHaveText(["Yardım’a bakın"]);
  await page.locator("#hangisi").evaluate((e) => e.closest("details")?.setAttribute("open", ""));
  await expect(page.getByRole("link", { name: "İlk kez mi? Adım adım başlayın" })).toHaveAttribute(
    "href",
    "/tr/cizelge/yardim/#baslangic",
  );
});

test("ürünün bütün alt sayfaları aynı bantla kapanır: tek cümle, tek düğme", async ({ page }) => {
  for (const yol of ["ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"]) {
    await page.goto(`/tr/cizelge/${yol}`);
    const bant = page.locator("main > section.kapanis");
    await expect(bant, yol).toHaveCount(1);
    await expect(bant.locator("h2"), yol).toHaveCount(1);
    await expect(bant.locator("a.as-dugme:visible"), yol).toHaveCount(1);
  }
});

test("iç sayfalarda sayfa başı ve metin ana sayfanın sol kenarından başlar", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const solKenar = (secici: string) =>
    page
      .locator(secici)
      .first()
      .evaluate((e) => Math.round(e.getBoundingClientRect().left));
  await page.goto("/tr/cizelge/");
  // Ana sayfada başlık sahnenin geniş kabındadır; bölüm başlıkları bu kenardadır.
  const ana = await solKenar("main h2");
  for (const yol of [
    ...SAYFALAR,
    "/tr/cizelge/lisans/",
    "/tr/iletisim/",
    "/tr/kunye/",
    "/tr/gizlilik/",
  ]) {
    await page.goto(yol);
    // Rehber yazısı ortadaki okuma sütunundadır (kendi testi var).
    if (yol.startsWith("/tr/rehber/") && yol !== "/tr/rehber/") continue;
    expect(await solKenar("main h1"), `${yol} başlık`).toBe(ana);
    const metin = page.locator(".as-akis");
    if ((await metin.count()) > 0) {
      // Özellikler'de kenardaki, yazı değil karttır.
      const ilk = yol.endsWith("/ozellikler/") ? ".ozellik" : ".as-akis :is(h2, p):visible";
      expect(await solKenar(ilk), yol).toBe(ana);
    }
  }
});

test("konu listesi ve içindekiler başlığın sağında, sayfanın sağ kenarına dek; Özellikler'de liste yok", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const yol of ["cizelge/indir/", "cizelge/lisans/", "cizelge/yardim/", "gizlilik/"]) {
    await page.goto(`/tr/${yol}`);
    const liste = page.locator("main :is(.konular, .as-icindekiler)");
    await expect(liste, yol).toHaveCount(1);
    await expect(liste, yol).toHaveCSS("position", "static");
    const [l, h] = [await liste.boundingBox(), await page.locator("h1").boundingBox()];
    expect(l?.x ?? 0, yol).toBeGreaterThan((h?.x ?? 0) + (h?.width ?? 0));
    expect((l?.x ?? 0) + (l?.width ?? 0), yol).toBeCloseTo(1366 - (h?.x ?? 0), 0);
  }
  await page.goto("/tr/cizelge/ozellikler/");
  await expect(page.locator(".as-icindekiler")).toHaveCount(0);
});

test("Özellikler: görüntülü yedi kart, tek cümle ve kapalı kutu; öbür on konu tek kapalı bölümde", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const bolumler = await page.locator("section.ozellik").evaluateAll((b) =>
    b.map((x) => {
      const p = [...x.querySelectorAll("p")].filter((e) => !e.closest("details, .ekran"));
      const soz = p.map((e) => e.textContent ?? "").join(" ");
      return {
        p: p.length,
        goruntu: x.querySelectorAll(".ekran").length,
        cumle: soz.split(/[.?!](?:\s|$)/).filter((c) => c.trim()).length,
        kutu: x.querySelectorAll("details:not([open])").length,
      };
    }),
  );
  expect(bolumler).toHaveLength(7);
  for (const b of bolumler) {
    expect(b).toMatchObject({ p: 1, goruntu: 1, kutu: 1 });
    expect(b.cumle).toBe(1);
  }
  const daha = page.locator(".ozellikler__daha");
  await expect(daha.locator("> summary")).toHaveText("Daha fazlası");
  await expect(daha).not.toHaveAttribute("open", "");
  await expect(daha.locator(".konular > details")).toHaveCount(10);
  await daha.locator("> summary").click();
  await expect(daha.getByRole("heading", { name: "“Excel’den al”" })).toBeVisible();
});

const YAZILAR = [
  "dershane-ders-programi-hazirlama",
  "ogretmen-degisince-ders-programi",
  "program-kagidi-nereye-asilir",
  "ogretmenden-gelemedigi-saatleri-isteme",
];

for (const en of [1920, 1366, 1024, 820]) {
  test(`${en}: rehber yazısı ortada tek sütun: başlık, yazar, içindekiler ve metin aynı kenarda, en çok 40rem`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: en, height: 900 });
    for (const yazi of YAZILAR) {
      await page.goto(`/tr/rehber/${yazi}/`);
      await page.evaluate(() => document.fonts.ready);
      const kutular = await page
        .locator(".yazi h1, .yazi time, .yazi .as-icindekiler, .ic-yazi, .ic-makale__son")
        .evaluateAll((o) =>
          o.map((x) => {
            const { left, right, top } = x.getBoundingClientRect();
            return { left, right, top };
          }),
        );
      expect(kutular, yazi).toHaveLength(5);
      for (const [i, k] of kutular.entries()) {
        expect(k.left, yazi).toBeCloseTo(kutular[0]?.left ?? 0, 0);
        expect(k.right - k.left, yazi).toBeLessThanOrEqual(641);
        // Alt alta: hiçbiri öbürünün yanında değildir.
        if (i > 0) expect(k.top, yazi).toBeGreaterThan(kutular[i - 1]?.top ?? 0);
      }
      const metin = kutular[3];
      expect(((metin?.left ?? 0) + (metin?.right ?? 0)) / 2, yazi).toBeCloseTo(en / 2, -1);
    }
  });
}

const ILETI_YAZISI = "/tr/rehber/ogretmenden-gelemedigi-saatleri-isteme/";

test("hazır ileti düğmeyle kopyalanır, sonucu söylenir", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(ILETI_YAZISI);
  const dugmeler = page.getByRole("button", { name: "İletiyi kopyala" });
  await expect(dugmeler).toHaveCount(2);
  await dugmeler.first().click();
  await expect(page.getByText("Kopyalandı", { exact: true })).toBeVisible();
  // Windows panosu satır sonunu \r\n yapar.
  const pano = (await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r", "");
  expect(pano).toMatch(/^Merhaba Hocam, yeni ders programını hazırlıyoruz\./);
  expect(pano).toContain("\n1. Hangi gün ve saatlerde kesin gelemezsiniz?\n2. ");
  expect(pano).toMatch(/Teşekkür ederim\.$/);
});

test("yalnız ileti ve tablo iki A4'e basılır, sonra sayfa eski hâline döner", async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => undefined;
  });
  await page.goto(ILETI_YAZISI);
  const satirlar = page.locator("[data-yazdir] tbody tr");
  const once = await satirlar.count();
  await page.getByRole("button", { name: "Yalnız iletiyi ve tabloyu yazdır" }).click();
  expect(await satirlar.count()).toBeGreaterThan(once);
  const pdf = (await page.pdf({ format: "A4" })).toString("latin1");
  expect(pdf.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(2);
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  await expect(satirlar).toHaveCount(once);
  await expect(page.locator("html")).not.toHaveAttribute("data-baski");
});

test.describe("betik kapalı rehber", () => {
  test.use({ javaScriptEnabled: false });

  test("çalışmayan düğme görünmez", async ({ page }) => {
    await page.goto(ILETI_YAZISI);
    await expect(page.locator("main").getByRole("button")).toHaveCount(0);
  });
});

for (const [en, sutun] of [
  [1366, 2],
  [820, 2],
  [390, 1],
] as const) {
  test(`${en}: Özellikler kartları ${sutun} sütunda; görüntü kartın içinde ve kesiksiz, başlık altında`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: en, height: 800 });
    await page.goto("/tr/cizelge/ozellikler/");
    const kartlar = await page.locator("section.ozellik").evaluateAll((k) =>
      k.map((x) => {
        const kutu = (e: Element | null | undefined) =>
          (e as Element).getBoundingClientRect().toJSON() as DOMRect;
        const resim = [...x.querySelectorAll<HTMLImageElement>(".as-aygit img")].find((i) =>
          i.checkVisibility(),
        );
        const [gorunenEn, gorunenBoy] = [resim?.clientWidth ?? 0, resim?.clientHeight ?? 1];
        const kaynak =
          [...(resim?.parentElement?.querySelectorAll("source") ?? [])].find(
            (s) => !s.media || matchMedia(s.media).matches,
          ) ?? resim;
        return {
          kart: kutu(x),
          resim: kutu(resim),
          alan: kutu(x.querySelector(".ekran__resim")),
          baslik: kutu(x.querySelector("h2")),
          sapma: Math.abs(
            gorunenEn / gorunenBoy -
              Number(kaynak?.getAttribute("width")) / Number(kaynak?.getAttribute("height")),
          ),
        };
      }),
    );
    expect(new Set(kartlar.map((k) => Math.round(k.kart.left))).size).toBe(sutun);
    for (const [i, k] of kartlar.entries()) {
      // Kırpma yok: oranı kaynağınkidir ve bütünü görüntü alanındadır.
      expect(k.sapma, `${i}`).toBeLessThan(0.02);
      expect(k.resim.top, `${i}`).toBeGreaterThanOrEqual(k.alan.top - 1);
      expect(k.resim.bottom, `${i}`).toBeLessThanOrEqual(k.alan.bottom + 1);
      expect(k.resim.right, `${i}`).toBeLessThanOrEqual(k.kart.right + 1);
      if (sutun === 1) expect(k.baslik.top, `${i}`).toBeGreaterThanOrEqual(k.alan.bottom);
    }
    if (sutun === 2) {
      // Yan yana iki kart aynı boydadır; tek kalan sonuncusu iki sütunu kaplar.
      for (const i of [0, 2, 4]) {
        expect(kartlar[i]?.kart.height).toBeCloseTo(kartlar[i + 1]?.kart.height ?? 0, 0);
      }
      expect(kartlar[6]?.kart.width).toBeGreaterThan((kartlar[0]?.kart.width ?? 0) * 2);
    }
  });
}

test.describe("dokunmatik telefon", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("paylaşım penceresi yoksa üç yol ve elle yazılacak adres; adres yapılandırmadan", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { get: () => undefined });
    });
    await page.goto("/tr/cizelge/lisans/");
    const kutu = page.locator(".kapanis [data-gonder]");
    await expect(kutu).toHaveAttribute("data-adres", "https://asders.net/tr/cizelge/");
    await expect(kutu).toContainText("ya da bilgisayarınızda asders.net/tr/cizelge yazın");
    await kutu.getByRole("button", { name: "Bağlantıyı kendinize gönderin" }).click();
    const yollar = kutu.getByRole("group", { name: "Gönderme yolu" });
    await expect(yollar.getByRole("link", { name: "WhatsApp’la gönder" })).toBeVisible();
    await expect(yollar.getByRole("link", { name: "E-postayla gönder" })).toBeVisible();
    await expect(yollar.getByRole("button", { name: "Bağlantıyı kopyala" })).toBeVisible();
    await expect(yollar.getByRole("link", { name: "E-postayla gönder" })).toHaveAttribute(
      "href",
      /^mailto:\?subject=ASDers%20%C3%87izelge%2C%20haftal%C4%B1k%20ders%20program%C4%B1&body=.*asders\.net/,
    );
  });

  test("bu sayfalarda 'Tarayıcıda aç' yerine gönderme düğmesi görünür", async ({ page }) => {
    for (const yol of ["/tr/cizelge/indir/", "/tr/cizelge/ozellikler/", SAYFALAR[5] ?? ""]) {
      await page.goto(yol);
      await expect(
        page.getByRole("link", { name: "Tarayıcıda aç" }).locator("visible=true"),
      ).toHaveCount(0);
      await expect(page.locator(".ic-dene .as-gonder > .as-dugme:visible").first()).toBeVisible();
    }
    await page.goto("/tr/cizelge/indir/");
    await expect(page.locator('[data-cihaz="telefon"]')).toBeVisible();
  });
});

test.describe("Mac", () => {
  test.use({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15" });

  test("İndir başında Mac satırı gelir", async ({ page }) => {
    await page.goto("/tr/cizelge/indir/");
    await expect(page.locator('[data-cihaz="mac"]')).toBeVisible();
    await expect(page.locator('[data-cihaz="telefon"]')).toBeHidden();
  });
});

test("İndir: konular kapalı gelir; Linux çapası iki kutuyu da açar", async ({ page }) => {
  await page.goto("/tr/cizelge/indir/");
  if (surum.surum === "") await expect(page.locator("main details[open]")).toHaveCount(0);
  await page.evaluate(() => {
    location.hash = "linux";
  });
  await expect(kutu(page, "baska-yollar")).toHaveAttribute("open", "");
  await expect(kutu(page, "linux")).toHaveAttribute("open", "");
  await expect(kutu(page, "linux").locator("summary")).toBeInViewport();
});

test("Yenilikler: sürüm yayımlanmadıysa başlıkta yazar", async ({ page }) => {
  await page.goto("/tr/cizelge/yenilikler/");
  await expect(page.getByRole("heading", { name: "henüz yayımlanmadı" })).toHaveCount(
    surum.surum === "" ? 1 : 0,
  );
});

test("Özellikler: ilk görsel beklemeden iner, öbürleri tembel ve hepsi boyutlu", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/ozellikler/");
  const gorseller = await page.locator("main picture img").evaluateAll((g) =>
    g.map((x) => ({
      yukleme: x.getAttribute("loading"),
      oncelik: x.getAttribute("fetchpriority"),
      boyutlu: x.hasAttribute("width") && x.hasAttribute("height"),
    })),
  );
  expect(gorseller.length).toBeGreaterThan(1);
  expect(gorseller[0]).toEqual({ yukleme: "eager", oncelik: "high", boyutlu: true });
  for (const g of gorseller.slice(1)) expect(g).toMatchObject({ yukleme: "lazy", boyutlu: true });
});

test("İndir: indirme bağlantısı yalnız yayımlanmış sürüm varken ve sabit sürüme", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/indir/");
  const baglar = await page
    .locator('a[href*="/releases/"]')
    .evaluateAll((a) => a.map((x) => x.getAttribute("href") ?? ""));
  if (surum.surum === "") expect(baglar).toEqual([]);
  else {
    expect(baglar.length).toBeGreaterThan(0);
    for (const b of baglar) expect(b).toContain(`/releases/download/v${surum.surum}/`);
  }
  await expect(kutu(page, "linux")).not.toHaveAttribute("open", "");
});

test("rehber: liste ve RSS", async ({ page, request }) => {
  await page.goto("/tr/rehber/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const rss = await request.get("/tr/rss.xml");
  expect(rss.status()).toBe(200);
  expect(await rss.text()).toContain("<rss");
});

test("rehber yazısı: yazar satırı, sonunda kutu ve bütün yazılara dönüş", async ({ page }) => {
  await page.goto("/tr/rehber/ogretmen-degisince-ders-programi/");
  await expect(page.getByText("Yazanlar: Adem Semiz")).toBeVisible();
  await expect(page.locator(".ic-kutu h2")).toHaveText("Bu adımları ASDers Çizelge’de yapın");
  await expect(page.locator('main a[href="https://cizelge.asders.net/"]:visible')).toHaveCount(1);
  await expect(page.locator('main a[href="/tr/rehber/"]')).toHaveCount(1);
  // Öbür yazılar sonda üç karttır, ikisi değil: kart sayısı öbür yazıların sayısıdır.
  await expect(page.locator(".ic-obur .kart-tam")).toHaveCount(3);
});

test.describe("tablet", () => {
  test.use({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });

  test("İndir'in başı bilgisayarda açmayı söyler", async ({ page }) => {
    await page.goto("/tr/cizelge/indir/");
    await expect(page.locator('[data-cihaz="telefon"]')).toContainText("bilgisayarınızda açın");
    const dugme = page
      .locator(".as-sayfa-basi")
      .getByRole("button", { name: "Bağlantıyı kendinize gönderin" });
    await expect(dugme.first()).toBeVisible();
  });
});

test("Yardım: 'kimlere uyar' inince uygun olmayanlar ve okul yanıtı açık", async ({ page }) => {
  await page.goto("/tr/cizelge/yardim/#uyar-mi");
  const bolum = page.locator("#uyar-mi");
  await expect(
    bolum.getByRole("heading", { name: "Bunlar gerekiyorsa size uygun değildir" }),
  ).toBeVisible();
  await expect(bolum.locator(".ic-uymaz li")).toHaveCount(3);
  await expect(bolum.locator(".as-sss > details").first()).toHaveAttribute("open", "");
  await expect(bolum.locator(".as-sss > details > summary").first()).toHaveText(
    "Okulda da kullanılır mı?",
  );
});

test("Yardım: eş anlamlı sözler soruyu bulur", async ({ page }) => {
  await page.goto("/tr/cizelge/yardim/");
  const kutuya = page.getByLabel("Sorularda arayın");
  for (const [soz, kimlik] of [
    ["izin günü", "gelemedigi-saat"],
    ["öğretmen gelemiyor", "gelemedigi-saat"],
    ["gelmiyor", "onceden-izin"],
    ["gözlük", "gozum-zayif"],
    ["büyütme", "gozum-zayif"],
    ["yakınlaştırma", "gozum-zayif"],
    ["ipad", "tablet"],
    ["belediye", "halk-egitim"],
    ["yanlış", "yanlis-bastim"],
    ["sildim", "kayip-program"],
    ["bozuldu", "yanlis-bastim"],
    ["geri al", "yanlis-bastim"],
    ["yarı zamanlı", "dil-kursu"],
    ["internet yoksa", "internet"],
    ["yazdıramıyorum", "yazdirma"],
    ["nasıl taşırım", "elle-degistirme"],
    ["mac bilgisayar", "mac"],
  ] as const) {
    await kutuya.fill(soz);
    await expect(kutu(page, kimlik), soz).toBeVisible();
  }
});

test("konu satırları ve Ayrıntılar en az 44 px", async ({ page }) => {
  for (const width of [1366, 390]) {
    await page.setViewportSize({ width, height: 768 });
    for (const yol of ["ozellikler", "indir", "yardim", "lisans"]) {
      await page.goto(`/tr/cizelge/${yol}/`);
      const boylar = await page
        .locator("main summary:visible")
        .evaluateAll((a) => a.map((x) => x.getBoundingClientRect().height));
      expect(boylar.length, yol).toBeGreaterThanOrEqual(7);
      expect(Math.min(...boylar), yol).toBeGreaterThanOrEqual(44);
    }
  }
});

test("Yenilikler: ad değişikliği 7.0'da; 6.0 ve 5.0 tarihli", async ({ page }) => {
  await page.goto("/tr/cizelge/yenilikler/");
  await expect(page.locator('[id="7-0"]')).toContainText("Yeni ad: ASDers Çizelge.");
  await expect(page.locator('[id="6-0"]')).not.toContainText("Yeni ad");
  const baslik = (kimlik: string) => page.locator(`details:has(> [id="${kimlik}"]) h2`);
  await expect(baslik("6-0")).toContainText("23 Aralık 2026");
  await expect(baslik("5-0")).toContainText("22 Aralık 2026");
  await expect(page.locator("main details[open]")).toHaveCount(1);
});
