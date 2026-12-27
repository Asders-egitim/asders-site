// Ürün sayfalarının İngilizce ve Almanca sözleri (ADR 0018): aynı anahtarlar, çapalar ve sayılar; tırnak içindeki her ad
// uygulamanın o dildeki sözü (anlık görüntü tests/veri/arayuz-adlari.json); Türkçe söz ve yasak söz yok.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { urunSozleri } from "./index";
import { maddeMetni } from "./tr/cizelge/madde";

type Agac = [yol: string, soz: string][];

function sozler(deger: unknown, yol = ""): Agac {
  if (typeof deger === "string") return [[yol, deger]];
  if (!deger || typeof deger !== "object") return [];
  return Object.entries(deger).flatMap(([ad, d]) => sozler(d, `${yol}.${ad}`));
}

/** Türkçesiyle bire bir eşlenmeyenler: arama sözleri, dile özgü not, düşen rehber bağlantıları ve başka türlü bölünen yanıt. */
const SERBEST = /\.ara$|\.dilNotu$|\.(baglanti|ek)\.|\.yanit\.\d+$/;
const tr = sozler(urunSozleri("tr"));
const trSoz = new Map(tr);
const yerTutucular = (soz: string) => (soz.match(/\{\w+\}/g) ?? []).sort();
/** Örnek sınıfın adı öbür dillerde "12-A"dır (Türkçede "Mezun A"). */
const sayilar = (soz: string) => [...new Set(soz.replace(/12-A/g, "").match(/\d+/g) ?? [])].sort();
const sozcuk = (dil: string, metin: string) =>
  [...new Intl.Segmenter(dil, { granularity: "word" }).segment(metin)].filter((s) => s.isWordLike)
    .length;

const { adlar } = JSON.parse(readFileSync("tests/veri/arayuz-adlari.json", "utf8")) as {
  adlar: Record<string, [en: string, de: string]>;
};

/** Uygulamanın değil: dosya ve klasör adları, Windows ile tarayıcının sözleri, sitenin kendi düğme ve bölümleri, örnek cümle. */
const ORTAK_DIS = [
  ...[
    "ASDers-Cizelge.exe",
    "ASDers-Cizelge.html",
    "ASDers-Cizelge-Kurulum.exe",
    "ders-programi-tumu.json",
  ],
  ...["Ders Programı", "lisans", "PDF", "WhatsApp", "!", "?"],
];

