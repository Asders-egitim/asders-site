// Uygulama önizlemesi (canlı örnek) testlerinin ortak yolları.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";

export const [SALI, CARSAMBA, PERSEMBE, CUMA, CUMARTESI, PAZAR] = [0, 1, 2, 3, 4, 5];

export const sahne = (page: Page) => page.locator("[data-demo]");
export const parca = (page: Page, ad: string) => sahne(page).locator(`[data-${ad}]`);
export const cubuk = (page: Page) => parca(page, "cubuk-metni");
export const bildirim = (page: Page) => parca(page, "bildirim-metni");
/** `saat`: 0–6; iki saatlik ders ilk saatinin gözündedir. */
export const goz = (page: Page, sinif: "A" | "B" | "E", gun: number, saat: number) =>
  sahne(page).locator(`td[data-sinif="${sinif}"][data-gun="${gun}"][data-saat="${saat}"]`);
export const kart = (hedef: Locator) => hedef.locator(".cz-kart");
export const gorunenKartlar = (page: Page) => sahne(page).locator(".cz-izgara .cz-kart:visible");

export async function ac(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const ihlaller: string[] = [];
    Object.assign(window, { ihlaller });
    document.addEventListener("securitypolicyviolation", (o) => {
      ihlaller.push(`${o.violatedDirective} ${o.blockedURI}`);
    });
  });
  await page.goto("/tr/cizelge/");
  await expect(parca(page, "dugme")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

export async function dizilmis(page: Page): Promise<void> {
  await ac(page);
  await parca(page, "dugme").click();
  await expect(cubuk(page)).toHaveText("Program hazır");
}

/** Yer değiştirme sorusu: çerçevenin içinde, "Dersler yer değiştirsin mi?". */
export const soru = (page: Page) => sahne(page).getByRole("alertdialog");

export const ihlaller = (page: Page) =>
  page.evaluate(() => (window as unknown as { ihlaller: string[] }).ihlaller);

export async function orta(hedef: Locator): Promise<{ x: number; y: number }> {
  const k = await hedef.boundingBox();
  if (!k) throw new Error("öge görünmüyor");
  return { x: k.x + k.width / 2, y: k.y + k.height / 2 };
}

export async function axe(page: Page, hal: string): Promise<void> {
  const sonuc = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(sonuc.violations.map((v) => `${hal}: ${v.id} ${v.nodes[0]?.html ?? ""}`)).toEqual([]);
}

/** Ziyaretçinin yolu: seçim sitenin anahtarında saklanır, sayfa koyu açılır. Hafta baştan başlar. */
export async function koyu(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.setItem("asders-tema", "koyu"));
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "koyu");
  await expect(parca(page, "dugme")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}
