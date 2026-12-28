// Ara dönem (ürün sayfaları kapalı, bugünkü canlı hâl): üründen yalnız tanıtım sayfası var (ADR 0020), alt sayfaları ve
// rehber adresleri ana sayfadaki Ürünler bölümüne geçici yönlenir, lisans isteği kabul edilmez.

import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

/** Dosyalar yayımlandı mı (src/veri/surum.ts `yayinda` ile aynı ölçü): beklenti dosyayı kendi okur. */
const yayinda =
  (JSON.parse(readFileSync("src/veri/surum.json", "utf8")) as { surum: string }).surum !== "";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const urunBaglari = (page: Page) =>
  page.locator(
    'a[href*="/tr/cizelge/"]:not([href$="/tr/cizelge/"]), a[href*="/tr/rehber"], a[href*="cizelge.asders.net"]',
  );
const SAYFALAR = [
  "/tr/",
  "/tr/cizelge/",
  "/tr/iletisim/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/kunye/",
  "/tr/yok/",
];

async function axe(page: Page): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
}

test("ürünün durumu bir kez yazar; hiçbir sayfada ürünün alt sayfasına bağlantı yok", async ({
  page,
}) => {
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  const ana = page.locator("main");
  expect((await ana.textContent())?.match(/henüz yayında değil/gi)).toHaveLength(1);
  await expect(page.locator(".urun-durum")).toHaveText("Henüz yayında değil.");
  await expect(ana).not.toContainText(/\d\.\d|indir/i);
  const urunler = page.locator("#urunler");
  await expect(urunler.locator("h2")).toHaveText([
    "Ders programını Çizelge dizsin.",
    "Akıllı tahta uygulaması",
    "Soru üretim atölyesi",
  ]);
  await expect(urunler.getByText("Hazırlanıyor")).toHaveCount(2);
  await expect(urunler.locator("a")).toHaveText(["Çizelge’yi keşfedin", "Açılınca haber verin"]);
  // Alt bilgi her sayfada birdir; ürün sözü tanıtım sayfasına gider.
  const altBilgi = page.locator("body > footer");
  await expect(altBilgi).toContainText("ASDers Çizelge");
  await expect(altBilgi.getByRole("link", { name: /Çizelge/ })).toHaveAttribute(
    "href",
    "/tr/cizelge/",
  );
  await expect(altBilgi).not.toContainText("Rehber");
  await axe(page);
  for (const adres of SAYFALAR) {
    await page.goto(adres, { waitUntil: "domcontentloaded" });
    await expect(urunBaglari(page), adres).toHaveCount(0);
  }
});

test("iletişimde ürün soruları için de bu sayfadaki form", async ({ page }) => {
  await page.goto("/tr/iletisim/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("main")).toContainText(
    "ASDers Çizelge hakkında da buradan yazabilirsiniz.",
  );
  await expect(page.locator(".as-formkabugu form")).toBeVisible();
  await axe(page);
});

test("açılınca haber bağlantısı: konu seçili gelir ve gönderimde taşınır", async ({ page }) => {
  await page.goto("/tr/iletisim/");
  await expect(page.locator("[data-haber]")).toBeHidden();
  await expect(page.locator("#haber-konu")).toHaveCount(0);
  await page.goto("/tr/iletisim/?konu=haber");
  await expect(page.locator("[data-haber]")).toHaveText("Konu: ASDers Çizelge’nin açılışı");
  await expect(page.locator("#haber-konu")).toHaveValue("haber");
  await axe(page);
});

test("açılınca haber: mesaj isteğe bağlıdır ve boş gider; konusuz formda zorunludur", async ({
  page,
}) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) =>
    yol.fulfill({
      contentType: "text/javascript",
      body: `window.turnstile = { reset() {} };
        document.querySelector(".cf-turnstile").insertAdjacentHTML("beforeend",
          '<input type="hidden" name="cf-turnstile-response" value="deneme">');`,
    }),
  );
  const govdeler: unknown[] = [];
  await page.route("**/api/iletisim", (yol) => {
    govdeler.push(yol.request().postDataJSON());
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  const doldur = async () => {
    await page.locator("#iletisim-ad").fill("Deneme");
    await page.locator("#iletisim-adres").fill("ad@example.com");
    await page.locator('button[type="submit"]').click();
  };
  await page.goto("/tr/iletisim/");
  await expect(page.getByLabel("Mesajınız", { exact: true })).toHaveAttribute("required", "");
  await doldur();
  await expect(page.locator("#iletisim-mesaj-hata")).toBeVisible();
  expect(govdeler).toEqual([]);

  await page.goto("/tr/iletisim/?konu=haber");
  const mesaj = page.getByLabel("Mesajınız (isterseniz)", { exact: true });
  await expect(mesaj).not.toHaveAttribute("required");
  await doldur();
  await expect(page.locator("#gonderildi")).toBeFocused();
  expect(govdeler).toHaveLength(1);
  expect(govdeler[0]).toMatchObject({ konu: "haber", ad: "Deneme", mesaj: "" });
});

