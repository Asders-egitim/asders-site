// Yayına hazırlık denetimi (açık derleme, build/dist-acik): iki form gerçek anahtarla ve Worker'ın beklediği
// alanlarla çizilir, iletişim adresi görünür, simgeler ve paylaşım görseli yerindedir, ürün yapısal verisi
// yayıncıyı ASDers'e bağlar, ölçüm yoktur. Kapalı derlemede iletişim formu bugünkü alanlarıyla kalır.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { lisansAyristir } from "../../worker/core/lisans";
import { mesajAyristir } from "../../worker/core/mesaj";
import { ACIK_KLASOR, duzYazi, kapaliKlasor } from "../obur-hal";

const KOK = join(import.meta.dirname, "..", "..");
const site = JSON.parse(readFileSync(join(KOK, "site.config.json"), "utf8")) as { alanAdi: string };
const oku = (yol: string): string => duzYazi(readFileSync(join(ACIK_KLASOR, yol), "utf8"));
const sayfa = (yol: string): string => oku(join("tr", yol, "index.html"));
const eposta = `iletisim@${site.alanAdi}`;
const FORM_SAYFASI = { iletisim: "iletisim", lisans: "cizelge/lisans" } as const;

const ortamDosyasi = join(KOK, ".env.production");
const formAcik =
  existsSync(ortamDosyasi) &&
  /^PUBLIC_ILETISIM_FORMU=acik\s*$/m.test(readFileSync(ortamDosyasi, "utf8"));

const nitelik = (html: string, ad: string): string[] =>
  [...html.matchAll(new RegExp(`\\s${ad}="([^"]*)"`, "g"))].map((e) => e[1] ?? "");

/** Formdaki adlandırılmış denetimlerin adları. */
function alanAdlari(html: string): string[] {
  const form = /<form\b[\s\S]*?<\/form>/.exec(html)?.[0] ?? "";
  return [...form.matchAll(/<(?:input|select|textarea)\b[^>]*?\sname="([^"]+)"/g)].map(
    (e) => e[1] ?? "",
  );
}

