// Sitenin gezintisi (saf): üst bilginin tek satırı ve tek alt bilginin sütunları (ADR 0015). Ürünün açık olup
// olmadığı parametredir; yerleşimler yapılandırmadan verir. Satırda en çok üç bağlantı vardır: gizli menü yoktur.
import { ceviri, urunSozleri } from "../i18n";
import { rehber } from "../i18n/tr/cizelge/rehber";
import { adres, type Dil, sayfaDilleri } from "../lib/adres";
import { cizelge, eposta, site, urunDilleri } from "../lib/site";

export interface Baglanti {
  ad: string;
  href: string;
}

export interface Sutun {
  baslik: string;
  baglantilar: Baglanti[];
}

/** Dil bağlantıları (@asders/tarz `diller`): sayfanın bulunduğu diller, aynı sayfanın karşılığıyla. Tek dildeyse ya da
 * sayfanın karşılığı yoksa (404) liste boştur, hiçbir şey çizilmez. */
export function dilBaglari(dil: Dil, yol?: string, diller = sayfaDilleri(yol ?? "", urunDilleri)) {
  if (yol === undefined || diller.length < 2) return [];
  return diller.map((d) => ({
    kisa: d.toUpperCase(),
    ad: ceviri(d).dilAdi,
    href: adres(d, yol),
    hreflang: d,
    acik: d === dil,
  }));
}

const YARDIM = "cizelge/yardim/";

const bag = (dil: Dil, ad: string, yol: string): Baglanti => ({ ad, href: adres(dil, yol) });

/**
 * Üst bilginin tek satırı: ad ve üç bağlantı. Ürün açıkken Çizelge, Yardım, İletişim; kapalıyken Ürünler, Biz kimiz,
 * İletişim. `yol`: bulunulan sayfa (dil önekinden sonrası); ürünün alt sayfalarında "Çizelge" içinde bulunulan bölüm
 * olarak işaretlenir (Yardım'ın kendi bağlantısı vardır).
 */
export function genelSatir(dil: Dil, acik: boolean, yol = "") {
  const t = ceviri(dil);
  const g = t.gezinti;
  const urunde = yol.startsWith("cizelge/") && yol !== YARDIM;
  const ilkIki = acik
    ? [
        { ...bag(dil, cizelge.kisaAd, "cizelge/"), ...(urunde && { etkin: true }) },
        bag(dil, urunSozleri(dil).gezinti.yardim, YARDIM),
      ]
    : [bag(dil, g.urunler, "#urunler"), bag(dil, g.biz, "#biz")];
  return {
    ad: site.marka,
    adHref: adres(dil, ""),
    adEtiketi: `${site.marka}, ${t.anaSayfaBagi}`,
    menuAdi: g.etiket,
    menu: [...ilkIki, bag(dil, g.iletisim, "iletisim/")],
  };
}

/** Ürünün menüde yer almayan alt sayfaları: alt bilgide durur. */
const urunBaglari = (dil: Dil): Baglanti[] => {
  const g = urunSozleri(dil).gezinti;
  return [
    bag(dil, g.ozellikler, "cizelge/ozellikler/"),
    bag(dil, g.indir, "cizelge/indir/"),
    bag(dil, g.lisans, "cizelge/lisans/"),
    bag(dil, g.yenilikler, "cizelge/yenilikler/"),
  ];
};

/** Ürün ana sayfasının ilk ekranındaki satır: ne nerede, baştan görünür. Yenilikler alt bilgidedir. */
export const ilkEkranBaglari = (dil: Dil): Baglanti[] => [
  ...urunBaglari(dil).slice(0, 3),
  bag(dil, urunSozleri(dil).gezinti.yardim, YARDIM),
];

/** Alt bilgide bağlantı olmayan söz: paket `href`siz `<a>` çizer (HTML'de yer tutucu bağlantı). */
const soz = (ad: string) => ({ ad }) as Baglanti;

function urunSutunu(dil: Dil, acik: boolean): Sutun {
  const t = ceviri(dil).altBilgi;
  if (!acik) return { baslik: t.urunler, baglantilar: [soz(t.urunSozu)] };
  return {
    baslik: cizelge.kisaAd,
    baglantilar: [...urunBaglari(dil), bag(dil, urunSozleri(dil).gezinti.yardim, YARDIM)],
  };
}

/**
 * Tek alt bilgi, üç sütun: ürünün sayfaları, ASDers (ürün açıkken rehberle) ve e-posta. İletişim sayfası üst
 * satırdadır; burada adresin kendisi durur.
 */
export function altBilgiSutunlari(dil: Dil, acik: boolean): Sutun[] {
  const t = ceviri(dil);
  // Rehber yalnız Türkçedir: öbür dillerin alt bilgisinde anılmaz.
  const rehberDe = acik && sayfaDilleri("rehber/", [dil]).length > 0;
  const asders = {
    baslik: t.altBilgi.marka,
    baglantilar: [
      bag(dil, t.gezinti.biz, "#biz"),
      ...(rehberDe ? [bag(dil, rehber.bagi, "rehber/")] : []),
      bag(dil, t.altBilgi.kunye, "kunye/"),
      bag(dil, t.altBilgi.gizlilik, "gizlilik/"),
    ],
  };
  const yazin = {
    baslik: t.iletisim.eposta,
    baglantilar: [{ ad: eposta, href: `mailto:${eposta}` }],
  };
  return [urunSutunu(dil, acik), asders, yazin];
}

/** Ana sayfanın tek satırlık alt bilgisi: yasal sayfalar ve e-posta (components/SadeAltBilgi.astro). */
export function sadeBaglar(dil: Dil): Baglanti[] {
  const t = ceviri(dil).altBilgi;
  return [
    bag(dil, t.kunye, "kunye/"),
    bag(dil, t.gizlilik, "gizlilik/"),
    { ad: eposta, href: `mailto:${eposta}` },
  ];
}

/** Ürünün alt sayfasında başlığın üstündeki "Çizelge ›" (components/SayfaBasi.astro). */
export const urunUstu = (dil: Dil) => ({
  ...bag(dil, cizelge.kisaAd, "cizelge/"),
  etiket: urunSozleri(dil).gezinti.neredesiniz,
});
