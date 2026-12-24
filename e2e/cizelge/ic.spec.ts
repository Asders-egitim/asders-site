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
  const kap = page.getByRole("region", { name: "Grupların gelebildiği saatler tablosu" });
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

  test("Yardım soruları basınca açılır; başlık bağlantıları klavyeyle çalışır", async ({
    page,
  }) => {
    await page.goto("/tr/cizelge/yardim/");
    await page.locator('.as-icindekiler a[href="#dizme"]').press("Enter");
    await expect(page).toHaveURL("/tr/cizelge/yardim/#dizme");
    await expect(page.locator("#dizme h2")).toBeInViewport();
    const soru = kutu(page, "kurulum");
    await soru.locator("summary").press("Enter");
    await expect(soru).toHaveAttribute("open", "");
  });

  test("Yardım: soru çapası betiksiz de açık gelir; süzme kutusu görünmez", async ({ page }) => {
    await page.goto("/tr/cizelge/yardim/#yedek");
    await expect(kutu(page, "yedek")).toHaveAttribute("open", "");
    await expect(page.locator("[data-suz]")).toBeHidden();
  });
});

test("Yardım: kutuya yazdıkça sorular süzülür, boşalan bölüm gizlenir", async ({ page }) => {
  await page.goto("/tr/cizelge/yardim/");
  const toplam = await page.locator("main .as-sss details:visible").count();
  await page.getByLabel("Sorularda arayın").fill("YEDEK");
  await expect(page.locator("[data-suz-durum]")).toHaveText(/\d+ soru bulundu\./);
  expect(await page.locator("main .as-sss details:visible").count()).toBeLessThan(toplam);
  await expect(page.locator("#baslangic")).toBeHidden();
  await page.getByLabel("Sorularda arayın").fill("zzzz");
  await expect(page.locator("[data-suz-durum]")).toContainText("bulunamadı");
  await page.getByLabel("Sorularda arayın").fill("");
  expect(await page.locator("main .as-sss details:visible").count()).toBe(toplam);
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
  await kutuya.fill("zzzz");
  const olmuyorsa = page.locator("#olmuyorsa");
  await expect(olmuyorsa.getByRole("link", { name: "Bize yazın" })).toBeVisible();
  // Gizlenen bölümün bağlantısı listeden de çıkar; kalanınki yerine götürür.
  await expect(page.locator('.as-icindekiler a[href="#dizme"]')).toBeHidden();
  await page.locator('.as-icindekiler a[href="#olmuyorsa"]').click();
  await expect(olmuyorsa.getByRole("heading", { level: 2 })).toBeInViewport();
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

test("İndir: kurmadan yolunda 'adım adım başlayın'; sonunda tek düğmeli kapanış", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/indir/");
  await expect(
    page.locator(".ic-yollar").getByRole("link", { name: "İlk kez mi? Adım adım başlayın" }),
  ).toHaveAttribute("href", "/tr/cizelge/yardim/#baslangic");
  const son = page.locator("main > section").last();
  await expect(son.getByRole("link", { name: "Tarayıcıda aç" })).toBeVisible();
  await expect(son.getByRole("link")).toHaveCount(1);
});

test("bütün ürün sayfaları masa bandında kapanır: tek cümle, tek düğme", async ({ page }) => {
  for (const yol of ["", "ozellikler/", "indir/", "lisans/", "yardim/", "yenilikler/"]) {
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
  // Ana sayfada başlık sahnenin geniş kabındadır; gövde metinleri özet şeridinden başlayarak bu kenardadır.
  const ana = await solKenar(".ozet-kutular");
  for (const yol of [
    ...SAYFALAR,
    "/tr/cizelge/lisans/",
    "/tr/iletisim/",
    "/tr/kunye/",
    "/tr/gizlilik/",
  ]) {
    await page.goto(yol);
    expect(await solKenar("main h1"), `${yol} başlık`).toBe(ana);
    const metin = page.locator(".as-akis");
    if ((await metin.count()) > 0) {
      // Rehber yazısında "Kısaca" ve çağrı sağdaki sütundadır.
      expect(
        await solKenar(".as-akis :is(h2, p):not(.ic-makale > :not(.ic-yazi) *):visible"),
        yol,
      ).toBe(ana);
    }
  }
});

test("içindekiler sayfa başının sağında, akışta durur; dar ekranda bölüm sonunda geri bağlantısı var", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const yol of [
    "/tr/cizelge/ozellikler/",
    "/tr/cizelge/lisans/",
    "/tr/gizlilik/",
    SAYFALAR[5] ?? "",
  ]) {
    await page.goto(yol);
    const liste = page.locator("main .as-icindekiler");
    await expect(liste, yol).toHaveCount(1);
    await expect(liste, yol).toHaveCSS("position", "static");
    const [l, h] = [await liste.boundingBox(), await page.locator("h1").boundingBox()];
    expect(l?.x ?? 0, yol).toBeGreaterThan((h?.x ?? 0) + (h?.width ?? 0));
    // Sağ sütun sayfanın sağ kenarında biter (sol kenar boşluğu kadar içeride).
    expect((l?.x ?? 0) + (l?.width ?? 0), yol).toBeCloseTo(1366 - (h?.x ?? 0), 0);
  }
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto("/tr/cizelge/ozellikler/#kurallar");
  await expect(page.locator("#icindekiler")).not.toBeInViewport();
  await page.locator("#kurallar .ic-don").getByRole("link").click();
  await expect(page.locator("#icindekiler")).toBeInViewport();
});

