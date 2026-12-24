// SEO denetimi: derlenmiş sitenin her sayfasını iki hâlde de inceler (kapalı: dist/; açık: build/dist-acik ve
// sürüm bilgisi dolu prova build/dist-prova).
// Eşikler .kapi-esikler.toml'dan (kaynak: ortak/esikler.toml) okunur; elle yazılmış sayı yoktur.
// Derleme: `npm run build`.
// Kapsam: canonical, hreflang (+ x-default), title/description sınırı, OG/Twitter, geçerli JSON-LD (application/ld+json),
// noindex sayfaların sitemap'te olmaması, sitemap lastmod, robots.txt ve satır içi script/stil yokluğu.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ACIK_KLASOR, duzYazi, kapaliKlasor, PROVA_KLASOR } from "../obur-hal";

const KOK = join(import.meta.dirname, "..", "..");
const site = JSON.parse(readFileSync(join(KOK, "site.config.json"), "utf8")) as {
  alanAdi: string;
  anaDil: string;
  diller: string[];
};
const ORIGIN = `https://${site.alanAdi}`;

/** Marka sayfalarının dildeki adresleri: dizine girenler ve girmeyenler. */
const MARKA = {
  tr: { acik: ["", "iletisim/"], kapali: ["kunye/", "gizlilik/", "tarz/"] },
  en: { acik: ["", "contact/"], kapali: ["legal-notice/", "privacy/"] },
  de: { acik: ["", "kontakt/"], kapali: ["impressum/", "datenschutz/"] },
};
/** Bugün yalnız Türkçe olanlar (site.config.json `cizelgeDilleri`). */
const URUN = /^tr\/(cizelge|rehber)\//;

function esik(anahtar: string): number {
  const metin = readFileSync(join(KOK, ".kapi-esikler.toml"), "utf8");
  const eslesme = new RegExp(`^${anahtar}\\s*=\\s*(\\d+)\\s*$`, "m").exec(metin);
  if (!eslesme?.[1]) throw new Error(`.kapi-esikler.toml içinde ${anahtar} yok`);
  return Number(eslesme[1]);
}

function dosyalar(dizin: string, uzanti: string): string[] {
  return readdirSync(dizin).flatMap((ad) => {
    const yol = join(dizin, ad);
    if (statSync(yol).isDirectory()) return dosyalar(yol, uzanti);
    return yol.endsWith(uzanti) ? [yol] : [];
  });
}

const kacis = (m: string): string =>
  m
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&");

/** Verilen etiketin her örneği için öznitelik haritası. */
function etiketler(html: string, ad: string): Record<string, string>[] {
  return [...html.matchAll(new RegExp(`<${ad}\\b([^>]*)>`, "gi"))].map((e) => {
    const oznitelikler: Record<string, string> = {};
    for (const o of (e[1] ?? "").matchAll(/([\w:-]+)="([^"]*)"/g)) {
      oznitelikler[(o[1] ?? "").toLowerCase()] = kacis(o[2] ?? "");
    }
    return oznitelikler;
  });
}

const meta = (html: string, anahtar: "name" | "property", deger: string): string | undefined =>
  etiketler(html, "meta").find((m) => m[anahtar] === deger)?.content;
/** hreflang bağlantıları, sayfadaki sırayla. */
const karsiliklar = (html: string) =>
  etiketler(html, "link").filter((l) => l.rel === "alternate" && l.hreflang);
const OG_YEREL: Record<string, string> = { tr: "tr_TR", en: "en_GB", de: "de_DE" };
const noindex = (html: string): boolean => (meta(html, "name", "robots") ?? "").includes("noindex");
const baslik = (html: string): string | undefined =>
  /<title>([^<]*)<\/title>/i.exec(html)?.[1] === undefined
    ? undefined
    : kacis(/<title>([^<]*)<\/title>/i.exec(html)?.[1] ?? "");
const okuHtml = (dosya: string): string => duzYazi(readFileSync(dosya, "utf8"));

/** Bir derleme klasörünün sayfaları, dizine girenler ve site haritası. */
function oku(DIST: string) {
  const sayfalar = existsSync(DIST) ? dosyalar(DIST, ".html") : [];
  const sitemap = existsSync(join(DIST, "sitemap.xml"))
    ? readFileSync(join(DIST, "sitemap.xml"), "utf8")
    : "";
  return {
    sayfalar,
    indekslenen: sayfalar.filter((d) => !noindex(okuHtml(d))),
    noindexSayfalar: sayfalar.filter((d) => noindex(okuHtml(d))),
    sitemap,
    sitemapKonumlari: [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? ""),
    yolu: (dosya: string): string =>
      dosya
        .slice(DIST.length + 1)
        .replaceAll("\\", "/")
        .replace(/index\.html$/, "")
        .replace(/\.html$/, ""),
  };
}

for (const [hal, klasor] of [
  ["kapalı", kapaliKlasor()],
  ["açık", ACIK_KLASOR],
  ["prova", PROVA_KLASOR],
] as const) {
  describe(hal, () => denetle(klasor));
}

