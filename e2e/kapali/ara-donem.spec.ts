// Ara dönem (ürün sayfaları kapalı, bugünkü canlı hâl): sahnenin altında durum, ürüne hiçbir bağlantı yok, ürün ve
// rehber adresleri ana sayfadaki Ürünler bölümüne geçici yönlenir, lisans isteği kabul edilmez.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (yol) => yol.abort());
});

const urunBaglari = (page: Page) =>
  page.locator('a[href*="/tr/cizelge"], a[href*="/tr/rehber"], a[href*="cizelge.asders.net"]');
const SAYFALAR = ["/tr/", "/tr/iletisim/", "/tr/gizlilik/", "/tr/kunye/", "/tr/yok/"];

async function axe(page: Page): Promise<void> {
  const sonuc = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(sonuc.violations.map((v) => v.id)).toEqual([]);
}

test("ürünün durumu bir kez yazar; hiçbir sayfada ürün bağlantısı yok", async ({ page }) => {
  await page.goto("/tr/", { waitUntil: "domcontentloaded" });
  const ana = page.locator("main");
  expect((await ana.textContent())?.match(/henüz yayında değil/gi)).toHaveLength(1);
  await expect(page.locator(".sahne-alt > p")).toHaveText("Bir derse basın.", {
    useInnerText: true,
  });
  await expect(page.locator(".sahne-eylem > p")).toHaveText("Henüz yayında değil.");
  await expect(ana).not.toContainText(/\d\.\d|indir/i);
  const urunler = page.locator("#urunler");
  await expect(urunler.locator("h2")).toHaveText([
    "ASDers Çizelge: Haftalık ders programı",
    "Sıradaki ürünler",
  ]);
  await expect(urunler.locator("h3")).toHaveText([
    "Akıllı tahta uygulaması",
    "Soru üretim atölyesi",
  ]);
  await expect(urunler.getByText("Hazırlanıyor")).toHaveCount(2);
  await expect(urunler.locator("a")).toHaveCount(1);
  // Ana sayfanın alt bilgisi sadedir; öbür sayfalardaki ürün sözü bağlantı değildir.
  await expect(page.locator("body > footer nav").first().locator("a")).toHaveText([
    "Künye",
    "Gizlilik",
    /@/,
  ]);
  await page.goto("/tr/iletisim/", { waitUntil: "domcontentloaded" });
  const altBilgi = page.locator("body > footer");
  await expect(altBilgi).toContainText("ASDers Çizelge: haftalık ders programı");
  await expect(altBilgi.getByRole("link", { name: /Çizelge/ })).toHaveCount(0);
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
  for (const adres of ["/tr/cizelge/", "/tr/cizelge/lisans/", "/tr/rehber/"]) {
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

test("ana sayfa: tek eylem Açılınca haber verin; ürünün görüntüsü değil canlı sahnesi, dört bölümden az", async ({
  page,
}) => {
  await page.goto("/tr/");
  const dugmeler = page.locator("main .as-dugme");
  await expect(dugmeler).toHaveText(["Açılınca haber verin"]);
  await expect(dugmeler).toHaveAttribute("href", "/tr/iletisim/?konu=haber");
  await expect(page.locator("main img")).toHaveCount(0);
  await expect(page.locator("main > section")).toHaveCount(3);
  await expect(page.locator("main h2:not(.as-gorunmez)")).toHaveText([
    "ASDers Çizelge: Haftalık ders programı",
    "Biz kimiz",
  ]);
  for (const ad of ["Adem Semiz", "Alparslan Semiz"]) {
    await expect(page.locator("#biz")).toContainText(ad);
  }
  // En altta tek satır iletişim; marka cümlesi sayfada bir kez (başlık) yazar.
  await expect(page.locator("main > section").last().getByRole("link")).toHaveAttribute(
    "href",
    "/tr/iletisim/",
  );
  await expect(page.getByText(/dershanelere yazılım yapar/)).toHaveCount(1);
  // Yakınlık yalnız tanıtımın altında yazar. Renkli şerit ve yazılı görünüm düğmesi yok.
  await expect(page.locator(".tanitim p")).toHaveText("Bir öğretmen ile yazılımcı oğlu kurdu.");
  await expect(page.locator("#biz")).not.toContainText(/baba|oğ[ul]/i);
  await expect(page.locator(".as-mozaik, [data-tema-dugmesi]")).toHaveCount(0);
});