const KURAL = {
  en: {
    tirnak: /“([^”]+)”/g,
    yabanciTirnak: /[„"]|'/,
    turkce: /[çğıİöşüÇĞÖŞÜ]/,
    yasak:
      /\b(free of charge|for free|free (trial|of|to)|gratis|no cost|discount|GDPR|WCAG|DSGVO|KVKK|UK|British|Germany|England)\b|[—€£$]|\b(color|center|license|organiz\w+)\b/i,
    dis: [
      ...["More info", "Run anyway", "Windows protected your PC", "Save as PDF", "Downloads"],
      ...["Open in browser", "Download for Windows", "For IT staff", "Light mode", "Dark mode"],
      ...["I would rather not have this period", "I got stuck using ASDers Çizelge"],
      "Timetabling for schools and tutoring centres",
    ],
  },
  de: {
    tirnak: /„([^“]+)“/g,
    yabanciTirnak: /[”"]|'/,
    turkce: /[çğıİşÇĞŞ]/,
    yasak:
      /kostenlos|kostenfrei|gratis|umsonst|rabatt|DSGVO|GDPR|WCAG|KVKK|[—€$]|\b(TMG|DDG)\b|\b(du|dein(?:e[mnrs]?)?|dich|dir)\b|Deutschland|Bundesland|\bLehrer(?!, auch in der Schulverwaltung)/i,
    dis: [
      ...["Weitere Informationen", "Trotzdem ausführen", "Als PDF speichern", "Downloads"],
      ...["Der Computer wurde durch Windows geschützt", "Im Browser öffnen", "Für die IT"],
      ...["Für Windows herunterladen", "Herunterladen", "Hell", "Dunkel"],
      ...["Diese Stunde lieber nicht", "Ich komme mit ASDers Çizelge nicht weiter"],
      "Stundenpläne für Schulen und Nachhilfeinstitute",
    ],
  },
} as const;

/** Türkçe harf taşıyan izinli adlar: ürün, klasör ve görüntülerdeki kişiler. */
const ADLAR =
  /Çizelge|Türkiye|Ders Programı|Avcı|Uçar|Koç|Ünal|Işık|Ayşe Yılmaz|Ayşe|Kemal Acar|MÜ/g;

const duz = (ad: string) => ad.replace(/[….?]+$/, "");

describe.each(["en", "de"] as const)("%s ürün sözleri", (dil) => {
  const urun = urunSozleri(dil);
  const agac = sozler(urun);
  const kural = KURAL[dil];
  const gorunen = agac.filter(([yol]) => !yol.endsWith(".ara"));

  it("anahtarlar, çapalar ve yer tutucular Türkçesiyle aynı; boş söz yok", () => {
    const sabit = (a: Agac) => a.map(([yol]) => yol).filter((yol) => !SERBEST.test(yol));
    expect(sabit(agac).sort()).toEqual(sabit(tr).sort());
    for (const [yol, soz] of agac) {
      expect(soz.trim(), yol).not.toBe("");
      if (SERBEST.test(yol)) continue;
      expect(yerTutucular(soz), yol).toEqual(yerTutucular(trSoz.get(yol) ?? ""));
      if (/\.(kimlik|gorsel|ad|cerceve|surum)$/.test(yol) && /^[a-z\d.-]+$/.test(soz)) {
        expect(soz, yol).toBe(trSoz.get(yol));
      }
    }
  });

  it("sayılar Türkçesiyle aynı: gün, sınır, sürüm ve ölçüler sapmaz", () => {
    const sapan = agac.filter(
      ([yol, soz]) =>
        !SERBEST.test(yol) && `${sayilar(soz)}` !== `${sayilar(trSoz.get(yol) ?? "")}`,
    );
    expect(sapan.map(([yol, soz]) => [yol, soz, trSoz.get(yol)])).toEqual([]);
  });

  it("tırnak içindeki her ad uygulamanın bu dildeki sözü ya da bilinen bir dış söz", () => {
    const sira = dil === "en" ? 0 : 1;
    const izinli = new Set(
      [...Object.values(adlar).map((a) => a[sira]), ...ORTAK_DIS, ...kural.dis].map(duz),
    );
    const yabanci = gorunen.flatMap(([yol, soz]) =>
      [...soz.matchAll(kural.tirnak)]
        .map((e) => e[1] ?? "")
        .filter((ad) => !izinli.has(duz(ad)))
        .map((ad) => `${yol}: ${ad}`),
    );
    expect(yabanci).toEqual([]);
  });

  it("Türkçe söz sızmaz; yasak söz ve başka dilin tırnağı yok", () => {
    for (const [yol, soz] of agac) {
      expect(soz.replace(ADLAR, ""), yol).not.toMatch(kural.turkce);
      if (yol.endsWith(".ara")) continue;
      expect(soz, yol).not.toMatch(kural.yasak);
      expect(soz, yol).not.toMatch(kural.yabanciTirnak);
    }
  });

  it("25 sözcüğü geçen cümle, 60 sözcüğü geçen Yardım yanıtı yok", () => {
    const uzunCumle = gorunen
      .flatMap(([, soz]) => soz.split(/(?<=[.?!:;]“?)\s+/))
      .filter((cumle) => cumle.split(/\s+/).length > 25);
    expect(uzunCumle).toEqual([]);
    const uzun = urun.yardim.bolumler
      .flatMap((b) => b.sorular)
      .map((s) => [
        s.kimlik,
        sozcuk(dil, [...s.yanit, ...(s.maddeler ?? []).map(maddeMetni), s.son ?? ""].join(" ")),
      ])
      .filter(([, adet]) => Number(adet) > 60);
    expect(uzun).toEqual([]);
  });

  it("bağlantılar Türkçesiyle aynı yere gider; Türkçe rehbere bağlanılmaz", () => {
    const baglar = (d: "tr" | "en" | "de") =>
      new Map(
        urunSozleri(d)
          .yardim.bolumler.flatMap((b) => b.sorular)
          .map((s) => [s.kimlik, [s.baglanti?.yol, s.ek?.yol].filter((y) => y !== undefined)]),
      );
    const turkce = baglar("tr");
    for (const [kimlik, yollar] of baglar(dil)) {
      expect(yollar.join(" "), kimlik).not.toContain("rehber/");
      const beklenen = (turkce.get(kimlik) ?? []).filter((y) => !y.startsWith("rehber/"));
      expect(yollar, kimlik).toEqual(expect.arrayContaining(beklenen));
    }
  });

  it("deneme ve lisans kuralı: 7 gün, bir yıl, ücretli; görüntü notu bir kez", () => {
    const { lisans, ana, gorseller } = urun;
    expect(`${lisans.giris} ${lisans.seoAciklama}`).toMatch(
      dil === "en" ? /7 days.*one year.*paid/ : /7 Tage.*ein Jahr.*kostenpflichtig/,
    );
    expect(ana.ilkEkran.deneme).toMatch(/7.*(paid licence|kostenpflichtige Lizenz)/);
    expect(gorseller.dilNotu).toMatch(/Turkish interface|türkische Oberfläche/);
    expect(urunSozleri("tr").gorseller.dilNotu).toBeUndefined();
  });
});

it("anlık görüntü Türkçe sayfalarda anılan adları taşır", () => {
  const trTirnak = tr.flatMap(([, soz]) => [...soz.matchAll(/“([^”]+)”/g)].map((e) => e[1] ?? ""));
  expect(Object.keys(adlar).filter((ad) => !trTirnak.includes(ad))).toEqual([]);
  expect(Object.keys(adlar).length).toBeGreaterThan(120);
});
