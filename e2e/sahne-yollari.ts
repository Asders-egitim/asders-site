// Cihaz sahnesi testlerinin ortak yolları (ADR 0014). Sahne yalnız ASDers ana sayfasındadır.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Locator, type Page } from "@playwright/test";

export const [SALI, CARSAMBA, PERSEMBE, CUMA, CUMARTESI, PAZAR] = [0, 1, 2, 3, 4, 5];

export const sahne = (page: Page) => page.locator("[data-demo]");
export const parca = (page: Page, ad: string) => sahne(page).locator(`[data-${ad}]`);
export const cubuk = (page: Page) => parca(page, "cubuk-metni");
/** `saat`: 0–6; iki saatlik ders ilk saatinin gözündedir. */
export const goz = (page: Page, sinif: "A" | "B" | "E", gun: number, saat: number) =>
  sahne(page).locator(`td[data-sinif="${sinif}"][data-gun="${gun}"][data-saat="${saat}"]`);
export const kart = (hedef: Locator) => hedef.locator(".cz-kart");
export const gorunenKartlar = (page: Page) => parca(page, "izgaralar").locator(".cz-kart:visible");
export const kucuk = (page: Page, cihaz: "ekran" | "tablet" | "telefon") =>
  sahne(page).locator(`[data-one-al="${cihaz}"]`);
/** Bir görünümde (küçük ızgara, öğretmenin haftası) dizili dersin yazısı. */
export const aynadaki = (gorunum: Locator, ders: string) =>
  gorunum.locator(`[data-ders="${ders}"]:visible`);

export async function ac(page: Page, yol = "/tr/"): Promise<void> {
  await page.addInitScript(() => {
    const ihlaller: string[] = [];
    Object.assign(window, { ihlaller });
    document.addEventListener("securitypolicyviolation", (o) => {
      ihlaller.push(`${o.violatedDirective} ${o.blockedURI}`);
    });
  });
  await page.goto(yol);
  await expect(sahne(page)).toHaveAttribute("data-hazir", "");
  await page.evaluate(() => document.fonts.ready);
}

/** Sahne ilk ekranda değildir (ADR 0019): fare ve parmak noktaları için önce ortaya getirilir. */
export async function sahneyiAc(page: Page, yol = "/tr/"): Promise<void> {
  await ac(page, yol);
  await sahne(page).evaluate((e) =>
    e.querySelector(".on")?.scrollIntoView({ block: "center", behavior: "instant" }),
  );
}

/** Yer değiştirme sorusu: öndeki cihazın içinde, "Dersler yer değiştirsin mi?". */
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

/** Ziyaretçinin seçimi: sitenin anahtarında saklanır, sayfa koyu açılır. */
export const koyuSec = (page: Page) =>
  page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