/** Bir seçim alanının seçenek değerleri. */
function secenekler(html: string, ad: string): string[] {
  const secim =
    new RegExp(`<select[^>]*name="${ad}"[^>]*>([\\s\\S]*?)</select>`).exec(html)?.[1] ?? "";
  return [...secim.matchAll(/<option value(?:="([^"]*)")?/g)].map((e) => e[1] ?? "");
}

describe.runIf(formAcik)("formlar yayına hazır", () => {
  for (const [tur, yol] of Object.entries(FORM_SAYFASI)) {
    it(`${tur}: form ucu, gerçek Turnstile site anahtarı ve bütün sonuç iletileri`, () => {
      const html = sayfa(yol);
      expect(html).toContain('action="/api/iletisim"');
      const anahtarlar = nitelik(html, "data-sitekey");
      expect(anahtarlar).toHaveLength(1);
      expect(anahtarlar[0], "deneme ya da boş anahtar").toMatch(/^0x[\w-]{10,}$/);
      const kimlikler = nitelik(html, "id");
      for (const durum of ["gonderildi", "dogrulama-hatasi", "cok-fazla", "hata"]) {
        expect(kimlikler, durum).toContain(durum);
      }
    });
  }

  it("lisans formunun alanları Worker'ın okuduklarıyla aynı", () => {
    const beklenen = ["tur", "dil", ...Object.keys(lisansAyristir({}).alanlar), "website"];
    expect(alanAdlari(sayfa(FORM_SAYFASI.lisans)).sort()).toEqual(beklenen.sort());
  });

  it("iletişim formunun alanları ve seçenekleri Worker'ın tanıdıklarıyla aynı", () => {
    const html = sayfa(FORM_SAYFASI.iletisim);
    const beklenen = ["dil", ...Object.keys(mesajAyristir({}, true).alanlar), "website"];
    expect(alanAdlari(html).sort()).toEqual(beklenen.sort());
    const konular = secenekler(html, "konu");
    expect(konular).toEqual(["", "lisans", "uyar", "takildim", "cizelge", "tahta", "baska"]);
    for (const konu of konular.filter((k) => k !== "")) {
      expect(mesajAyristir({ konu }, true).alanlar.konu, konu).toBe(konu);
    }
    const yerler = secenekler(html, "nerede");
    expect(yerler).toHaveLength(7);
    for (const nerede of yerler.filter((y) => y !== "")) {
      const okunan = mesajAyristir({ konu: "takildim", nerede }, true).alanlar.nerede;
      expect(okunan, nerede).toBe(nerede);
    }
  });

  it("kapalı derlemede iletişim formunda konu ve ek sorular yok", () => {
    const html = duzYazi(
      readFileSync(join(kapaliKlasor(), "tr", "iletisim", "index.html"), "utf8"),
    );
    expect(alanAdlari(html).sort()).toEqual(
      ["adres", "ad", "dil", "kurum", "mesaj", "website"].sort(),
    );
  });

  it("Worker'ın her hata kodunun sayfada bir iletisi var", () => {
    const uzun = "x".repeat(6000);
    const kodlar = {
      lisans: [
        ...lisansAyristir({}).hatalar,
        ...lisansAyristir({ eposta: "x", telefon: "1", ogretmen: "x", mesaj: uzun }).hatalar,
      ],
      iletisim: [
        ...mesajAyristir({}, true).hatalar,
        ...mesajAyristir({ adres: "x", mesaj: uzun }, true).hatalar,
      ],
    };
    for (const [tur, liste] of Object.entries(kodlar)) {
      const kimlikler = nitelik(sayfa(FORM_SAYFASI[tur as keyof typeof FORM_SAYFASI]), "id");
      for (const kod of liste) expect(kimlikler, `${tur}: ${kod}`).toContain(`gecersiz-${kod}`);
    }
  });
});

describe("iletişim adresi (açık hâl)", () => {
  for (const yol of ["cizelge", "iletisim", "cizelge/lisans", "kunye", "gizlilik"]) {
    it(`/tr/${yol}/ sayfasında görünür`, () => {
      expect(sayfa(yol)).toContain(`href="mailto:${eposta}"`);
    });
  }
});

describe("simgeler, paylaşım görseli ve yapısal veri (açık hâl)", () => {
  it("sekme ve ana ekran simgeleri dosya olarak var ve bağlı", () => {
    const html = sayfa("cizelge");
    for (const dosya of ["favicon.ico", "favicon.svg", "favicon-48.png", "apple-touch-icon.png"]) {
      expect(html, dosya).toContain(`href="/${dosya}"`);
      expect(existsSync(join(ACIK_KLASOR, dosya)), dosya).toBe(true);
    }
    const bildirim = JSON.parse(oku("site.webmanifest")) as { icons: { src: string }[] };
    for (const s of bildirim.icons) {
      expect(existsSync(join(ACIK_KLASOR, s.src)), s.src).toBe(true);
    }
  });

  it("ürün sayfaları kendi paylaşım görselini ve tarifini taşır, öbürleri ASDers'inkini", () => {
    const gorsel = (yol: string) =>
      /<meta property="og:image" content="([^"]+)"/.exec(sayfa(yol))?.[1] ?? "";
    for (const yol of ["cizelge", "cizelge/lisans", "cizelge/yardim"]) {
      expect(gorsel(yol), yol).toContain("/_astro/og-cizelge.");
      expect(sayfa(yol)).toContain('og:image:alt" content="ASDers Çizelge yazısı,');
    }
    for (const yol of ["", "iletisim", "rehber"]) {
      expect(gorsel(yol), yol).toContain("/_astro/og.");
      expect(sayfa(yol)).toContain('og:image:alt" content="ASDers yazısı,');
    }
    expect(
      existsSync(join(ACIK_KLASOR, gorsel("cizelge").replace(`https://${site.alanAdi}`, ""))),
    ).toBe(true);
  });

  it("ürün ana sayfası programı tarif eder, yayıncıyı ASDers'e bağlar; fiyat ve puan yazmaz", () => {
    const veri = (yol: string) =>
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(sayfa(yol))?.[1] ?? "";
    const urun = JSON.parse(veri("cizelge")) as {
      "@graph": { "@type": string; publisher?: unknown; isPartOf?: { name: string } }[];
    };
    expect(urun["@graph"].map((d) => d["@type"])).toEqual(["WebPage", "SoftwareApplication"]);
    expect(urun["@graph"][0]?.isPartOf?.name).toBe("ASDers");
    expect(urun["@graph"][1]?.publisher).toEqual({ "@id": `https://${site.alanAdi}/#kurum` });
    expect(veri("cizelge")).not.toMatch(/offers|price|aggregateRating|review/i);
    const ana = JSON.parse(veri("")) as { "@graph": { "@type": string; "@id"?: string }[] };
    expect(ana["@graph"].map((d) => d["@type"])).toEqual(["WebSite", "Organization"]);
    expect(ana["@graph"][1]?.["@id"]).toBe(`https://${site.alanAdi}/#kurum`);
  });

  it("değişmeyen varlıklar için uzun önbellek başlığı yayımlanır", () => {
    expect(oku("_headers")).toMatch(/\/_astro\/\*\n\s+Cache-Control: .*immutable/);
  });
});

describe("ölçüm yok", () => {
  it("hiçbir sayfa ya da betik ziyaret sayacı yüklemez", () => {
    for (const klasor of [kapaliKlasor(), ACIK_KLASOR]) {
      const dosyalar = readdirSync(klasor, { recursive: true, encoding: "utf8" }).filter((d) =>
        /\.(html|js)$/.test(d),
      );
      expect(dosyalar.length).toBeGreaterThan(0);
      // Uygulamadaki sayaç da kalktı: ne betiği yüklenir ne de sayfalarda anlatılır.
      for (const d of dosyalar)
        expect(duzYazi(readFileSync(join(klasor, d), "utf8")), d).not.toMatch(
          /cloudflareinsights|beacon\.min\.js|Web Analytics|ziyaret sayım|ziyaretleri [^.<]*sayar/,
        );
    }
  });
});
