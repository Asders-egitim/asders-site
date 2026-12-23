// Ara dönem ayarı (site.config.json `cizelgeAcik`): kapalıyken derlenmiş sitede ürüne (/tr/cizelge/, rehber ve
// uygulama) giden hiçbir bağlantı ya da adres yoktur; açıkken ASDers sayfalarından ürüne genel satırdaki "Ders
// programı", ana sayfadaki düğmeler, iletişimdeki Yardım ve Lisans bağlantıları ve alt bilgi gider. Ürün satırı
// yalnız ürün sayfalarındadır. Bırakılan ürün adı iki hâlde de derlemenin hiçbir dosyasında geçmez.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ACIK_KLASOR, kapaliKlasor, metinDosyalari, tumDosyalar } from "../obur-hal";

const ESKI_AD = /derzaman/i;
const ASDERS_SAYFALARI = [
  "tr/index.html",
  "tr/iletisim/index.html",
  "tr/kunye/index.html",
  "tr/gizlilik/index.html",
  "tr/tarz/index.html",
  "404.html",
];

const baglar = (html: string): string[] =>
  [...html.matchAll(/href="([^"]*(?:\/tr\/cizelge|\/tr\/rehber|cizelge\.asders\.net)[^"]*)"/g)].map(
    (e) => e[1] ?? "",
  );

/** Metin olsun olmasın her dosya: adında ya da içeriğinde bırakılan ad geçenler. */
const eskiAdTasiyanlar = (klasor: string): string[] =>
  tumDosyalar(klasor).filter(
    (ad) => ESKI_AD.test(ad) || ESKI_AD.test(readFileSync(join(klasor, ad), "latin1")),
  );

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

const kapali = kapaliKlasor();

const klasor = (acik: boolean) => (acik ? ACIK_KLASOR : kapali);
const dosyalar = (acik: boolean) => metinDosyalari(klasor(acik));
const sayfalar = (acik: boolean) => dosyalar(acik).filter(([ad]) => ad.endsWith(".html"));

/** Hedefi derlemede olmayan site içi bağlantılar ("sayfa -> adres"). */
function kirikBaglar(acik: boolean): string[] {
  const hedefVar = (adres: string): boolean => {
    const yol = join(klasor(acik), adres);
    const klasorMu = existsSync(yol) && statSync(yol).isDirectory();
    return existsSync(klasorMu ? join(yol, "index.html") : yol);
  };
  return sayfalar(acik).flatMap(([ad, icerik]) =>
    [...icerik.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)]
      .map((e) => e[1] ?? "")
      .filter((adres) => !hedefVar(adres))
      .map((adres) => `${ad} -> ${adres}`),
  );
}

const kart = (html: string): string => /<article[\s\S]*?<\/article>/.exec(html)?.[0] ?? "";
const bolum = (html: string, ad: string): string =>
  new RegExp(`<${ad}\\b[\\s\\S]*?</${ad}>`).exec(html)?.[0] ?? "";
/** Bir bölümdeki `aria-label`lı gezintilerin adları. */
const gezintiler = (html: string): string[] =>
  [...bolum(html, "header").matchAll(/<nav aria-label="([^"]*)"/g)].map((e) => e[1] ?? "");

describe("ürün kapalı", () => {
  it("hiçbir dosyada ürün adresi geçmez (bağlantı, yapısal veri, sitemap, söz)", () => {
    const hepsi = dosyalar(false);
    expect(hepsi.map(([ad]) => ad)).toContain("sitemap.xml");
    const tasiyan = hepsi.filter(([, icerik]) =>
      /\/tr\/(cizelge|rehber)|cizelge\.asders\.net/.test(icerik),
    );
    expect(tasiyan.map(([ad]) => ad)).toEqual([]);
  });

  it("kartta durum ve iletişim bağlantısı, koşul gelecek zamanla", () => {
    const ana = kart(Object.fromEntries(dosyalar(false))["tr/index.html"] ?? "");
    expect(ana).toContain("ASDers Çizelge henüz yayında değil.");
    expect(ana).toContain("Telefonda kullanılmaz.");
    expect(ana).toContain("Açıldığında 7 gün deneyebilirsiniz");
    expect(ana).not.toContain("7 günlük deneme,");
    expect(ana).toContain('href="/tr/iletisim/"');
  });

  it('genel sayfalarda sürüm numarası yerine "yakında" yazar', () => {
    for (const [ad, icerik] of sayfalar(false)) expect(icerik, ad).not.toMatch(/\d\.\d sürüm/);
    expect(Object.fromEntries(sayfalar(false))["tr/index.html"]).toContain(
      "Üç yazılım hazırlıyoruz; ilki ASDers Çizelge, yakında bu sitede açılacak.",
    );
  });
});

