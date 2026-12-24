// Lisans isteği formu (ve açık hâlde iletişim formunun konu ve takıldım soruları). İletişim formunun iki
// hâlde de ortak davranışı e2e/ortak/iletisim.spec.ts'tedir. Turnstile ağa bağlıdır: yerine sahte bir
// kopya verilir ya da engellenir.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const TURNSTILE = "https://challenges.cloudflare.com/**";
const LISANS = "/tr/cizelge/lisans/";
const FORMLAR = [
  { yol: "/tr/iletisim/", tur: "iletisim", alanlar: ["konu", "ad", "kurum", "adres", "mesaj"] },
  {
    yol: LISANS,
    tur: "lisans",
    alanlar: ["kurum", "ad", "eposta", "telefon", "ogretmen", "sube", "bilgisayar", "mesaj"],
  },
];
/** Lisans formunun isteğe bağlı alanları kapalı kutudadır. */
const ekAlanlariAc = async (page: Page) => {
  const kutu = page.locator("[data-ek-alanlar] > summary");
  if ((await kutu.count()) > 0) await kutu.click();
};
const DEGERLER: Record<string, string> = {
  eposta: "deneme@example.com",
  adres: "deneme@example.com",
  telefon: "0532 000 00 00",
  ogretmen: "12",
  sube: "2",
  bilgisayar: "3",
};

// Turnstile'ın eşi: her kutuya dolu belirteç koyar (belirteç yoksa gönderim bekler ve gitmez).
const SAHTE_API = `window.turnstile = { reset() {} };
for (const kutu of document.querySelectorAll(".cf-turnstile")) {
  kutu.insertAdjacentHTML("beforeend", '<input type="hidden" name="cf-turnstile-response" value="deneme">');
}`;

test.beforeEach(async ({ page }) => {
  await page.route(TURNSTILE, (yol) =>
    yol.fulfill({ contentType: "text/javascript", body: SAHTE_API }),
  );
});

test("lisans: açılışta robot denetimi betiği istenmez; alana odaklanınca bir kez", async ({
  page,
}) => {
  let istek = 0;
  page.on("request", (r) => {
    if (new URL(r.url()).hostname === "challenges.cloudflare.com") istek += 1;
  });
  await page.goto(LISANS, { waitUntil: "networkidle" });
  expect(istek).toBe(0);
  await page.locator("#lisans-kurum").focus();
  await expect(page.locator('[name="cf-turnstile-response"]')).toHaveValue("deneme");
  await ekAlanlariAc(page);
  await page.locator("#lisans-mesaj").fill("Bir soru.");
  expect(istek).toBe(1);
});

test("lisans: robot denetimi betiği engellenirse forma girince söyler ve göndermez", async ({
  page,
}) => {
  await page.unroute(TURNSTILE);
  await page.route(TURNSTILE, (rota) => rota.abort());
  await page.goto(LISANS);
  const uyari = page.locator("[data-robot-yok]");
  const alan = page.locator("#lisans-kurum");
  await expect(uyari).toBeHidden();
  await alan.focus();
  await expect(uyari).toBeVisible();
  const bag = uyari.getByRole("link", { name: /iletisim@/ });
  await expect(bag).toBeVisible();
  await expect(page.locator('button[type="submit"]')).toBeHidden();
  await alan.fill("Örnek Kurs");
  await expect(bag).toHaveAttribute("href", /body=.*%C3%96rnek%20Kurs/);
});

for (const { yol, tur, alanlar } of FORMLAR) {
  test(`${tur} formu görünür; honeypot görünmez; e-posta yolu yazar`, async ({ page }) => {
    await page.goto(yol);
    await ekAlanlariAc(page);
    for (const alan of alanlar) await expect(page.locator(`#${tur}-${alan}`)).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    await expect(page.locator(`#${tur}-web`)).toBeHidden();
    await expect(page.locator("#gonderildi")).toBeHidden();
    await expect(page.locator("[data-robot-yok], [data-yedek-uyari]").first()).toBeHidden();
    await expect(page.locator('main a[href^="mailto:iletisim@"]:visible').first()).toBeVisible();
  });

  test(`${tur} formu boş gönderilmez; hata alanın altında yazar, axe ihlali yok`, async ({
    page,
  }) => {
    await page.goto(yol);
    await page.locator('button[type="submit"]').click();
    await expect(page.locator(`#${tur}-ad-hata`)).toBeVisible();
    await expect(page).toHaveURL(yol);
    for (const genislik of [1366, 390]) {
      await page.setViewportSize({ width: genislik, height: 800 });
      const sonuc = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(sonuc.violations.map((v) => v.id)).toEqual([]);
    }
  });

  test(`${tur}: betiksiz gönderim (form-kodlu) sayfaya doğru sonuçla döner`, async ({
    request,
  }) => {
    const alanDegerleri = Object.fromEntries(alanlar.map((a) => [a, DEGERLER[a] ?? "Deneme"]));
    const gonder = (ek: Record<string, string>) =>
      request.post("/api/iletisim", {
        form: { tur, dil: "tr", website: "", ...alanDegerleri, ...ek },
        maxRedirects: 0,
      });
    // Alanlar kabul edildi: eksik olan yalnız robot belirtecidir (betiksiz tarayıcıda üretilemez).
    const tamam = await gonder(tur === "iletisim" ? { konu: "baska" } : {});
    expect(tamam.status()).toBe(303);
    expect(tamam.headers().location).toBe(`${yol}#dogrulama-hatasi`);
    const eksik = await gonder(tur === "iletisim" ? { konu: "" } : { ogretmen: "0" });
    expect(eksik.headers().location).toBe(
      `${yol}#gecersiz-${tur === "iletisim" ? "konu" : "ogretmen"}`,
    );
  });
}