function denetle(DIST: string) {
  const { sayfalar, indekslenen, noindexSayfalar, sitemap, sitemapKonumlari, yolu } = oku(DIST);

  describe("dist/ derlemesi", () => {
    it("derleme çıktısı var (önce `npm run build`)", () => {
      expect(existsSync(DIST), `${DIST} yok: önce npm run build`).toBe(true);
      expect(sayfalar.length).toBeGreaterThan(0);
    });

    it("her dil için ana sayfa ve iletişim dizinlenir; Künye, Gizlilik ve Tarz noindex", () => {
      for (const [dil, { acik, kapali }] of Object.entries(MARKA)) {
        for (const yol of acik) {
          expect(indekslenen.map(yolu), `${dil}/${yol} yok ya da noindex`).toContain(
            `${dil}/${yol}`,
          );
        }
        for (const yol of kapali) {
          expect(noindexSayfalar.map(yolu), `${dil}/${yol} noindex değil`).toContain(
            `${dil}/${yol}`,
          );
        }
      }
    });
  });

  describe("indekslenen sayfalar", () => {
    for (const dosya of indekslenen.filter((d) => yolu(d) !== "")) {
      const ad = yolu(dosya);
      const html = okuHtml(dosya);

      it(`${ad}: html lang, title ve description sınırları`, () => {
        expect(html, "html lang yok").toMatch(/<html[^>]+lang="[a-z]{2}"/i);
        const b = baslik(html);
        expect(b, "title yok").toBeTruthy();
        expect(b?.length ?? 0, "title çok uzun").toBeLessThanOrEqual(esik("seo_title"));
        const a = meta(html, "name", "description");
        expect(a, "meta description yok ya da boş").toBeTruthy();
        expect(a?.length ?? 0, "description çok uzun").toBeLessThanOrEqual(esik("seo_aciklama"));
      });

      it(`${ad}: canonical kendi adresi; hreflang sayfanın dilleri + x-default`, () => {
        const kanonik = etiketler(html, "link").find((l) => l.rel === "canonical")?.href;
        expect(kanonik, "canonical yok").toBe(`${ORIGIN}/${ad}`);
        const alt = karsiliklar(html);
        const diller = URUN.test(ad) ? ["tr"] : site.diller;
        expect(alt.map((l) => l.hreflang)).toEqual([...diller, "x-default"]);
        const ingilizce = alt.find((l) => l.hreflang === "en")?.href ?? kanonik;
        const ana = /^[a-z]{2}\/$/.test(ad);
        expect(alt.at(-1)?.href, "x-default: ana sayfada kök, öbürlerinde İngilizcesi").toBe(
          ana ? `${ORIGIN}/` : ingilizce,
        );
        expect(meta(html, "property", "og:locale")).toBe(OG_YEREL[ad.slice(0, 2)]);
      });

      it(`${ad}: Open Graph, Twitter ve og:image dosyası`, () => {
        for (const p of ["og:title", "og:description", "og:image", "og:url"]) {
          expect(meta(html, "property", p), `${p} yok`).toBeTruthy();
        }
        expect(meta(html, "name", "twitter:card"), "twitter:card yok").toBeTruthy();
        const resim = meta(html, "property", "og:image") ?? "";
        expect(resim.startsWith(`${ORIGIN}/`), `og:image mutlak değil: ${resim}`).toBe(true);
        expect(
          existsSync(join(DIST, resim.replace(`${ORIGIN}/`, ""))),
          `og:image dosyası yok: ${resim}`,
        ).toBe(true);
      });

      it(`${ad}: JSON-LD geçerli JSON ve schema.org bağlamı taşır`, () => {
        const bloklar = [
          ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
        ];
        expect(bloklar.length, "JSON-LD yok").toBeGreaterThan(0);
        for (const b of bloklar) {
          const veri = JSON.parse(b[1] ?? "") as Record<string, unknown>;
          expect(veri["@context"]).toBe("https://schema.org");
          expect(veri["@type"] ?? veri["@graph"]).toBeTruthy();
        }
      });
    }
  });

  it("hreflang karşılıklıdır: hedef var, o dilde ve aynı listeyi taşır (dizine girmeyen sayfalarda da)", () => {
    const ciftler = (html: string) => karsiliklar(html).map((l) => `${l.hreflang} ${l.href}`);
    let sayi = 0;
    for (const dosya of sayfalar) {
      const html = okuHtml(dosya);
      // x-default dillerden birinin adresi ya da dili seçen köktür.
      for (const l of karsiliklar(html).filter((k) => k.hreflang !== "x-default")) {
        const hedef = join(DIST, (l.href ?? "").replace(`${ORIGIN}/`, ""), "index.html");
        expect(existsSync(hedef), `hreflang hedefi yok: ${l.href}`).toBe(true);
        const karsi = okuHtml(hedef);
        expect(karsi, l.href).toContain(`<html lang="${l.hreflang}"`);
        expect(ciftler(karsi), l.href).toEqual(ciftler(html));
        sayi += 1;
      }
    }
    expect(sayi).toBeGreaterThanOrEqual(4 * 3 * 3);
  });

  describe("sitemap.xml ve robots.txt", () => {
    it("noindex sayfa sitemap'te yok", () => {
      for (const dosya of noindexSayfalar) {
        const adres = `${ORIGIN}/${yolu(dosya)}`;
        expect(sitemapKonumlari, `noindex sayfa sitemap'te: ${adres}`).not.toContain(adres);
      }
    });

    it("her indekslenen sayfa sitemap'te; her sitemap adresi var olan, dizinlenen bir sayfa", () => {
      const beklenen = indekslenen
        .map(yolu)
        .filter((y) => y !== "")
        .map((y) => `${ORIGIN}/${y}`);
      expect([...sitemapKonumlari].sort()).toEqual(beklenen.sort());
    });

    it("lastmod git tarihinden: tarihçe varsa YYYY-MM-DD, yoksa hiç yazılmaz", () => {
      let gun = "";
      try {
        gun = execFileSync("git", ["log", "-1", "--format=%cs", "--", "src/i18n"], {
          cwd: KOK,
          encoding: "utf8",
          stdio: ["ignore", "pipe", "ignore"],
        }).trim();
      } catch {
        gun = "";
      }
      const lastmodlar = [...sitemap.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)].map(
        (m) => m[1] ?? "",
      );
      for (const l of lastmodlar) expect(l).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (gun === "") expect(lastmodlar, "tarihçe yokken lastmod yazılmış").toEqual([]);
      else expect(lastmodlar.length, "tarihçe var ama lastmod yok").toBeGreaterThan(0);
    });

    it("robots.txt var, sitemap'i bildirir ve siteyi kapatmaz", () => {
      const yol = join(DIST, "robots.txt");
      expect(existsSync(yol), "robots.txt yok").toBe(true);
      const metin = readFileSync(yol, "utf8");
      expect(metin).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
      expect(metin).not.toMatch(/^Disallow:\s*\/\s*$/m);
    });
  });

  describe("yazım", () => {
    it("görünen metinde tek kesme biçimi: eğik ’ (harfler arasında düz kesme yok)", () => {
      for (const dosya of sayfalar) {
        expect(kacis(okuHtml(dosya)), yolu(dosya)).not.toMatch(/(?<=[\p{L}\p{N}])'(?=\p{L})|‘/u);
      }
    });
  });

  describe("yer tutucu", () => {
    it("hiçbir sayfada ‹...› yer tutucusu görünmez", () => {
      for (const dosya of sayfalar) expect(okuHtml(dosya), yolu(dosya)).not.toContain("‹");
    });
  });

  // Deneme anahtarıyla yayımlanan formda her gönderim canlıda reddedilir.
  describe("iletişim formu yayına hazır", () => {
    const ortam = join(KOK, ".env.production");
    const acik = existsSync(ortam) && /^PUBLIC_ILETISIM_FORMU=acik\s*$/m.test(okuHtml(ortam));

    it.runIf(acik)(
      "form açıkken iletişim sayfasında form ve gerçek Turnstile site anahtarı var",
      () => {
        const html = okuHtml(join(DIST, site.anaDil, "iletisim", "index.html"));
        expect(etiketler(html, "form")[0]?.action).toBe("/api/iletisim");
        const anahtarlar = etiketler(html, "div").flatMap((d) => d["data-sitekey"] ?? []);
        expect(anahtarlar).toHaveLength(1);
        expect(anahtarlar[0], "deneme ya da boş anahtar").toMatch(/^0x[\w-]{10,}$/);
      },
    );

    it("e-posta ana sayfada, iletişimde ve künyede görünür", () => {
      for (const yol of ["", "iletisim", "kunye"]) {
        const html = okuHtml(join(DIST, site.anaDil, yol, "index.html"));
        expect(html, yol).toContain(`href="mailto:iletisim@${site.alanAdi}"`);
      }
    });
  });

  describe("CSP uyumu: satır içi çalıştırılabilir içerik yok", () => {
    for (const dosya of sayfalar) {
      it(`${dosya.slice(DIST.length + 1)}: satır içi script, stil, olay işleyicisi ve data: URL yok`, () => {
        const html = okuHtml(dosya);
        for (const s of html.matchAll(/<script\b([^>]*)>/gi)) {
          const oz = s[1] ?? "";
          const veriBlogu = /type="application\/ld\+json"/.test(oz);
          expect(veriBlogu || /\bsrc="/.test(oz), `satır içi script: <script${oz}>`).toBe(true);
        }
        expect(html, "satır içi <style>").not.toMatch(/<style\b/i);
        expect(html, "style özniteliği").not.toMatch(/\sstyle="/i);
        expect(html, "olay işleyicisi özniteliği").not.toMatch(/\son[a-z]+="/i);
        expect(html, "javascript: URL").not.toMatch(/javascript:/i);
        expect(html, "data: URL").not.toMatch(/(src|href)="data:/i);
      });
    }
  });
}
