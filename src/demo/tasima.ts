// Bir dersi alma, göz üstünde gezdirme, bırakma, geri alma: fare, dokunma, tıklama ve klavye aynı yoldan
// geçer. Ders kendi sınıfının satırından çıkmaz.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { type Birakma, birakmaSonucu, isaret } from "./cekirdek/birak";
import { geriAl, kaydet } from "./cekirdek/gecmis";
import { dersBul } from "./cekirdek/kurallar";
import type { Ders, Durum } from "./cekirdek/tipler";
import { TELEFON_OGRETMENI } from "./cekirdek/veri";
import { ciz, gozleriCiz } from "./ciz";
import {
  bildir,
  bildirimiKapat,
  cubuguTazele,
  cubukYaz,
  duyur,
  retBitince,
  retiGoster,
} from "./cubuk";
import { gunuGoster } from "./gunler";
import { hedefiBoya, hedefiSil, kuralVurgula } from "./hedef";
import { darMi, type Goz, gozBul, type Sahne } from "./sahne";
import { alindiSozu, uygunGunleriYaz, uygunSayisi } from "./uygun";

const { uygulama, okuyucu } = demoTr;

export const tutulanDers = (sahne: Sahne): Ders | null =>
  sahne.tutulan ? dersBul(sahne.gecmis.simdi, sahne.tutulan) : null;

function birakildi(sahne: Sahne): void {
  hedefiSil(sahne);
  sahne.tutulan = null;
  sahne.soruldu = null;
  sahne.kok.removeAttribute("data-tutuyor");
  for (const { oge } of sahne.gozler) {
    oge.removeAttribute("data-isaret");
    oge.removeAttribute("aria-selected");
    oge.closest("tr")?.removeAttribute("data-etkin");
  }
  uygunGunleriYaz(sahne);
}

function isaretleriKoy(sahne: Sahne, ders: Ders): void {
  for (const { oge, sinif, yer } of sahne.gozler) {
    if (sinif !== ders.sinif.id) {
      continue;
    }
    const im = isaret(sahne.gecmis.simdi, ders.id, yer);
    oge.dataset.isaret = im;
    oge.closest("tr")?.setAttribute("data-etkin", "");
    if (im === "kaynak") {
      oge.setAttribute("aria-selected", "true");
    }
  }
}

function alindiYaz(sahne: Sahne, ders: Ders): void {
  const { soz, ton } = alindiSozu(sahne, ders);
  cubukYaz(sahne, soz, ton);
}

export function tut(sahne: Sahne, id: string): void {
  birakildi(sahne);
  bildirimiKapat(sahne);
  sahne.tutulan = id;
  sahne.tutulanGun = sahne.ilkGun;
  sahne.kok.setAttribute("data-tutuyor", "");
  const ders = dersBul(sahne.gecmis.simdi, id);
  isaretleriKoy(sahne, ders);
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  alindiYaz(sahne, ders);
  uygunGunleriYaz(sahne);
  duyur(sahne, okuyucu.alindi(ders, uygunSayisi(sahne)));
}

/** Ders eldeyken gün değişti: eski hedef kalkar, çubuk yeni günlerde yer olup olmadığını söyler. */
export function gunDegisti(sahne: Sahne): void {
  const ders = tutulanDers(sahne);
  if (ders) {
    hedefiSil(sahne);
    sahne.soruldu = null;
    alindiYaz(sahne, ders);
  }
}

/** Tıklayarak ve klavyeyle taşırken cevabın başında saat yazar; dar çubukta ve sürüklerken yazmaz. */
function cevap(sahne: Sahne, sonuc: Birakma, soz: string): string {
  return sahne.surukleniyor || darMi(sahne) ? soz : uygulama.yerdeki(sonuc.yer, soz);
}

const retSozu = (sahne: Sahne, sonuc: Extract<Birakma, { tur: "engel" }>): string =>
  darMi(sahne) ? uygulama.kisaRet(sonuc) : uygulama.ret(sonuc);

