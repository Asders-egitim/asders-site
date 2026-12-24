// İletişim formu (iki hâlde de): alanlar, alanın altında hata, yedek e-posta yolu ve betikli gönderimde
// metnin korunması. Ürün açıkken formun başında konu seçimi ve takıldım soruları vardır.
import { expect, type Page, test } from "@playwright/test";

const YOL = "/tr/iletisim/";
const MESAJ = "Uzunca yazılmış bir soru.";
const TURNSTILE = "https://challenges.cloudflare.com/**";
// Turnstile'ın eşi: her kutuya dolu belirteç koyar (belirteç yoksa gönderim bekler ve gitmez).
const SAHTE_API = `window.turnstile = { reset() {} };
for (const kutu of document.querySelectorAll(".cf-turnstile")) {
  kutu.insertAdjacentHTML("beforeend", '<input type="hidden" name="cf-turnstile-response" value="deneme">');
}`;

test.beforeEach(async ({ page }) => {
  // Turnstile ağa bağlıdır; yerine eşi konur, testler uca giden isteği kendileri yanıtlar.
  await page.route(TURNSTILE, (yol) =>
    yol.fulfill({ contentType: "text/javascript", body: SAHTE_API }),
  );
});

const acikMi = () => test.info().project.name === "acik";

/** Ürün açıkken konu seçmek zorunlu; kapalıyken konu yoktur. */
const konuSec = async (page: Page, deger = "baska") => {
  if (acikMi()) await page.locator("#iletisim-konu").selectOption(deger);
};

const doldur = async (page: Page) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  await konuSec(page, "takildim");
  if (acikMi()) {
    await page.locator("#iletisim-nerede").selectOption("windows");
    await page.locator("#iletisim-ekran").fill("Lisans gerekli");
  }
  await page.locator("#iletisim-ad").fill("Deneme");
  await page.locator("#iletisim-adres").fill("deneme@example.com");
  await page.locator("#iletisim-mesaj").fill(MESAJ);
  await page.locator('button[type="submit"]').click();
};

test("alanlar görünür; honeypot ve durum iletileri görünmez", async ({ page }) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  for (const ad of ["ad", "kurum", "adres", "mesaj"]) {
    await expect(page.locator(`#iletisim-${ad}`)).toBeVisible();
  }
  await expect(page.locator("#iletisim-konu")).toHaveCount(acikMi() ? 1 : 0);
  await expect(page.locator('button[type="submit"]')).toBeVisible();
  await expect(page.locator("#iletisim-web")).toBeHidden();
  await expect(page.locator("#gonderildi")).toBeHidden();
  await expect(page.locator("[data-yedek-uyari]")).toBeHidden();
  await expect(page.locator(`main a[href^="mailto:iletisim@"]:visible`)).toHaveCount(2);
  await expect(page.locator(".as-formkabugu form")).toContainText("e-\u2060postayla gelir");
  await expect(page.getByRole("link", { name: "Bilgileriniz nereye gider?" })).toHaveAttribute(
    "href",
    "/tr/gizlilik/",
  );
});

test("açılışta robot denetimi betiği istenmez; alana odaklanınca bir kez istenir", async ({
  page,
}) => {
  let istek = 0;
  page.on("request", (r) => {
    if (new URL(r.url()).hostname === "challenges.cloudflare.com") istek += 1;
  });
  await page.goto(YOL, { waitUntil: "networkidle" });
  expect(istek).toBe(0);
  await page.locator("#iletisim-ad").focus();
  // Sahte betik çalıştı (CSP izin verdi) ve belirteci kutuya koydu.
  await expect(page.locator('[name="cf-turnstile-response"]')).toHaveValue("deneme");
  await page.locator("#iletisim-mesaj").fill(MESAJ);
  expect(istek).toBe(1);
});

test("boş gönderilmez; hatalar alanların altında yazar, odak ilk hatalı alanda", async ({
  page,
}) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  await page.locator('button[type="submit"]').click();
  const zorunlu = [...(acikMi() ? ["konu"] : []), "ad", "adres", "mesaj"];
  for (const ad of zorunlu) await expect(page.locator(`#iletisim-${ad}-hata`)).toBeVisible();
  await expect(page.locator(`#iletisim-${zorunlu[0]}`)).toBeFocused();
  await expect(page).toHaveURL(YOL);
});

