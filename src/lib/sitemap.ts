// Saf sitemap üretimi: hangi sayfaların haritaya gireceğini ve XML'i belirler. G/Ç yok (git tarihi
// dışarıdan verilir); noindex sayfalar haritaya HİÇ girmez (dist testi her iki yönü de denetler).
import { type Dil, sayfaDilleri } from "./adres";
import { type Alternatif, alternatifler, sayfaUrl } from "./seo";

/** Haritaya girmeyen (noindex) marka sayfaları (lib/adres.ts). Ürün sayfalarının hepsi dizine girer. */
export const NOINDEX_SAYFALAR: readonly string[] = ["kunye/", "gizlilik/", "kvkk/", "tarz/"];

export interface HaritaGirdisi {
  /** Dil önekinden sonraki yol ("" ya da "iletisim/"). */
  yol: string;
  /** Sayfanın var olduğu diller. */
  diller: readonly Dil[];
  /** lastmod için bakılacak git yolları; `{dil}` dil koduyla değişir. */
  gitYollari: readonly string[];
}

/** `src/pages` dışındaki bir ürün sayfası (yol tablosu src/urun/yollar.ts). */
export interface UrunSayfasi {
  /** Dil önekinden sonraki yol ("cizelge/ozellikler/"). */
  yol: string;
  /** Kaynak dosya (depo köküne göre). */
  dosya: string;
  /** lastmod için sayfanın dosyasından başka bakılacak kaynaklar. */
  kaynaklar?: readonly string[];
}

export interface DosyaAnahtarlari {
  /** Marka sayfalarının kimlikleri (lib/adres.ts `MARKA_SAYFALARI`). */
  marka: readonly string[];
  /** `src/pages` dışındaki ürün sayfaları (src/urun/yollar.ts); kapalı derlemede boş. */
  urun: readonly UrunSayfasi[];
  /** Rehber yazıları, import.meta.glob("../content/blog/<dil>/*.md") anahtarları; kapalı derlemede boş. */
  blog: readonly string[];
  /** Ürün sayfalarının yayımlandığı diller. */
  urunDilleri: readonly Dil[];
}

/** Sayfanın dosyası, sözleri ve parçaları: biri değişince öbür sayfaların tarihi oynamaz. */
const SAYFA_KAYNAKLARI: Readonly<Record<string, readonly string[]>> = {
  "": ["src/pages/[dil]/index.astro", "src/i18n/{dil}/ana.ts", "src/components/ana"],
  "cizelge/": [
    "src/sayfalar/cizelge.astro",
    "src/i18n/{dil}/cizelge/ana.ts",
    "src/components/cizelge/ana",
    "src/assets/cihaz",
  ],
  "iletisim/": ["src/sayfalar/iletisim.astro", "src/i18n/{dil}/iletisim.ts"],
};

function markaGirdileri({ marka, urunDilleri }: DosyaAnahtarlari): HaritaGirdisi[] {
  return marka
    .filter((yol) => !NOINDEX_SAYFALAR.includes(yol))
    .map((yol) => ({
      yol,
      diller: sayfaDilleri(yol, urunDilleri),
      gitYollari: SAYFA_KAYNAKLARI[yol] ?? ["src/i18n"],
    }));
}

function urunGirdileri(anahtarlar: DosyaAnahtarlari): HaritaGirdisi[] {
  return anahtarlar.urun.map((s) => ({
    yol: s.yol,
    diller: sayfaDilleri(s.yol, anahtarlar.urunDilleri),
    gitYollari: [s.dosya, "src/i18n/{dil}/cizelge", ...(s.kaynaklar ?? [])],
  }));
}

function yaziGirdileri(anahtarlar: DosyaAnahtarlari): HaritaGirdisi[] {
  const yazilar = new Map<string, Dil[]>();
  for (const anahtar of anahtarlar.blog) {
    const eslesme = /\/blog\/([^/]+)\/([^/]+)\.md$/.exec(anahtar);
    if (!eslesme?.[1] || !eslesme[2]) continue;
    yazilar.set(eslesme[2], [...(yazilar.get(eslesme[2]) ?? []), eslesme[1] as Dil]);
  }
  return [...yazilar].sort().map(([slug, diller]) => ({
    yol: `rehber/${slug}/`,
    diller: [...diller].sort(),
    gitYollari: [`src/content/blog/{dil}/${slug}.md`],
  }));
}

/** Sayfa, ürün ve rehber yazısı dosyalarından harita girdilerini çıkarır (noindex sayfalar elenir). */
export function haritaGirdileri(anahtarlar: DosyaAnahtarlari): HaritaGirdisi[] {
  const sabit = [...markaGirdileri(anahtarlar), ...urunGirdileri(anahtarlar)];
  return [...sabit.sort((a, b) => a.yol.localeCompare(b.yol)), ...yaziGirdileri(anahtarlar)];
}

export interface UrlKaydi {
  loc: string;
  lastmod?: string;
  alternatifler: Alternatif[];
}

export interface KayitAyari {
  kok: string;
  /** Verilen git yolları için son değişiklik günü; tarihçe yoksa undefined döner (lastmod yazılmaz). */
  lastmod: (gitYollari: string[]) => string | undefined;
}

/** Her (girdi, dil) çifti için bir URL kaydı. */
export function urlKayitlari(girdiler: readonly HaritaGirdisi[], ayar: KayitAyari): UrlKaydi[] {
  return girdiler.flatMap((g) =>
    g.diller.map((dil) => {
      const gun = ayar.lastmod(g.gitYollari.map((y) => y.replace("{dil}", dil)));
      const kayit: UrlKaydi = {
        loc: sayfaUrl({ kok: ayar.kok, dil, yol: g.yol }),
        alternatifler: alternatifler({
          kok: ayar.kok,
          diller: g.diller,
          yol: g.yol,
        }),
      };
      return gun === undefined ? kayit : { ...kayit, lastmod: gun };
    }),
  );
}

const XML_KACIS: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function xmlKacis(metin: string): string {
  return metin.replace(/[&<>"']/g, (c) => XML_KACIS[c] ?? c);
}

function urlXml(k: UrlKaydi): string {
  const satirlar = [`    <loc>${xmlKacis(k.loc)}</loc>`];
  if (k.lastmod !== undefined) satirlar.push(`    <lastmod>${k.lastmod}</lastmod>`);
  for (const a of k.alternatifler) {
    satirlar.push(
      `    <xhtml:link rel="alternate" hreflang="${xmlKacis(a.hreflang)}" href="${xmlKacis(a.href)}"/>`,
    );
  }
  return `  <url>\n${satirlar.join("\n")}\n  </url>`;
}

/** sitemap.xml gövdesi (hreflang karşılıklarıyla). */
export function sitemapXml(kayitlar: readonly UrlKaydi[]): string {
  const govde = kayitlar.map(urlXml).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${govde}\n</urlset>\n`;
}