function hedefSozu(sahne: Sahne, ders: Ders, sonuc: Birakma): void {
  switch (sonuc.tur) {
    case "kendisi":
      alindiYaz(sahne, ders);
      break;
    case "tasindi":
      cubukYaz(sahne, cevap(sahne, sonuc, uygulama.birakilabilir), "olur");
      break;
    case "takas":
      cubukYaz(sahne, cevap(sahne, sonuc, uygulama.takasOlacak(ders, sonuc.obur)), "uyari");
      break;
    case "engel":
      cubukYaz(sahne, cevap(sahne, sonuc, retSozu(sahne, sonuc)), "engel");
  }
}

/** Üstünde durulan gözü işaretler ve orada ne olacağını çubuğa yazar; satır dışında dersin satırını söyler. */
export function hedefle(sahne: Sahne, goz: Goz | null): void {
  const ders = tutulanDers(sahne);
  if (!ders || sahne.hedef === goz) {
    return;
  }
  hedefiSil(sahne);
  if (goz?.sinif !== ders.sinif.id) {
    cubukYaz(sahne, uygulama.satirDisi(ders.sinif.ad));
    return;
  }
  sahne.hedef = goz;
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  hedefiBoya(sahne, goz, sonuc);
  kuralVurgula(sahne, sonuc);
  hedefSozu(sahne, ders, sonuc);
  // Fareyle gezerken her göz okunmaz; klavyede gözün adı okunur, yalnız reddin nedeni eklenir.
  if (sahne.kip === "klavye") {
    duyur(sahne, sonuc.tur === "engel" ? okuyucu.konamaz(sonuc) : "");
  }
}

/** Ders yerinde kalır; `don`: alındığı günler yeniden açılır (Esc ve Vazgeç). */
export function vazgec(sahne: Sahne, { don = false }: { readonly don?: boolean } = {}): void {
  if (!sahne.tutulan) {
    return;
  }
  birakildi(sahne);
  bildirimiKapat(sahne);
  if (don) {
    gunuGoster(sahne, sahne.tutulanGun);
  }
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  duyur(sahne, uygulama.vazgecildi);
}

/**
 * Parmak gözün üstünde durup sonucu okuyamaz: yer değiştirmede ilk dokunuş hangi iki dersin değişeceğini
 * söyler, aynı göze ikinci dokunuş değiştirir (uygulamadaki gibi).
 */
export function onceSor(sahne: Sahne, goz: Goz): boolean {
  const ders = tutulanDers(sahne);
  if (!ders || sahne.kip !== "dokunma" || sahne.soruldu === goz || goz.sinif !== ders.sinif.id) {
    return false;
  }
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  if (sonuc.tur !== "takas") {
    return false;
  }
  hedefle(sahne, goz);
  sahne.soruldu = goz;
  const { takasOlacak, takasSor } = uygulama;
  const tam = `${takasOlacak(ders, sonuc.obur)}. ${takasSor}`;
  cubukYaz(sahne, darMi(sahne) ? takasSor : cevap(sahne, sonuc, tam), "uyari");
  duyur(sahne, tam);
  return true;
}

/** Hafta değişti: yeniden çizilir, değişen ders görünmeyen gündeyse sayfası açılır. */
function gosterVeCiz(sahne: Sahne, ders: Ders | undefined): void {
  birakildi(sahne);
  sahne.sonucta = false;
  if (ders?.yer) {
    gunuGoster(sahne, ders.yer.gun);
  }
  ciz(sahne);
}

/** Telefondaki PDF'in öğretmeninin haftası değiştiyse duyuruya eklenir. */
function telefonEki(once: Durum, sonra: Durum): string {
  const degisti = sonra.dersler.some(
    (d, i) => d.ogretmen.kod === TELEFON_OGRETMENI && d.yer !== once.dersler[i]?.yer,
  );
  return degisti ? ` ${okuyucu.guncellendi}` : "";
}

