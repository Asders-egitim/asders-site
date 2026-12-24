// Sitenin gezintisi (saf): üst bilginin iki satırı ve tek alt bilginin sütunları. Ürünün açık olup olmadığı
// parametredir; yerleşimler yapılandırmadan verir. Genel satır her sayfada aynıdır; ürün satırı yalnız ürün
// sayfalarında basılır (rehber kökte, genel sayfadır). Satır başına dar ekranda en çok üç genel bağlantı.
import { ceviri } from "../i18n";
import { cizelge, type Dil, eposta, site } from "../lib/site";

export interface Baglanti {
  ad: string;
  href: string;
}

export interface Sutun {
  baslik: string;
  baglantilar: Baglanti[];
}

const bag = (dil: Dil, ad: string, yol: string): Baglanti => ({ ad, href: `/${dil}/${yol}` });

/**
 * Marka satırı: ad ve üç bağlantı; her sayfada ve ürünün iki hâlinde aynıdır. `urunde`: ürün sayfasında
 * "Ürünler" içinde bulunulan bölüm olarak işaretlenir.
 */
export function genelSatir(dil: Dil, urunde = false) {
  const t = ceviri(dil);
  const g = t.gezinti;
  return {
    ad: site.marka,
    adHref: `/${dil}/`,
    adEtiketi: `${site.marka}, ${t.anaSayfaBagi}`,
    menuAdi: g.etiket,
    menu: [
      { ...bag(dil, g.urunler, "#urunler"), ...(urunde && { etkin: true }) },
      bag(dil, g.biz, "#biz"),
      bag(dil, g.iletisim, "iletisim/"),
    ],
  };
}

const urunBaglari = (dil: Dil): Baglanti[] => {
  const g = ceviri(dil).cizelge.gezinti;
  return [
    bag(dil, g.ozellikler, "cizelge/ozellikler/"),
    bag(dil, g.indir, "cizelge/indir/"),
    bag(dil, g.lisans, "cizelge/lisans/"),
    bag(dil, g.yardim, "cizelge/yardim/"),
  ];
};

/**
 * Ürün satırı: ad, dört bağlantı ve uygulamayı açan düğme. Düğme her sayfada çerçevelidir (ikincil): dolu olan,
 * sayfanın kendi ana eylemidir.
 */
export function urunSatiri(dil: Dil) {
  return {
    ad: cizelge.ad,
    adHref: `/${dil}/cizelge/`,
    menu: urunBaglari(dil),
    eylem: {
      ad: ceviri(dil).cizelge.eylem.tarayicidaAc,
      href: cizelge.uygulama,
      tur: "ikincil" as const,
    },
  };
}

/** Alt bilgide bağlantı olmayan söz: paket `href`siz `<a>` çizer (HTML'de yer tutucu bağlantı). */
const soz = (ad: string) => ({ ad }) as Baglanti;

function urunSutunu(dil: Dil, acik: boolean): Sutun {
  const t = ceviri(dil).altBilgi;
  if (!acik) return { baslik: t.urunler, baglantilar: [soz(t.urunSozu)] };
  return {
    baslik: t.urunler,
    baglantilar: [
      bag(dil, cizelge.ad, "cizelge/"),
      ...urunBaglari(dil),
      bag(dil, t.yenilikler, "cizelge/yenilikler/"),
    ],
  };
}

/**
 * Tek alt bilgi, üç sütun: ürün bağlantıları, ASDers (ürün açıkken rehberle) ve e-posta. E-posta sağ üstte durur:
 * iletişim öne çıkar (styles/genel.css).
 */
export function altBilgiSutunlari(dil: Dil, acik: boolean): Sutun[] {
  const t = ceviri(dil);
  const rehber = acik ? [bag(dil, t.altBilgi.rehberBagi, "rehber/")] : [];
  const asders = {
    baslik: t.altBilgi.marka,
    baglantilar: [
      bag(dil, t.gezinti.biz, "#biz"),
      bag(dil, t.gezinti.iletisim, "iletisim/"),
      bag(dil, t.altBilgi.kunye, "kunye/"),
      bag(dil, t.altBilgi.gizlilik, "gizlilik/"),
      ...rehber,
    ],
  };
  const yazin = {
    baslik: t.iletisim.eposta,
    baglantilar: [{ ad: eposta, href: `mailto:${eposta}` }],
  };
  return [urunSutunu(dil, acik), asders, yazin];
}