test("rehber yazısı: metin tek sütun ve kaynak sırasında; yan sütun 1024 px'ten itibaren sağda", async ({
  page,
}) => {
  await page.goto(SAYFALAR[5] ?? "");
  for (const [en, yanda] of [
    [1920, true],
    [1366, true],
    [1024, true],
    [820, false],
  ] as const) {
    await page.setViewportSize({ width: en, height: 900 });
    const ustler = await page
      .locator(".ic-yazi :is(p, li, h2)")
      .evaluateAll((o) => o.map((x) => x.getBoundingClientRect().top));
    // Okuma sırası: hiçbir öge kendinden öncekinin üstünde başlamaz (başlık yanındaki metinle aynı satırda olabilir).
    for (const [i, ust] of ustler.entries()) {
      expect(ust, `${en} ${i}`).toBeGreaterThanOrEqual((ustler[i - 1] ?? ust) - 1);
    }
    const [yazi, yan] = [
      await page.locator(".ic-yazi").boundingBox(),
      await page.locator(".ic-makale__son").boundingBox(),
    ];
    if (yanda) expect(yan?.x ?? 0).toBeGreaterThan((yazi?.x ?? 0) + (yazi?.width ?? 0));
    else expect(yan?.y ?? 0).toBeGreaterThan((yazi?.y ?? 0) + (yazi?.height ?? 0));
  }
});

test("Özellikler 1366'da en çok 9.500 px", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/tr/cizelge/ozellikler/");
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(
    9500,
  );
});

test.describe("dokunmatik telefon", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("paylaşım penceresi yoksa üç yol ve elle yazılacak adres; adres yapılandırmadan", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { get: () => undefined });
    });
    await page.goto("/tr/cizelge/lisans/");
    const kutu = page.locator(".lisans-eylem [data-gonder]");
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
    for (const yol of [
      "/tr/cizelge/indir/",
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/yardim/",
      SAYFALAR[5] ?? "",
    ]) {
      await page.goto(yol);
      await expect(
        page.getByRole("link", { name: "Tarayıcıda aç" }).locator("visible=true"),
      ).toHaveCount(0);
      await expect(page.locator(".ic-dene .as-gonder > .as-dugme:visible").first()).toBeVisible();
    }
    await page.goto("/tr/cizelge/indir/");
    await expect(page.locator('[data-cihaz="telefon"]')).toBeVisible();
    await expect(page.locator('[data-cihaz="windows linux"]')).toBeHidden();
  });
});

