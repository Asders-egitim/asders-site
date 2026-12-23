// Ara dönem ayarı (site.config.json `derzamanAcik`): kapalıyken derlenmiş sitede derzaman.com'a giden hiçbir
// bağlantı ya da adres yoktur; açıkken bağlantılar aşağıdaki listedir.
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { derle, distAcik, metinDosyalari } from "../obur-hal";

const DIST = join(import.meta.dirname, "..", "..", "dist");
const SITE = "https://derzaman.com/tr/";
const UYGULAMA = "https://app.derzaman.com/";

/** Açık hâlde her sayfanın derzaman.com bağlantıları (sayfadaki sırayla değil, sıralı). */
const BEKLENEN: Record<string, string[]> = {
  "404.html": [SITE, SITE],
  "tr/index.html": [UYGULAMA, SITE, SITE, SITE, `${SITE}iletisim/`],
  "tr/iletisim/index.html": [SITE, `${SITE}lisans/`, `${SITE}yardim/`],
  "tr/gizlilik/index.html": [SITE, `${SITE}gizlilik/`],
  "tr/kunye/index.html": [SITE],
  "tr/tarz/index.html": [SITE],
};

const baglar = (html: string): string[] =>
  [...html.matchAll(/href="([^"]*derzaman\.com[^"]*)"/g)].map((e) => e[1] ?? "").sort();

const klasorler: Record<string, string> = {};

beforeAll(() => {
  klasorler[String(distAcik)] = DIST;
  klasorler[String(!distAcik)] = derle(!distAcik, ".wrangler/obur-hal");
}, 180_000);

const dosyalar = (acik: boolean) => metinDosyalari(klasorler[String(acik)] ?? "");

describe("derzaman.com kapalı", () => {
  it("hiçbir dosyada derzaman.com geçmez (bağlantı, yapısal veri, sitemap, söz)", () => {
    const hepsi = dosyalar(false);
    expect(hepsi.map(([ad]) => ad)).toContain("sitemap.xml");
    expect(hepsi.filter(([, icerik]) => icerik.includes("derzaman.com")).map(([ad]) => ad)).toEqual(
      [],
    );
  });

  it("kartta cümle, iletişimde ve ana sayfada ASDers formuna yönlendirme", () => {
    const sayfa = Object.fromEntries(dosyalar(false));
    expect(sayfa["tr/index.html"]).toContain("6.1 sürümüyle birlikte açılacak.");
    for (const ad of ["tr/index.html", "tr/iletisim/index.html"]) {
      expect(sayfa[ad], ad).toContain("Derzaman hakkında da buradan yazabilirsiniz.");
    }
  });
});

describe("derzaman.com açık", () => {
  it("her sayfada beklenen bağlantılar", () => {
    const sayfa = Object.fromEntries(dosyalar(true));
    for (const [ad, beklenen] of Object.entries(BEKLENEN)) {
      expect(baglar(sayfa[ad] ?? ""), ad).toEqual([...beklenen].sort());
    }
  });

  it("ara dönem sözleri basılmaz", () => {
    for (const [ad, icerik] of dosyalar(true)) {
      expect(icerik, ad).not.toMatch(/birlikte açılacak|hakkında da buradan/);
    }
  });
});