test("sınır sözü boş canlı bölgeye yazılır; hatalı gönderim tek cümleyle duyurulur", async ({
  page,
}) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  const soz = page.locator("#iletisim-mesaj-sinir");
  await expect(soz).toBeHidden();
  await expect(soz).toHaveAttribute("role", "status");
  await konuSec(page);
  await page.locator("#iletisim-mesaj").fill("m".repeat(4600));
  await expect(soz).toBeVisible();
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("[data-ozet]")).toHaveText("2 alan eksik ya da yanlış.");
  await expect(page.locator('[role="alert"]')).toHaveCount(0);
});

// Ekran klavyesi açık telefon: görünüm alanı 400 px. İlk hatalı alan hata cümlesiyle birlikte görünür.
for (const [ad, doluAlanlar, hatali] of [
  ["her şey boş", [], "ad"],
  ["yalnız mesaj boş", ["ad", "adres"], "mesaj"],
  ["yalnız adres boş", ["ad", "mesaj"], "adres"],
] as const) {
  test(`klavye açıkken (${ad}): odak ilk hatalı alanda, hata cümlesi ekranda`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 400 });
    await page.goto(YOL, { waitUntil: "domcontentloaded" });
    await page.waitForLoadState("load");
    // Her şey boş denemesinde ürün açıkken ilk hatalı alan konu seçimidir.
    if (doluAlanlar.length > 0) await konuSec(page);
    const ilk = acikMi() && doluAlanlar.length === 0 ? "konu" : hatali;
    for (const alan of doluAlanlar)
      await page.locator(`#iletisim-${alan}`).fill("deneme@example.com");
    await page.locator('button[type="submit"]').click();
    await expect(page.locator(`#iletisim-${ilk}`)).toBeFocused();
    for (const oge of [`#iletisim-${ilk}`, `#iletisim-${ilk}-hata`]) {
      await expect(page.locator(oge)).toBeInViewport({ ratio: 1 });
    }
  });
}

