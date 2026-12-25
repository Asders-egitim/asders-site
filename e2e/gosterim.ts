// Cihaz sahnesi ve ürün şeridi testlerinin ortak yolları (ADR 0020). Uygulama ayrı adrestedir (gosterim.asders.net);
// testlerde yerine aynı iletiyi gönderen küçük bir sayfa konur, dışarıya istek gitmez.
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

const GOSTERIM = "https://gosterim.asders.net/**";
const YERINE = `<!doctype html><html lang="tr"><title>örnek</title><body><button>Uygulama</button>
<script>parent.postMessage({ tur: "gosterim-hazir" }, "*")</script></body></html>`;

/** Uygulamanın yerine duran sayfa; istenen adresler döner. */
export async function gosterimiKoy(page: Page, acilir = true): Promise<string[]> {
  const istenen: string[] = [];
  await page.route(GOSTERIM, (yol) => {
    istenen.push(yol.request().url());
    return acilir ? yol.fulfill({ contentType: "text/html", body: YERINE }) : yol.abort();
  });
  return istenen;
}

export const serit = (page: Page) => page.locator("[data-serit]");
export const cihaz = (page: Page, ad: "ekran" | "tablet" | "telefon") =>
  page.locator(`[data-cihaz="${ad}"]`);
export const cihazSec = (page: Page, ad: "ekran" | "tablet" | "telefon") =>
  page.locator(`[data-cihaz-sec="${ad}"]`);

/** Sayfayı açar; güvenlik ilkesine takılan istekler `ihlaller` ile okunur. */
export async function ac(page: Page, yol = "/tr/"): Promise<void> {
  await page.addInitScript(() => {
    const ihlaller: string[] = [];
    Object.assign(window, { ihlaller });
    document.addEventListener("securitypolicyviolation", (o) => {
      ihlaller.push(`${o.violatedDirective} ${o.blockedURI}`);
    });
  });
  await page.goto(yol);
  await page.evaluate(() => document.fonts.ready);
}

export const ihlaller = (page: Page) =>
  page.evaluate(() => (window as unknown as { ihlaller: string[] }).ihlaller);

export async function axe(page: Page, hal: string): Promise<void> {
  const sonuc = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(sonuc.violations.map((v) => `${hal}: ${v.id} ${v.nodes[0]?.html ?? ""}`)).toEqual([]);
}

/** Ziyaretçinin seçimi: sitenin anahtarında saklanır, sayfa koyu açılır. */
export const koyuSec = (page: Page) =>
  page.addInitScript(() => localStorage.setItem("asders-tema", "koyu"));