test("yalnız konu boşken istek gitmez; hata seçimin altında yazar ve odak orada kalır", async ({
  page,
}) => {
  let istek = 0;
  await page.route("**/api/iletisim", (yol) => {
    istek += 1;
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await page.goto("/tr/iletisim/");
  await page.locator("#iletisim-ad").fill("Deneme");
  await page.locator("#iletisim-adres").fill("ad@example.com");
  await page.locator("#iletisim-mesaj").fill("Bir soru.");
  await page.locator('button[type="submit"]').click();
  const konu = page.locator("#iletisim-konu");
  await expect(page.locator("#iletisim-konu-hata")).toBeVisible();
  await expect(konu).toBeFocused();
  await expect(konu).toHaveAttribute("aria-describedby", "iletisim-konu-hata");
  await expect(page.locator(".as-durum:visible")).toHaveCount(0);
  expect(istek).toBe(0);
  await konu.selectOption("baska");
  await expect(page.locator("#iletisim-konu-hata")).toBeHidden();
});

test("lisans: 6 rakamlık telefon ve 0, eksi, kesirli sayı alanın altında yakalanır", async ({
  page,
}) => {
  // Her hatalı gönderimde form ilk alana kaydırır. Yumuşak kaydırma sürerken Gönder yerinden oynar ve on
  // tıklamanın her biri onu bekler (yük altında "element is not stable" ile süre doluyordu).
  await page.emulateMedia({ reducedMotion: "reduce" });
  let istek = 0;
  await page.route("**/api/iletisim", (yol) => {
    istek += 1;
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await page.goto(LISANS);
  await page.locator("#lisans-kurum").fill("Örnek Kurs");
  await page.locator("#lisans-ad").fill("Deneme");
  await page.locator("#lisans-eposta").fill("ad@example.com");
  await ekAlanlariAc(page);
  const gonder = page.locator('button[type="submit"]');
  const telefon = page.locator("#lisans-telefon");
  await telefon.fill("123456");
  for (const alan of ["ogretmen", "sube", "bilgisayar"]) {
    for (const deger of ["0", "-3", "2.5", "100000"]) {
      await page.locator(`#lisans-${alan}`).fill(deger);
      await gonder.click();
      await expect(page.locator(`#lisans-${alan}-hata`), `${alan} ${deger}`).toContainText(
        "1 ile 9999",
      );
    }
    await page.locator(`#lisans-${alan}`).fill("12");
    await expect(page.locator(`#lisans-${alan}-hata`)).toBeHidden();
  }
  await gonder.click();
  await expect(page.locator("#lisans-telefon-hata")).toBeVisible();
  await expect(telefon).toBeFocused();
  await expect(telefon).toHaveAttribute(
    "aria-describedby",
    "lisans-telefon-yardim lisans-telefon-hata",
  );
  expect(istek).toBe(0);
  await telefon.fill("");
  await gonder.click();
  await expect(page.locator("#gonderildi")).toBeFocused();
  expect(istek).toBe(1);
});

test("lisans: üç alan görünür, öbür beşi kapalı kutuda; içindeki hata gönderince kutuyu açar", async ({
  page,
}) => {
  let govde: unknown;
  await page.route("**/api/iletisim", (yol) => {
    govde = yol.request().postDataJSON();
    return yol.fulfill({ status: 200, json: { durum: "gonderildi" } });
  });
  await page.goto(LISANS);
  await expect(page.locator("#yaz form .as-girdi:visible")).toHaveCount(3);
  const kutu = page.locator("[data-ek-alanlar]");
  await expect(kutu).not.toHaveAttribute("open");
  await page.locator("#lisans-kurum").fill("Örnek Kurs");
  await page.locator("#lisans-ad").fill("Deneme");
  await page.locator("#lisans-eposta").fill("ad@example.com");
  await ekAlanlariAc(page);
  await page.locator("#lisans-telefon").fill("123");
  await ekAlanlariAc(page);
  await expect(page.locator("#lisans-telefon")).toBeHidden();
  await page.locator('button[type="submit"]').click();
  await expect(kutu).toHaveAttribute("open", "");
  await expect(page.locator("#lisans-telefon-hata")).toBeVisible();
  await expect(page.locator("#lisans-telefon")).toBeFocused();
  expect(govde).toBeUndefined();
  // Boş bırakılan kutu kapalı kalır, alanlar yine boş gider.
  await page.locator("#lisans-telefon").fill("");
  await ekAlanlariAc(page);
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#gonderildi")).toBeFocused();
  await expect(kutu).not.toHaveAttribute("open");
  expect(govde).toMatchObject({ tur: "lisans", kurum: "Örnek Kurs", telefon: "", mesaj: "" });
});

test("lisans: #yaz ile gelince ilk alan ekrandadır; 'sipariş değildir' Gönder'in üstünde", async ({
  page,
}) => {
  for (const boyut of [
    { width: 1366, height: 768 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(boyut);
    await page.goto("about:blank");
    await page.goto(`${LISANS}#yaz`);
    await expect(page.locator("#yaz h2")).toBeInViewport();
    await expect(page.locator("#lisans-kurum")).toBeInViewport();
  }
  const not = page.getByText("Bu form sipariş değildir; yazmak sizi bağlamaz.");
  await expect(not).toHaveCount(1);
  await expect(page.locator("#yaz form p:has(+ p > button)")).toHaveText(
    "Bu form sipariş değildir; yazmak sizi bağlamaz.",
  );
});

test("adresteki konu seçilir; bağlı alanlar açılır, bilinmeyen değer yok sayılır", async ({
  page,
}) => {
  const konu = page.locator("#iletisim-konu");
  await page.goto("/tr/iletisim/?konu=takildim");
  await expect(konu).toHaveValue("takildim");
  await expect(page.locator("#iletisim-nerede")).toBeVisible();
  await expect(page.locator("#iletisim-mesaj")).toHaveAttribute(
    "aria-describedby",
    "iletisim-mesaj-yardim",
  );
  await page.goto("/tr/iletisim/?konu=lisans");
  await expect(konu).toHaveValue("lisans");
  await expect(page.locator(".lisans-notu a")).toHaveAttribute("href", `${LISANS}#yaz`);
  // Hazırlanan yazılımlar için yazan: ürüne dönüş bağlantısı çıkmaz.
  await page.goto("/tr/iletisim/?konu=tahta");
  await expect(konu).toHaveValue("tahta");
  await expect(page.locator("[data-donus]")).toBeHidden();
  await page.goto("/tr/iletisim/?konu=zzz");
  await expect(konu).toHaveValue("");
});

// İki ek soru yalnız "takıldım" konusunda görünür (CSS :has); betik kapalıyken `?konu=` okunamadığı için
// hep açık durur ve gönderilemeyeceği baştan yazar.
test("ek sorular konuya göre açılır ve kapanır", async ({ page }) => {
  await page.goto("/tr/iletisim/");
  const nerede = page.locator("#iletisim-nerede");
  const yardim = page.locator("#iletisim-mesaj-yardim");
  await expect(nerede).toBeHidden();
  await expect(yardim).toBeHidden();
  await page.locator("#iletisim-konu").selectOption("takildim");
  await expect(nerede).toBeVisible();
  await expect(yardim).toBeVisible();
  await page.locator("#iletisim-konu").selectOption("lisans");
  await expect(nerede).toBeHidden();
});

test.describe("betik kapalı form", () => {
  test.use({ javaScriptEnabled: false });

  // @asders/tarz 0.3.0: betik kapalıyken formun alanları ve "Gönder" hiç gösterilmez; e-posta yolu kalır.
  test("alanlar ve Gönder gizli, yerinde e-posta yolu", async ({ page }) => {
    await page.goto("/tr/iletisim/?konu=takildim");
    await expect(page.locator("#iletisim-nerede")).toBeHidden();
    await expect(page.locator("#iletisim-mesaj")).toBeHidden();
    await expect(page.locator(".as-formkabugu noscript p")).toContainText("JavaScript");
    await expect(page.locator(".as-formkabugu noscript a")).toHaveAttribute("href", /^mailto:/);
    await expect(page.locator('button[type="submit"]')).toBeHidden();
  });

  test("Lisans: olmayan alanlar anlatılmaz; konusu yazılı e-posta bağlantısı var", async ({
    page,
  }) => {
    await page.goto(LISANS);
    await expect(page.getByText("Ad, kurum ve e-\u2060posta yeter.")).toBeHidden();
    await expect(page.getByRole("link", { name: "Konusu yazılı e-posta açın" })).toHaveAttribute(
      "href",
      /^mailto:[^?]+\?subject=ASDers%20%C3%87izelge%20lisans%C4%B1$/,
    );
  });
});