function tasi(sahne: Sahne, ders: Ders, sonuc: Extract<Birakma, { durum: unknown }>): void {
  const yeni = dersBul(sonuc.durum, ders.id);
  const ek = telefonEki(sahne.gecmis.simdi, sonuc.durum);
  sahne.gecmis = kaydet(sahne.gecmis, sonuc.durum);
  gosterVeCiz(sahne, yeni);
  const takas = sonuc.tur === "takas" ? sonuc.obur : null;
  const soz = takas ? uygulama.takasOldu(ders, takas) : uygulama.yerlesti(yeni);
  bildir(sahne, soz, { geri: true });
  duyur(sahne, `${takas ? okuyucu.yerDegisti(ders, takas) : okuyucu.yerlesti(yeni)}${ek}`);
  if (sahne.kip === "klavye" && yeni.yer) {
    gozBul(sahne, yeni.sinif.id, yeni.yer)?.oge.focus();
  }
}

/** Sürüklenen ders konamayan yere bırakıldı: yerine döner, neden birkaç saniye çubukta kalır. */
function geriKoy(sahne: Sahne, sonuc: Extract<Birakma, { tur: "engel" }>): void {
  vazgec(sahne);
  kuralVurgula(sahne, sonuc);
  const soz = uygulama.tasinmadi(uygulama.ret(sonuc));
  const kisa = darMi(sahne) ? uygulama.kisaRet(sonuc) : soz;
  retiGoster(sahne, kisa, () => kuralVurgula(sahne, null));
  duyur(sahne, soz);
}

/** Konamadı: ders elde kalır; neden çubukta yazar, kırmızısıyla birlikte birkaç saniye sonra söner. */
function reddet(sahne: Sahne, goz: Goz, sonuc: Extract<Birakma, { tur: "engel" }>): void {
  hedefle(sahne, goz);
  const ders = dersBul(sahne.gecmis.simdi, sahne.tutulan ?? "");
  hedefSozu(sahne, ders, sonuc);
  if (sahne.kip !== "klavye") {
    retBitince(sahne, () => {
      hedefiSil(sahne);
      alindiYaz(sahne, ders);
    });
  }
  duyur(sahne, uygulama.retBildirimi(uygulama.ret(sonuc), sahne.kip));
}

/** Dersin satırı dışına bırakıldı; tıklayarak taşırken ders elde kalır, sürüklenen yerine döner. */
function satirDisi(sahne: Sahne, ders: Ders, baskaSatir: boolean): void {
  const surukleniyor = sahne.surukleniyor;
  if (surukleniyor || !baskaSatir) {
    vazgec(sahne);
  }
  const soz = baskaSatir ? uygulama.satirDisi(ders.sinif.ad) : uygulama.vazgecildi;
  if (!baskaSatir) {
    bildir(sahne, soz, { geri: false });
  } else if (surukleniyor) {
    retiGoster(sahne, soz, () => undefined);
  } else {
    cubukYaz(sahne, soz, "uyari");
  }
  duyur(sahne, soz);
}

/** Uygun gözse ders oraya geçer ya da iki ders yer değiştirir. */
export function birak(sahne: Sahne, goz: Goz | null): void {
  const ders = tutulanDers(sahne);
  if (!ders) {
    return;
  }
  if (goz?.sinif !== ders.sinif.id) {
    satirDisi(sahne, ders, goz !== null);
    return;
  }
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  if (sonuc.tur === "kendisi") {
    vazgec(sahne);
  } else if (sonuc.tur !== "engel") {
    tasi(sahne, ders, sonuc);
  } else if (sahne.surukleniyor) {
    geriKoy(sahne, sonuc);
  } else {
    reddet(sahne, goz, sonuc);
  }
}

/** Son adımı geri alır: taşımayı, yer değiştirmeyi ya da (uygulamadaki gibi) dizmenin kendisini. */
export function geriAlAdim(sahne: Sahne): void {
  const onceki = geriAl(sahne.gecmis);
  if (!onceki) {
    return;
  }
  const eski = sahne.gecmis.simdi;
  sahne.gecmis = onceki;
  const degisen = onceki.simdi.dersler.filter((d, i) => d.yer !== eski.dersler[i]?.yer);
  const ders = degisen[0]?.yer ? degisen[0] : undefined;
  gosterVeCiz(sahne, ders);
  bildirimiKapat(sahne);
  const ek = ders ? telefonEki(eski, onceki.simdi) : ` ${okuyucu.bosaldi}`;
  duyur(sahne, `${okuyucu.geriAlindi(ders)}${ek}`);
}