test("404'teki Ürünler sözü ana sayfadaki bölüme götürür", async ({ page }) => {
  await page.goto("/tr/yok/", { waitUntil: "domcontentloaded" });
  await axe(page);
  await page.getByRole("link", { name: /Ürünler bölümüne bakın/ }).click();
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
  await expect(page.locator("#urunler h2").first()).toBeInViewport();
});

test("ürün ve rehber adresleri 404 yerine Ürünler bölümüne geçici gider", async ({
  page,
  request,
}) => {
  for (const adres of ["/tr/cizelge/yardim/", "/tr/cizelge/lisans/", "/tr/rehber/"]) {
    const yanit = await request.get(adres, { maxRedirects: 0 });
    expect(yanit.status(), adres).toBe(302);
    expect(yanit.headers().location).toBe("/tr/#urunler");
  }
  await page.goto("/tr/cizelge/lisans/");
  await expect(page).toHaveURL(/\/tr\/#urunler$/);
});

test("lisans isteği kabul edilmez: JSON 404, form Ürünler bölümüne döner", async ({ request }) => {
  const alanlar = { tur: "lisans", dil: "tr", ad: "Deneme", kurum: "Örnek", eposta: "a@b.example" };
  const json = await request.post("/api/iletisim", { data: alanlar });
  expect(json.status()).toBe(404);
  const form = await request.post("/api/iletisim", { form: alanlar, maxRedirects: 0 });
  expect(form.status()).toBe(303);
  expect(form.headers().location).toBe("/tr/#urunler");
});

test("ana sayfa: ürünün eylemleri Çizelge'yi keşfedin ve Açılınca haber verin; bölümler sırayla", async ({
  page,
}) => {
  await page.goto("/tr/");
  const dugmeler = page.locator("main .as-dugme");
  await expect(dugmeler).toHaveText([
    "Ürünleri görün",
    "Bize yazın",
    "Çizelge’yi keşfedin",
    "Açılınca haber verin",
    "Açılınca haber verin",
    "Bize yazın",
  ]);
  for (const d of await dugmeler.filter({ hasText: "haber" }).all()) {
    await expect(d).toHaveAttribute("href", "/tr/iletisim/?konu=haber");
  }
  await expect(page.locator("main h1")).toHaveText(/Okullar için\s+yazılım yapıyoruz\./);
  await expect(page.locator("main > section > .as-sayfa > h2, #biz h2, .sorular h2")).toHaveText([
    "Nelere dikkat ediyoruz",
    "Biz kimiz",
    "Sık sorulanlar",
  ]);
  for (const ad of ["Adem Semiz", "Alparslan Semiz"]) {
    await expect(page.locator("#biz")).toContainText(ad);
  }
  // Yakınlık yalnız Biz kimiz'de, bir kez yazar.
  await expect(page.locator("#biz .biz__soz > p")).toHaveText(
    "Bir öğretmen ile yazılımcı oğlu kurdu.",
  );
  await expect(page.locator("main")).not.toContainText(/oğlu.*oğlu/s);
  // Sorular kapalı gelir; açılınca yanıt okunur.
  const soru = page.locator(".sorular details").first();
  await expect(soru.locator("p")).toBeHidden();
  await soru.locator("summary").click();
  await expect(soru.locator("p")).toBeVisible();
});

test("Çizelge sayfası ürün yayımlanmadan açıktır: bölümler, indirme yeri bekler", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/");
  await expect(page.locator("h1")).toHaveText("Ders programınızı Çizelge dizer.");
  await expect(page.locator(".urun-ilk__durum")).toHaveText("Henüz yayında değil.");
  await expect(page.locator("main h2")).toHaveText([
    "Üç adımda program",
    "Nerede ayrılıyor?",
    "Herkese kendi kâğıdı",
    "Dahası da var",
    "Sırada ne var?",
    "İndirin ya da tarayıcıda açın",
    "Sorular",
    "Çizelge açılınca haber verelim.",
  ]);
  // Sırada ne var (ADR 0024): ürünle çıkacak nöbet ilk sırada ve rozetli; sürüm numarası yazmaz (aşağıdaki denetim).
  // Dosyalar yayımlanınca nöbet listeden düşer.
  const sonrakiler = [
    "Sınıfı gruplara bölme ve seçmeli ders",
    "Öğretmenin telefonunda",
    "Programı eşitleme",
  ];
  await expect(page.locator(".sirada li h3")).toHaveText(
    yayinda ? sonrakiler : ["Nöbet listesi", ...sonrakiler],
  );
  await expect(page.locator(".sirada__rozet")).toHaveText(yayinda ? [] : ["Çizelge’yle birlikte"]);
  await expect(page.locator(".ayri h3")).toHaveCount(4);
  await expect(page.locator("main a.as-dugme")).toHaveText([
    "Açılınca haber verin",
    "İndir",
    "Açılınca haber verin",
    "Açılınca haber verin",
    "Bize yazın",
  ]);
  await expect(page.locator("main")).not.toContainText(/\d\.\d/);
  await page.getByRole("link", { name: "İndir", exact: true }).click();
  await expect(page.locator("#indir h2")).toBeInViewport();
  await expect(page.locator("#indir li")).toHaveCount(3);
  await expect(page.locator("#indir")).toContainText("Henüz inmiyor");
  await expect(page.locator("#indir [data-sizin]")).toHaveCount(1);
  await axe(page);
});