describe("ürün açık", () => {
  it("ASDers sayfalarından ürüne: ana sayfa, iletişim ve 404 içeriği; üst bilgide ürün adresi yok", () => {
    const sayfa = Object.fromEntries(sayfalar(true));
    const govde: Record<string, string[]> = {
      "tr/index.html": [
        "/tr/cizelge/#ornek",
        "/tr/cizelge/",
        "/tr/cizelge/",
        "/tr/cizelge/ozellikler/",
        "/tr/cizelge/#neyi-yapmaz",
      ],
      // Dönüş bağlantısı (gizli, betik açar), Lisans formu (konu seçilince) ve Yardım.
      "tr/iletisim/index.html": ["/tr/cizelge/", "/tr/cizelge/lisans/#yaz", "/tr/cizelge/yardim/"],
      "404.html": ["/tr/cizelge/"],
    };
    for (const ad of ASDERS_SAYFALARI) {
      expect(baglar(bolum(sayfa[ad] ?? "", "main")), ad).toEqual(govde[ad] ?? []);
      // Genel satır ürüne doğrudan gitmez: "Ürünler" ana sayfadaki bölümdür.
      expect(baglar(bolum(sayfa[ad] ?? "", "header")), ad).toEqual([]);
      expect(gezintiler(sayfa[ad] ?? ""), ad).toEqual(["Ana gezinti"]);
    }
  });

  it("ürün satırı yalnız ürün sayfalarında; rehber genel sayfadır, eski ad notu yalnız üründe", () => {
    for (const [ad, icerik] of sayfalar(true).filter(([d]) => d !== "index.html")) {
      const urun = ad.startsWith("tr/cizelge/");
      const beklenen = urun ? ["Ana gezinti", "ASDers Çizelge"] : ["Ana gezinti"];
      expect(gezintiler(icerik), ad).toEqual(beklenen);
      expect(bolum(icerik, "footer").includes("eski adı Mozaik’ti"), ad).toBe(urun);
    }
  });

  it("kartta ara dönem sözleri basılmaz", () => {
    const ana = kart(Object.fromEntries(dosyalar(true))["tr/index.html"] ?? "");
    expect(ana).not.toMatch(/yakında bu sitede|henüz yayında|hakkında sorunuz|Açıldığında/);
    expect(ana).toContain("7 günlük deneme, kendi bilgilerinizi girdiğiniz ilk gün başlar");
  });

  it("sekme başlığı: ürün sayfaları '| ASDers Çizelge', rehber ve ASDers sayfaları '| ASDers'", () => {
    for (const [ad, icerik] of sayfalar(true).filter(([d]) => d !== "index.html")) {
      const baslik = /<title>([^<]*)<\/title>/.exec(icerik)?.[1] ?? "";
      const ek = ad.startsWith("tr/cizelge/") ? " | ASDers Çizelge" : " | ASDers";
      expect(baslik.endsWith(ek), `${ad}: ${baslik}`).toBe(true);
    }
  });
});

describe("iki hâlde de aynı olanlar", () => {
  it("ana sayfanın çapa verdiği yerler ürün sayfasında vardır", () => {
    const urun = Object.fromEntries(sayfalar(true))["tr/cizelge/index.html"] ?? "";
    for (const capa of ["ornek", "neyi-yapmaz"]) expect(urun, capa).toContain(`id="${capa}"`);
  });

  it("ürün soruları ASDers formuna; 404 açıkken ürüne, kapalıyken Ürünler bölümüne gider", () => {
    for (const acik of [true, false]) {
      const sayfa = Object.fromEntries(dosyalar(acik));
      for (const ad of ["tr/index.html", "tr/iletisim/index.html"]) {
        expect(sayfa[ad], ad).toContain("ASDers Çizelge hakkında da buradan yazabilirsiniz.");
      }
      expect(sayfa["404.html"]).toMatch(
        acik
          ? /href="\/tr\/cizelge\/"[^>]*>[^<]*ürün sayfasına gidin\.<\/a>/
          : /href="\/tr\/#urunler"[^>]*>[^<]*Ürünler bölümüne bakın\.<\/a>/,
      );
    }
  });

  it("alt bilgide ürün sütunu: kapalıyken bağlantısız söz, açıkken ürün sayfaları ve rehber", () => {
    const altBilgi = (acik: boolean) =>
      bolum(Object.fromEntries(dosyalar(acik))["tr/kunye/index.html"] ?? "", "footer");
    expect(altBilgi(false)).toMatch(/<a>ASDers Çizelge: haftalık ders programı<\/a>/);
    expect(baglar(altBilgi(false))).toEqual([]);
    expect(baglar(altBilgi(true))).toEqual([
      "/tr/cizelge/",
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/indir/",
      "/tr/cizelge/lisans/",
      "/tr/cizelge/yardim/",
      "/tr/cizelge/yenilikler/",
      "/tr/rehber/",
    ]);
  });

  it("her site içi bağlantı derlemede var olan bir dosyaya gider", () => {
    for (const acik of [true, false]) expect(kirikBaglar(acik), `açık: ${acik}`).toEqual([]);
  });

  it("bırakılan ad derlemenin hiçbir dosyasında ve dosya adında geçmez", () => {
    for (const acik of [true, false]) {
      expect(eskiAdTasiyanlar(klasor(acik)), `açık: ${acik}`).toEqual([]);
    }
  });
});

describe("ham yer tutucu yok", () => {
  it("iki hâlde de hiçbir sayfanın görünen metninde {…} kalıbı kalmaz", () => {
    for (const acik of [true, false]) {
      for (const [ad, icerik] of sayfalar(acik)) {
        const kalan = gorunenler(icerik).flatMap((m) => m.match(/.{0,30}\{[^{}]*\}.{0,30}/g) ?? []);
        expect(kalan, ad).toEqual([]);
      }
    }
  });
});