test.describe("Mac", () => {
  test.use({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15" });

  test("İndir başında Mac satırı gelir, kurulum yolu gizlenir", async ({ page }) => {
    await page.goto("/tr/cizelge/indir/");
    await expect(page.locator('[data-cihaz="mac"]')).toBeVisible();
    await expect(page.locator('[data-cihaz="windows linux"]')).toBeHidden();
  });
});

test("İndir: 'Başka yollar' kapalı gelir, Linux çapası açar", async ({ page }) => {
  await page.goto("/tr/cizelge/indir/");
  await expect(page.locator("#baska-yollar details[open]")).toHaveCount(0);
  await page.locator('.as-icindekiler a[href="#linux"]').click();
  await expect(kutu(page, "linux")).toHaveAttribute("open", "");
  // İlk basışta yerine gidilir (kutular açılırken yer kayıyordu).
  await expect(kutu(page, "linux").locator("summary")).toBeInViewport();
});

test("Yenilikler: sürüm yayımlanmadıysa başlıkta yazar", async ({ page }) => {
  await page.goto("/tr/cizelge/yenilikler/");
  await expect(page.getByRole("heading", { name: "(henüz yayımlanmadı)" })).toHaveCount(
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
  await expect(page.locator('main a[href="https://cizelge.asders.net/"]')).toBeVisible();
  await expect(page.locator('main a[href="/tr/rehber/"]')).toHaveCount(2);
});

test("İndir: sürüm yazılı değilken kurulum anlatımı tek kapalı başlıkta; çapası açar", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/indir/");
  const bos = surum.surum === "";
  const baslik = page.getByRole("heading", { name: "Kurulum dosyaları geldiğinde" });
  await expect(baslik).toHaveCount(bos ? 1 : 0);
  if (!bos) return;
  await expect(page.locator("#windows")).toBeHidden();
  await expect(page.locator("#baska-yollar")).toBeHidden();
  await page.locator('.as-icindekiler a[href="#windows"]').click();
  await expect(page.locator("#windows")).toBeVisible();
});

test.describe("tablet", () => {
  test.use({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });

  test("İndir'in başlığı bilgisayarda açmayı söyler", async ({ page }) => {
    await page.goto("/tr/cizelge/indir/");
    await expect(
      page.getByRole("heading", { name: "Bilgisayarınızda, kurmadan açın" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Kurmadan tarayıcıda açın" })).toHaveCount(0);
  });
});

test("Yardım: 'kimlere uyar' inince uygun olmayanlar ve okul yanıtı açık", async ({ page }) => {
  await page.goto("/tr/cizelge/yardim/#uyar-mi");
  const bolum = page.locator("#uyar-mi");
  await expect(
    bolum.getByRole("heading", { name: "Bunlar gerekiyorsa size uygun değildir" }),
  ).toBeVisible();
  await expect(bolum.locator(".ic-uymaz li")).toHaveCount(4);
  await expect(bolum.locator(".as-sss > details").first()).toHaveAttribute("open", "");
  await expect(bolum.locator(".as-sss > details summary").first()).toHaveText(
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

test("içindekiler bağlantıları en az 44 px", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const yol of ["ozellikler", "indir", "yardim", "lisans"]) {
    await page.goto(`/tr/cizelge/${yol}/`);
    const boylar = await page
      .locator(".as-icindekiler a")
      .evaluateAll((a) => a.map((x) => x.getBoundingClientRect().height));
    expect(boylar.length, yol).toBeGreaterThanOrEqual(8);
    expect(Math.min(...boylar), yol).toBeGreaterThanOrEqual(44);
  }
});

test("Yenilikler: ad değişikliği 7.0'da; 6.0 ve 5.0 tarihli", async ({ page }) => {
  await page.goto("/tr/cizelge/yenilikler/");
  await expect(page.locator('[id="7-0"]')).toContainText("Yeni ad: ASDers Çizelge.");
  await expect(page.locator('[id="6-0"]')).not.toContainText("Yeni ad");
  await expect(page.locator('[id="6-0"] h2')).toContainText("23 Aralık 2026");
  await expect(page.locator('[id="5-0"] h2')).toContainText("22 Aralık 2026");
});
