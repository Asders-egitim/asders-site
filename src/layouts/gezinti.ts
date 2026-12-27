// Sitenin gezintisi (saf): üst bilginin tek satırı ve tek alt bilginin sütunları (ADR 0015). Ürünün açık olup
// olmadığı parametredir; yerleşimler yapılandırmadan verir. Satırda ürün listesi ve iki bağlantı vardır (ADR 0023).
import { ceviri, urunSozleri } from "../i18n";
import { rehber } from "../i18n/tr/cizelge/rehber";
import { kvkk } from "../i18n/tr/kvkk";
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

/** Ürünler: yayımlanan ya da tanıtılan Çizelge kendi sayfasına, hazırlananlar ana sayfadaki yerlerine gider. */
function urunListesi(dil: Dil) {
  const t = ceviri(dil);
  const [tahta = "", soru = ""] = t.ana.urunler.hazirlanan;
  const { durum } = t.ana.urunler;
  return [
    { ...bag(dil, cizelge.ad, "cizelge/"), not: t.altBilgi.urunSozu },
    { ...bag(dil, tahta, "#urun-tahta"), not: durum },
    { ...bag(dil, soru, "#urun-soru"), not: durum },
  ];
}

/** Bulunulan sayfa "page", içinde bulunulan bölüm "true" (aria-current). */
const yer = (yol: string, hedef: string, bolumde = false): "page" | "true" | undefined => {
  if (yol === hedef) return "page";
  return bolumde ? "true" : undefined;
};

/**
 * Üst bilginin tek satırı: ad, ürün listesi ve iki bağlantı. Ürün açıkken Yardım ve İletişim, kapalıyken Biz kimiz ve
 * İletişim. `yol`: bulunulan sayfa (dil önekinden sonrası); ürünün alt sayfalarında listedeki "ASDers Çizelge" içinde
 * bulunulan bölüm olarak işaretlenir (Yardım'ın kendi bağlantısı vardır).
 */
export function genelSatir(dil: Dil, acik: boolean, yol?: string) {
  const t = ceviri(dil);
  const g = t.gezinti;
  const suAn = yol ?? "?";
  const [ilk, ...hazirlanan] = urunListesi(dil);
  const ikinci = acik ? bag(dil, urunSozleri(dil).gezinti.yardim, YARDIM) : bag(dil, g.biz, "#biz");
  return {
    ad: site.marka,
    adHref: adres(dil, ""),
    adEtiketi: `${site.marka}, ${t.anaSayfaBagi}`,
    menuAdi: g.etiket,
    urunlerAdi: g.urunler,
    urunler: [
      {
        ...ilk,
        etkin: yer(suAn, "cizelge/", suAn.startsWith("cizelge/") && suAn !== YARDIM),
      },
      ...hazirlanan.map((u) => ({ ...u, etkin: undefined })),
    ] as (ReturnType<typeof urunListesi>[number] & { etkin: "page" | "true" | undefined })[],
    menu: [
      { ...ikinci, etkin: acik ? yer(suAn, YARDIM) : undefined },
      { ...bag(dil, g.iletisim, "iletisim/"), etkin: yer(suAn, "iletisim/") },
    ],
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

function urunSutunu(dil: Dil, acik: boolean): Sutun {
  const t = ceviri(dil).altBilgi;
  if (!acik) {
    const baglantilar = urunListesi(dil).map(({ ad, href }) => ({ ad, href }));
    return { baslik: t.urunler, baglantilar };
  }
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
      ...(dil === "tr" ? [bag(dil, kvkk.bagi, "kvkk/")] : []),
    ],
  };
  const yazin = {
    baslik: t.iletisim.eposta,
    baglantilar: [{ ad: eposta, href: `mailto:${eposta}` }],
  };
  return [urunSutunu(dil, acik), asders, yazin];
}

/** Ürünün alt sayfasında başlığın üstündeki "Çizelge ›" (components/SayfaBasi.astro). */
export const urunUstu = (dil: Dil) => ({
  ...bag(dil, cizelge.kisaAd, "cizelge/"),
  etiket: urunSozleri(dil).gezinti.neredesiniz,
});
