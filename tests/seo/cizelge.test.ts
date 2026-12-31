// Ara dönem ayarı (site.config.json `cizelgeAcik`): kapalıyken derlenmiş sitede üründen yalnız tanıtım
// sayfası (/tr/cizelge/, ADR 0020) vardır; alt sayfalarına, rehbere ve uygulamaya giden bağlantı ya da adres yoktur; açıkken ASDers sayfalarından ürüne üst satırdaki "Çizelge"
// ve "Yardım", ana sayfadaki düğmeler, iletişimdeki Yardım ve Lisans bağlantıları ve alt bilgi gider. Üst satır her
// sayfada tektir. Bırakılan ürün adı iki hâlde de derlemenin hiçbir dosyasında geçmez.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sureBitince } from "../../src/i18n/tr/cizelge/lisans";
import { maddeMetni } from "../../src/i18n/tr/cizelge/madde";
import {
  dahaSonra,
  isiDegil,
  siradaOlan,
  sozYok,
  uygunDegil,
} from "../../src/i18n/tr/cizelge/yapmaz";
import { ACIK_KLASOR, kapaliKlasor, metinDosyalari, tumDosyalar } from "../obur-hal";

const ESKI_AD = /derzaman/i;
const ASDERS_SAYFALARI = [
  "tr/index.html",
  "tr/iletisim/index.html",
  "tr/kunye/index.html",
  "tr/gizlilik/index.html",
  "tr/kvkk/index.html",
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

const bolum = (html: string, ad: string): string =>
  new RegExp(`<${ad}\\b[\\s\\S]*?</${ad}>`).exec(html)?.[0] ?? "";
/** Bir bölümdeki `aria-label`lı gezintilerin adları. */
const gezintiler = (html: string): string[] =>
  [...bolum(html, "header").matchAll(/<nav aria-label="([^"]*)"/g)].map((e) => e[1] ?? "");

describe("ürün kapalı", () => {
  it("hiçbir dosyada ürünün alt adresi geçmez (bağlantı, yapısal veri, sitemap, söz)", () => {
    const hepsi = dosyalar(false);
    expect(hepsi.map(([ad]) => ad)).toContain("sitemap.xml");
    const tasiyan = hepsi.filter(([, icerik]) =>
      /\/(tr|en|de)\/(cizelge\/[a-z]|rehber)|cizelge\.asders\.net/.test(icerik),
    );
    expect(tasiyan.map(([ad]) => ad)).toEqual([]);
  });

  it("ana sayfada ve ürün sayfasında durum bir kez ve haber bağlantısı; dosya ve uygulama bağlantısı yok (ADR 0021)", () => {
    for (const ad of ["tr/index.html", "tr/cizelge/index.html"]) {
      const ana = bolum(Object.fromEntries(dosyalar(false))[ad] ?? "", "main");
      expect(ana.match(/Henüz yayında değil\./g), ad).toHaveLength(1);
      expect(ana, ad).toContain('href="/tr/iletisim/?konu=haber"');
      expect(ana, ad).not.toMatch(/releases\/download|cizelge\.asders\.net|\.exe/i);
      if (ad === "tr/index.html") {
        expect(ana, ad).not.toMatch(/indirin|kurulum|7 gün|lisans|tarayıcıda aç/i);
      }
    }
  });

  it("genel sayfalarda sürüm numarası ve örtülü tarih yazmaz", () => {
    for (const [ad, icerik] of sayfalar(false)) {
      expect(icerik, ad).not.toMatch(/\d\.\d sürüm|7\.0|yakında/);
    }
  });
});

describe("ürün açık", () => {
  it("ASDers sayfalarından ürüne: ana sayfa, iletişim ve 404 içeriği; üst satırda Çizelge ve Yardım", () => {
    const sayfa = Object.fromEntries(sayfalar(true));
    const govde: Record<string, string[]> = {
      // Ürün slaytı ve sayfanın sonundaki çağrı.
      "tr/index.html": ["/tr/cizelge/", "/tr/cizelge/"],
      // Dönüş bağlantısı (gizli, betik açar), Lisans formu (konu seçilince) ve Yardım.
      "tr/iletisim/index.html": ["/tr/cizelge/", "/tr/cizelge/lisans/#yaz", "/tr/cizelge/yardim/"],
      "404.html": ["/tr/cizelge/"],
    };
    for (const ad of ASDERS_SAYFALARI) {
      expect(baglar(bolum(sayfa[ad] ?? "", "main")), ad).toEqual(govde[ad] ?? []);
      expect(baglar(bolum(sayfa[ad] ?? "", "header")), ad).toEqual([
        "/tr/cizelge/",
        "/tr/cizelge/yardim/",
      ]);
    }
  });

  const GEZINTI: Record<string, string> = { en: "Main navigation", de: "Hauptnavigation" };
  it("her sayfada tek gezinti satırı", () => {
    for (const [ad, icerik] of sayfalar(true).filter(([d]) => d !== "index.html")) {
      expect(gezintiler(icerik), ad).toEqual([GEZINTI[ad.slice(0, 2)] ?? "Ana gezinti"]);
    }
  });

  it("ana sayfada ara dönem sözleri basılmaz", () => {
    const ana = bolum(Object.fromEntries(dosyalar(true))["tr/index.html"] ?? "", "main");
    expect(ana).not.toMatch(/yakında|henüz yayında|haber isterseniz/);
  });

  it("sekme başlığı: ürün sayfaları '| ASDers Çizelge', rehber ve ASDers sayfaları '| ASDers'", () => {
    for (const [ad, icerik] of sayfalar(true).filter(([d]) => d !== "index.html")) {
      const baslik = /<title>([^<]*)<\/title>/.exec(icerik)?.[1] ?? "";
      const ek = /^(tr|en|de)\/cizelge\//.test(ad) ? " | ASDers Çizelge" : " | ASDers";
      expect(baslik.endsWith(ek), `${ad}: ${baslik}`).toBe(true);
    }
  });
});

describe("ürün ana sayfasından taşınan sözler yeni yerlerinde", () => {
  const yazi = (yol: string): string =>
    bolum(Object.fromEntries(sayfalar(true))[`tr/cizelge/${yol}index.html`] ?? "", "main")
      .replace(/<[^>]*>/g, "")
      .replace(/\s+/g, " ");

  it("neyi yapmaz: bütün maddeler Yardım'da; ürün sayfasında yazmaz (ADR 0021)", () => {
    const yardim = yazi("yardim/");
    const hepsi = [...uygunDegil, ...siradaOlan, ...dahaSonra, ...isiDegil, sozYok];
    expect(hepsi).toHaveLength(11);
    for (const m of hepsi) expect(yardim).toContain(maddeMetni(m));
    const ana = yazi("");
    expect(ana).not.toContain("e-Okul");
    // "Sırada olanlar" yol haritasına bağlıdır; çapa sayfada vardır (ADR 0026).
    const sayfa = Object.fromEntries(sayfalar(true));
    for (const [y, a] of [
      ["tr/cizelge/yardim", "tr/cizelge"],
      ["en/cizelge/help", "en/cizelge"],
      ["de/cizelge/hilfe", "de/cizelge"],
    ]) {
      expect(sayfa[`${y}/index.html`], y).toContain(`href="/${a}/#sirada"`);
      expect(sayfa[`${a}/index.html`], a).toContain('id="sirada"');
    }
  });

  it("deneme: 7 gün, kendi bilgilerin girildiği gün başlar; bitince kapananlar Lisans ve Yardım'da", () => {
    for (const yol of ["lisans/", "yardim/"]) {
      const sayfa = yazi(yol);
      expect(sayfa, yol).toMatch(
        /kendi bilgilerinizi girdiğiniz ya da dosyadan aldığınız ilk gün/i,
      );
      expect(sayfa, yol).toContain(sureBitince);
    }
    expect(sureBitince).toMatch(
      /Değiştirmek, dizdirmek, yazdırmak, PDF ya da Excel almak ve göndermek/,
    );
    // Ürün sayfasındaki deneme yanıtı da söyler (kapalı kutuda).
    expect(yazi("")).toContain(sureBitince);
  });

  it("kurumunuza göre, sizde kalır ve günü değişti sözleri Yardım ve Özellikler'de", () => {
    const yardim = yazi("yardim/");
    for (const soz of [
      "Haftalık sabit sınıf dersi veren kurs, dershane ve etüt merkezine uyar.",
      "40 öğretmen, 24 sınıf ve 864 ders saati",
      "Tarayıcının site verilerini silerseniz programınız da silinir; yedek alın.",
      "Her sınıfa ayrı ders süresi veremezsiniz",
      "Gelemediğiniz saatleri, başka kurumda ders verdikleriniz de içinde, kurumunuza bildirin.",
    ]) {
      expect(yardim).toContain(soz);
    }
    const ozellikler = yazi("ozellikler/");
    for (const soz of [
      "Öğretmenin sayfasında “Müsaitliği değiştir” deyip yeni kapalı günü ya da saati işaretleyin.",
      "Gelip gelemeyeceğini siz sorarsınız.",
      "yalnız onlara yenisini gönderebilirsiniz",
      "bir A4 kâğıda 1, 2 ya da 4 tane",
    ]) {
      expect(ozellikler).toContain(soz);
    }
  });
});

describe("iki hâlde de aynı olanlar", () => {
  it("dışarıdan verilmiş çapalar durur: sahne ve neyi yapmaz", () => {
    const sayfa = Object.fromEntries(sayfalar(true));
    for (const capa of ["ornek", "neyi-yapmaz"]) {
      expect(sayfa["tr/cizelge/index.html"], capa).toContain(`id="${capa}"`);
    }
    for (const capa of ["ornek", "urunler", "biz"]) {
      expect(sayfa["tr/index.html"], capa).toContain(`id="${capa}"`);
    }
  });

  it("ürün soruları ASDers formuna; 404 açıkken ürüne, kapalıyken Ürünler bölümüne gider", () => {
    for (const acik of [true, false]) {
      const sayfa = Object.fromEntries(dosyalar(acik));
      expect(sayfa["tr/iletisim/index.html"]).toContain(
        "ASDers Çizelge hakkında da buradan yazabilirsiniz.",
      );
      expect(sayfa["404.html"]).toMatch(
        acik
          ? /href="\/tr\/cizelge\/"[^>]*>[^<]*ürün sayfasına gidin\.<\/a>/
          : /href="\/tr\/#urunler"[^>]*>[^<]*Ürünler bölümüne bakın\.<\/a>/,
      );
    }
  });

  it("alt bilgide ürün sütunu: kapalıyken tanıtım sayfası, açıkken ürün sayfaları ve rehber", () => {
    const altBilgi = (acik: boolean) =>
      bolum(Object.fromEntries(dosyalar(acik))["tr/kunye/index.html"] ?? "", "footer");
    expect(baglar(altBilgi(false))).toEqual(["/tr/cizelge/"]);
    expect(baglar(altBilgi(true))).toEqual([
      "/tr/cizelge/ozellikler/",
      "/tr/cizelge/indir/",
      "/tr/cizelge/lisans/",
      "/tr/cizelge/yenilikler/",
      "/tr/cizelge/yardim/",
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

  // Bütün dosyalar taranamaz: indirme adresinin depo adı ve tasarım paketinin `as-mozaik` sınıfı gerçektir.
  it("programın eski adı hiçbir sayfanın okunan yazısında geçmez", () => {
    for (const acik of [true, false]) {
      for (const [ad, icerik] of sayfalar(acik)) {
        expect(gorunenler(icerik).join("\n"), `${ad}, açık: ${acik}`).not.toMatch(/mozaik/i);
      }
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