test("robot denetimi engelliyse: forma girince uyarı, 'Gönder' gizli, e-posta yazılanlarla dolu", async ({
  page,
}) => {
  await page.route(TURNSTILE, (yol) => yol.abort());
  let istek = 0;
  await page.route("**/api/iletisim", (yol) => {
    istek += 1;
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await page.goto(YOL);
  const uyari = page.locator("[data-yedek-uyari]");
  await expect(uyari).toBeHidden();
  await page.locator("#iletisim-ad").focus();
  await expect(uyari).toBeVisible();
  await expect(uyari).toContainText("Robot denetimi açılamadı");
  await expect(page.locator('button[type="submit"]')).toBeHidden();
  await page.locator("#iletisim-ad").fill("Deneme");
  await page.locator("#iletisim-mesaj").fill(MESAJ);
  const adres = new URL((await uyari.locator("a").getAttribute("href")) ?? "");
  expect(adres.pathname).toMatch(/^iletisim@/);
  expect(adres.searchParams.get("subject")).toBe("ASDers hakkında");
  expect(adres.searchParams.get("body")).toBe(`Adınız ve soyadınız: Deneme\nMesajınız: ${MESAJ}`);
  // Enter gizli düğmeyi de basar: istek gitmez, odak uyarıya döner.
  await page.locator("#iletisim-ad").press("Enter");
  await expect(uyari).toBeFocused();
  expect(istek).toBe(0);
});

for (const [ad, yanit] of [
  ["sunucu hatası", { status: 502, json: { durum: "hata" } }],
  ["yapılandırma hatası", { status: 503, json: { hata: "yapilandirilmamis" } }],
  ["JSON olmayan yanıt", { status: 500, body: "bozuk" }],
  ["çok sık gönderim", { status: 429, json: { durum: "cok-fazla" } }],
] as const) {
  test(`${ad}: yazılan metin kaybolmaz, ileti e-posta yolunu söyler`, async ({ page }) => {
    await page.route("**/api/iletisim", (yol) => yol.fulfill(yanit));
    await doldur(page);
    const cokMu = yanit.status === 429;
    const ileti = page.locator(cokMu ? "#cok-fazla" : "#hata");
    await expect(ileti).toBeFocused();
    await expect(ileti).toContainText(cokMu ? "Kısa sürede çok fazla mesaj" : "adresine yazın");
    await expect(page.locator("#iletisim-mesaj")).toHaveValue(MESAJ);
    if (acikMi()) await expect(page.locator("#iletisim-ekran")).toHaveValue("Lisans gerekli");
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
  });
}

test("sunucu robot denetimini geçirmezse ileti formun üstünde, yazılan durur", async ({ page }) => {
  await page.route("**/api/iletisim", (yol) =>
    yol.fulfill({ status: 403, json: { durum: "dogrulama-hatasi" } }),
  );
  await doldur(page);
  await expect(page.locator("#dogrulama-hatasi")).toBeFocused();
  await expect(page.locator("#dogrulama-hatasi")).toContainText("Robot olmadığınız anlaşılamadı");
  await expect(page.locator("#iletisim-mesaj")).toHaveValue(MESAJ);
});

for (const kod of ["iletisim-bos", "iletisim-yanlis"]) {
  test(`sunucu "${kod}" derse cümle adres alanının altında, odak alanda`, async ({ page }) => {
    await page.route("**/api/iletisim", (yol) =>
      yol.fulfill({ status: 400, json: { durum: "gecersiz", alanlar: [kod] } }),
    );
    await doldur(page);
    await expect(page.locator("#iletisim-adres")).toBeFocused();
    await expect(page.locator("#iletisim-adres")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#iletisim-adres-hata")).toBeVisible();
    await expect(page.locator("#iletisim-adres-hata")).toHaveText(
      (await page.locator(`#gecersiz-${kod}`).textContent())?.trim() ?? "",
    );
    await expect(page.locator(`#gecersiz-${kod}`)).toBeHidden();
  });
}

test("başarılı gönderim JSON gider, form boşalır", async ({ page }) => {
  let govde: unknown;
  await page.route("**/api/iletisim", (yol) => {
    govde = yol.request().postDataJSON();
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await doldur(page);
  await expect(page.locator("#gonderildi")).toBeFocused();
  await expect(page.locator("#hata")).toBeHidden();
  await expect(page.locator("#iletisim-mesaj")).toHaveValue("");
  expect(govde).toMatchObject({ dil: "tr", ad: "Deneme", "cf-turnstile-response": "deneme" });
  if (acikMi()) {
    await expect(page.locator("#iletisim-nerede")).toBeHidden();
    expect(govde).toMatchObject({ konu: "takildim", nerede: "windows", ekran: "Lisans gerekli" });
  }
});

test("hata cümlesi alana aria-describedby ile bağlanır, düzelince çözülür", async ({ page }) => {
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  const alan = page.locator("#iletisim-adres");
  await page.locator('button[type="submit"]').click();
  await expect(alan).toHaveAttribute(
    "aria-describedby",
    "iletisim-adres-yardim iletisim-adres-hata",
  );
  await alan.fill("deneme@example.com");
  await expect(alan).toHaveAttribute("aria-describedby", "iletisim-adres-yardim");
});

test("mesaj sınıra yaklaşınca bunu söyler; gönderilince söz kalkar", async ({ page }) => {
  await page.route("**/api/iletisim", (yol) =>
    yol.fulfill({ status: 200, json: { durum: "gonderildi" } }),
  );
  await page.goto(YOL, { waitUntil: "domcontentloaded" });
  const soz = page.locator("#iletisim-mesaj-sinir");
  await expect(soz).toBeEmpty();
  await page.locator("#iletisim-mesaj").fill("m".repeat(4600));
  await expect(soz).toHaveText("5000 harften fazlası yazılmaz.");
  await konuSec(page);
  await page.locator("#iletisim-ad").fill("Deneme");
  await page.locator("#iletisim-adres").fill("ad@example.com");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#gonderildi")).toBeFocused();
  await expect(soz).toBeEmpty();
});

test.describe("JS kapalı", () => {
  test.use({ javaScriptEnabled: false });

  test("'Gönder' gizli; uyarı e-posta bağlantısını verir", async ({ page }) => {
    await page.goto(YOL);
    await expect(page.locator('button[type="submit"]')).toBeHidden();
    const uyari = page.locator("noscript p");
    await expect(uyari).toContainText("JavaScript");
    await expect(uyari.locator("a")).toHaveAttribute("href", /^mailto:iletisim@/);
  });

  test("düz POST sırlar yokken de ham JSON değil, sayfadaki iletiye döner", async ({
    page,
    request,
  }) => {
    const yanit = await request.post("/api/iletisim", {
      form: {
        dil: "tr",
        // Ürün kapalıyken yok sayılır; açıkken zorunlu.
        konu: "baska",
        ad: "Deneme",
        adres: "0532 000 00 00",
        mesaj: "Bu bir deneme mesajıdır, gönderilmemeli.",
      },
      maxRedirects: 0,
    });
    expect(yanit.status()).toBe(303);
    const hedef = yanit.headers().location ?? "";
    expect(hedef).toMatch(/\/tr\/iletisim\/#(hata|dogrulama-hatasi)$/);
    await page.goto(hedef);
    await expect(page.locator(".as-durum:target")).toBeVisible();
  });
});
