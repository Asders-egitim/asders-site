// İngilizce ve Almanca sözlerin kuralları (ADR 0017): anahtarlar Türkçesiyle aynı, Türkçe söz sızmaz, yasak söz yok,
// yazım o dilinkidir.
import { describe, expect, it } from "vitest";
import { ceviri } from "./index";

type Agac = [yol: string, soz: string][];

function sozler(deger: unknown, yol = ""): Agac {
  if (typeof deger === "string") return [[yol, deger]];
  return Object.entries(deger as object).flatMap(([ad, d]) => sozler(d, `${yol}.${ad}`));
}

const tr = sozler(ceviri("tr"));
/** Üç dilde aynı kalan adlar. */
const AYNI = [
  "ASDers",
  "Tablet",
  "PDF",
  "WhatsApp",
  "Adem Semiz",
  "Alparslan Semiz",
  "ASDers Çizelge",
];
const yerTutucular = (soz: string) => (soz.match(/\{\w+\}/g) ?? []).sort();

const KURAL = {
  en: {
    yasak:
      /\b(free|gratis|no cost|discount|price|GDPR|WCAG|DSGVO)\b|[—€£]|\b(color|center|license|organiz\w+|e-mail)\b/i,
    tirnak: /[„"]|'/,
    turkce: /[çğıİöşüÇĞÖŞÜ]/,
  },
  de: {
    yasak:
      /kostenlos|kostenfrei|gratis|umsonst|rabatt|preis|DSGVO|GDPR|WCAG|TMG|DDG|[—€]|\b(du|dein\w*|dich|dir)\b/i,
    tirnak: /[”"]|'/,
    turkce: /[çğıİşÇĞŞ]/,
  },
} as const;

describe.each(["en", "de"] as const)("%s sözleri", (dil) => {
  const agac = sozler(ceviri(dil));
  const kural = KURAL[dil];

  it("anahtarlar ve yer tutucular Türkçesiyle aynı; boş söz yok", () => {
    expect(agac.map(([yol]) => yol).sort()).toEqual(tr.map(([yol]) => yol).sort());
    const trSoz = new Map(tr);
    for (const [yol, soz] of agac) {
      expect(soz.trim(), yol).not.toBe("");
      expect(yerTutucular(soz), yol).toEqual(yerTutucular(trSoz.get(yol) ?? ""));
    }
  });

  it("Türkçe söz sızmaz: ürün ve kişi adlarından başka Türkçe harf ve çevrilmemiş söz yok", () => {
    const trSoz = new Map(tr);
    for (const [yol, soz] of agac) {
      expect(soz.replace(/Çizelge|Türkiye|Ayşe Uçar/g, ""), yol).not.toMatch(kural.turkce);
      if (/\.yol$|dilAdi/.test(yol) && !yol.includes("serit")) continue;
      if (!AYNI.includes(soz) && !(dil === "de" && soz === "Telefon")) {
        expect(soz, yol).not.toBe(trSoz.get(yol));
      }
    }
  });

  it("yasak söz, başka dilin tırnağı ve 25 sözcüğü geçen cümle yok", () => {
    for (const [yol, soz] of agac) {
      expect(soz, yol).not.toMatch(kural.yasak);
      expect(soz, yol).not.toMatch(kural.tirnak);
      for (const cumle of soz.split(/(?<=[.?!:;])\s+/)) {
        expect(cumle.split(/\s+/).length, cumle).toBeLessThanOrEqual(25);
      }
    }
  });

  it("ürün henüz yayında değil; uygunluk ya da yanıt dili sözü verilmez", () => {
    // Uygulamanın dillerini sayan cümle uygunluk ya da yanıt dili sözü değildir.
    const metin = agac
      .map(([, soz]) => soz)
      .join("\n")
      .replace(
        /Turkish, English, German, Spanish and French|Türkisch, Englisch, Deutsch, Spanisch und Französisch/g,
        "",
      );
    expect(ceviri(dil).ana.urunler.kapali).toMatch(/not available yet|noch nicht veröffentlicht/i);
    expect(metin).not.toMatch(/in (English|German|Turkish)\b|auf (Deutsch|Englisch|Türkisch)\b/i);
    expect(metin).not.toMatch(/\b(UK|British|German|Germany)\b|Deutschland|Bundesland|deutsche/);
  });
});

it("Almancada öğretmen “Lehrkraft”tır; “Lehrer” yalnız kurucu için geçer (Biz kimiz)", () => {
  const gecen = sozler(ceviri("de")).filter(([, soz]) => /\bLehrer/.test(soz));
  expect(gecen.map(([yol]) => yol)).toEqual([".ana.biz.soz", ".ana.biz.kurucular.0.gorev"]);
});
