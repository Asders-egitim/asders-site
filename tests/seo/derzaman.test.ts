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

/** Okurun gördüğü ya da duyduğu yazılar: gövde, alt/title/aria-label/meta nitelikleri ve yapısal veri. */
function gorunenler(html: string): string[] {
  const dizeler = (v: unknown): string[] => {
    if (typeof v === "string") return [v];
    return v && typeof v === "object" ? Object.values(v).flatMap(dizeler) : [];
  };
  const veri = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const govde = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const nitelikler = [
    ...govde.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/g),
  ];
  return [
    ...veri.flatMap((e) => dizeler(JSON.parse(e[1] ?? "null"))),
    ...nitelikler.map((e) => e[1] ?? ""),
    govde.replace(/<[^>]*>/g, " "),
  ];
}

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

  it("kartta durum, iletişimde ve ana sayfada ASDers formuna yönlendirme", () => {
    const sayfa = Object.fromEntries(dosyalar(false));
    const kart = /<article[\s\S]*?<\/article>/.exec(sayfa["tr/index.html"] ?? "")?.[0] ?? "";
    expect(kart).toContain("Derzaman henüz yayımlanmadı; 6.1 sürümü ve sitesi birlikte açılacak.");
    expect(kart).toContain("Telefonda kullanılmaz.");
    expect(kart).toContain("Açıldığında 7 gün deneyebilirsiniz");
    expect(kart).not.toContain("7 günlük deneme,");
    expect(kart).toContain('href="/tr/iletisim/"');
    expect(sayfa["404.html"]).toMatch(
      /href="\/tr\/#urunler"[^>]*>[^<]*Ürünler bölümüne bakın\.<\/a>/,
    );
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
      expect(icerik, ad).not.toMatch(
        /birlikte açılacak|henüz yayımlanmadı|hakkında da buradan|Açıldığında/,
      );
    }
    const ana = Object.fromEntries(dosyalar(true))["tr/index.html"];
    expect(ana).toContain("7 günlük deneme, Derzaman’ı ilk açtığınızda başlar");
  });
});

describe("ham yer tutucu yok", () => {
  it("iki hâlde de hiçbir sayfanın görünen metninde {…} kalıbı kalmaz", () => {
    for (const acik of [true, false]) {
      for (const [ad, icerik] of dosyalar(acik).filter(([d]) => d.endsWith(".html"))) {
        const kalan = gorunenler(icerik).flatMap((m) => m.match(/.{0,30}\{[^{}]*\}.{0,30}/g) ?? []);
        expect(kalan, ad).toEqual([]);
      }
    }
  });
});