test("ana sayfadaki ilkeler dokununca yanıt verir", async ({ page }) => {
  await page.goto("/tr/");
  const diz = page.locator("[data-diz]");
  await diz.click();
  await expect(diz).toHaveText("Bir daha dizdir");
  await expect(page.locator("[data-dizilir]")).toHaveAttribute("data-dizilir", "dolu");
  await page.getByRole("button", { name: "Sal 3" }).click();
  await expect(page.locator(".ilke__sonuc")).toHaveText("Ayşe Uçar salı günü gelmiyor.");
  await page.getByRole("button", { name: "Cum 4" }).click();
  await expect(page.locator(".ilke__sonuc")).toHaveText("Olur, buraya konabilir.");
});

test("“Geri alınabilsin”: ders düğmeyle ve sürüklenerek taşınır, düğme geri alır", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 850 });
  await page.goto("/tr/");
  const ders = page.locator(".ilke__gun b");
  const dugme = page.locator("[data-tasi]");
  await dugme.click();
  await expect(ders).toHaveAttribute("data-goz", "3");
  await dugme.click();
  await expect(ders).toHaveAttribute("data-goz", "0");
  await expect(dugme).toHaveText("Dersi taşı");
  await page.waitForTimeout(500);
  const kutu = await ders.boundingBox();
  if (!kutu) throw new Error("ders görünmüyor");
  await page.mouse.move(kutu.x + 20, kutu.y + 20);
  await page.mouse.down();
  await page.mouse.move(kutu.x + 20 + kutu.width + 8, kutu.y + 20, { steps: 6 });
  await page.mouse.up();
  await expect(ders).toHaveAttribute("data-goz", "1");
  await expect(dugme).toHaveText("Geri al");
});

test("üç adım: seçilen öğretmenin dersleri parlar, kâğıt onunki olur; yeniden basınca kalkar", async ({
  page,
}) => {
  await page.goto("/tr/cizelge/");
  const hasan = page.getByRole("button", { name: "Hasan Kaya" });
  await hasan.click();
  await expect(page.locator(".kagit:visible > b")).toHaveText("Hasan Kaya");
  await expect(page.locator(".mini i:not([data-soluk])")).toHaveCount(5);
  await hasan.click();
  await expect(hasan).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".mini i[data-soluk]")).toHaveCount(0);
});

test("“Programı diz” haftayı boşaltıp yeniden doldurur", async ({ page }) => {
  await page.goto("/tr/cizelge/");
  await page.getByRole("button", { name: "Programı diz" }).click();
  await expect(page.locator("#nasil")).toHaveAttribute("data-hafta", "dolu");
});
