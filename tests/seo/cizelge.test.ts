// Ara dönem ayarı (site.config.json `cizelgeAcik`): kapalıyken derlenmiş sitede ürüne (/tr/cizelge/ ve uygulama)
// giden hiçbir bağlantı ya da adres yoktur; açıkken yalnız ürün kartının iki düğmesi basılır.
// Bırakılan ürün adı iki hâlde de derlemenin hiçbir dosyasında geçmez.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { derle, distAcik, metinDosyalari } from "../obur-hal";

const DIST = join(import.meta.dirname, "..", "..", "dist");
const SAYFA = "/tr/cizelge/";
const UYGULAMA = "https://cizelge.asders.net/";
const ESKI_AD = /derzaman/i;

const baglar = (html: string): string[] =>
  [...html.matchAll(/href="([^"]*(?:\/tr\/cizelge|cizelge\.asders\.net)[^"]*)"/g)].map(
    (e) => e[1] ?? "",
  );

/** Metin olsun olmasın her dosya: adında ya da içeriğinde bırakılan ad geçenler. */
const eskiAdTasiyanlar = (klasor: string): string[] =>
  readdirSync(klasor, { recursive: true, encoding: "utf8" }).filter((ad) => {
    const yol = join(klasor, ad);
    if (ESKI_AD.test(ad)) return true;
    return statSync(yol).isFile() && ESKI_AD.test(readFileSync(yol, "latin1"));
  });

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

const kart = (html: string): string => /<article[\s\S]*?<\/article>/.exec(html)?.[0] ?? "";

describe("ürün kapalı", () => {
  it("hiçbir dosyada ürün adresi geçmez (bağlantı, yapısal veri, sitemap, söz)", () => {
    const hepsi = dosyalar(false);
    expect(hepsi.map(([ad]) => ad)).toContain("sitemap.xml");
    const tasiyan = hepsi.filter(([, icerik]) => /\/tr\/cizelge|cizelge\.asders\.net/.test(icerik));
    expect(tasiyan.map(([ad]) => ad)).toEqual([]);
  });

  it("kartta durum ve iletişim bağlantısı, koşul gelecek zamanla", () => {
    const ana = kart(Object.fromEntries(dosyalar(false))["tr/index.html"] ?? "");
    expect(ana).toContain(
      "ASDers Çizelge henüz yayımlanmadı; 6.1 sürümüyle birlikte bu sitede açılacak.",
    );
    expect(ana).toContain("Telefonda kullanılmaz.");
    expect(ana).toContain("Açıldığında 7 gün deneyebilirsiniz");
    expect(ana).not.toContain("7 günlük deneme,");
    expect(ana).toContain('href="/tr/iletisim/"');
  });
});

describe("ürün açık", () => {
  it("ürüne yalnız karttaki iki düğme gider; henüz olmayan alt sayfaya bağlantı yok", () => {
    for (const [ad, icerik] of dosyalar(true).filter(([d]) => d.endsWith(".html"))) {
      expect(baglar(icerik), ad).toEqual(ad === "tr/index.html" ? [SAYFA, UYGULAMA] : []);
      expect(baglar(kart(icerik)), ad).toEqual(baglar(icerik));
    }
  });

  it("kartta ara dönem sözleri basılmaz", () => {
    const ana = kart(Object.fromEntries(dosyalar(true))["tr/index.html"] ?? "");
    expect(ana).not.toMatch(/birlikte bu sitede|henüz yayımlanmadı|hakkında sorunuz|Açıldığında/);
    expect(ana).toContain("7 günlük deneme, Çizelge’yi ilk açtığınızda başlar");
  });
});

describe("iki hâlde de aynı olanlar", () => {
  it("ürün soruları ASDers formuna, 404 ve alt bilgi ana sayfadaki Ürünler bölümüne gider", () => {
    for (const acik of [true, false]) {
      const sayfa = Object.fromEntries(dosyalar(acik));
      for (const ad of ["tr/index.html", "tr/iletisim/index.html"]) {
        expect(sayfa[ad], ad).toContain("ASDers Çizelge hakkında da buradan yazabilirsiniz.");
      }
      expect(sayfa["404.html"]).toMatch(
        /href="\/tr\/#urunler"[^>]*>[^<]*Ürünler bölümüne bakın\.<\/a>/,
      );
      expect(sayfa["tr/kunye/index.html"]).toMatch(
        /href="\/tr\/#urunler"[^>]*>ASDers Çizelge: haftalık ders programı<\/a>/,
      );
    }
  });

  it("bırakılan ad derlemenin hiçbir dosyasında ve dosya adında geçmez", () => {
    for (const acik of [true, false]) {
      expect(eskiAdTasiyanlar(klasorler[String(acik)] ?? ""), `açık: ${acik}`).toEqual([]);
    }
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
