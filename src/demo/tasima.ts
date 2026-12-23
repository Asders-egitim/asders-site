// Bir dersi alma, göz üstünde gezdirme, bırakma, geri alma: fare, dokunma, tıklama ve klavye aynı yoldan
// geçer. Ders kendi sınıfının satırından çıkmaz.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { type Birakma, birakmaSonucu, isaret } from "./cekirdek/birak";
import { geriAl, kaydet } from "./cekirdek/gecmis";
import { dersBul } from "./cekirdek/kurallar";
import type { Ders } from "./cekirdek/tipler";
import { ciz, gozleriCiz } from "./ciz";
import { bildir, bildirimiKapat, cubuguTazele, cubukYaz, duyur } from "./cubuk";
import { gunuGoster } from "./gunler";
import { type Goz, gozBul, type Sahne } from "./sahne";

const { uygulama, okuyucu } = demoTr;

export const tutulanDers = (sahne: Sahne): Ders | null =>
  sahne.tutulan ? dersBul(sahne.gecmis.simdi, sahne.tutulan) : null;

/** Reddin kuralını çerçevenin dışındaki listede vurgular; `null` söndürür. */
function kuralVurgula(sahne: Sahne, sonuc: Birakma | null): void {
  const neden = sonuc?.tur === "engel" ? sonuc.neden : null;
  const kim = neden?.tur === "kapali" ? neden.ogretmen.kod : "";
  for (const satir of sahne.kok.querySelectorAll<HTMLElement>("[data-kural]")) {
    const ayni = satir.dataset.kural === neden?.tur && (satir.dataset.kim ?? "") === kim;
    satir.toggleAttribute("data-etkin", ayni);
  }
}

function hedefiSil(sahne: Sahne): void {
  sahne.hedef?.oge.removeAttribute("data-hedef");
  sahne.hedef = null;
  kuralVurgula(sahne, null);
}

function birakildi(sahne: Sahne): void {
  hedefiSil(sahne);
  sahne.tutulan = null;
  sahne.kok.removeAttribute("data-tutuyor");
  for (const { oge } of sahne.gozler) {
    oge.removeAttribute("data-isaret");
    oge.removeAttribute("aria-selected");
    oge.closest("tr")?.removeAttribute("data-etkin");
  }
}

export function tut(sahne: Sahne, id: string): void {
  birakildi(sahne);
  bildirimiKapat(sahne);
  sahne.tutulan = id;
  sahne.kok.setAttribute("data-tutuyor", "");
  const ders = dersBul(sahne.gecmis.simdi, id);
  let uygun = 0;
  for (const { oge, sinif, yer } of sahne.gozler) {
    if (sinif !== ders.sinif.id) {
      continue;
    }
    const im = isaret(sahne.gecmis.simdi, id, yer);
    oge.dataset.isaret = im;
    oge.closest("tr")?.setAttribute("data-etkin", "");
    uygun += im === "olur" || im === "takas" ? 1 : 0;
    if (im === "kaynak") {
      oge.setAttribute("aria-selected", "true");
    }
  }
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  cubukYaz(sahne, uygulama.alindi(ders, sahne.kip));
  duyur(sahne, okuyucu.alindi(ders, uygun));
}

function hedefSozu(sahne: Sahne, ders: Ders, sonuc: Birakma): void {
  switch (sonuc.tur) {
    case "kendisi":
      cubukYaz(sahne, uygulama.alindi(ders, sahne.kip));
      break;
    case "tasindi":
      cubukYaz(sahne, uygulama.birakilabilir, "olur");
      break;
    case "takas":
      cubukYaz(sahne, uygulama.takasOlacak(ders, sonuc.obur), "uyari");
      break;
    case "engel":
      cubukYaz(sahne, uygulama.ret(sonuc), "engel");
  }
}

/** Üstünde durulan gözü işaretler ve orada ne olacağını çubuğa yazar. */
export function hedefle(sahne: Sahne, goz: Goz | null): void {
  const ders = tutulanDers(sahne);
  if (!ders || sahne.hedef === goz) {
    return;
  }
  hedefiSil(sahne);
  if (!goz || goz.sinif !== ders.sinif.id) {
    cubukYaz(sahne, goz ? uygulama.satirDisi(ders.sinif.ad) : uygulama.alindi(ders, sahne.kip));
    return;
  }
  sahne.hedef = goz;
  goz.oge.setAttribute("data-hedef", "");
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  kuralVurgula(sahne, sonuc);
  hedefSozu(sahne, ders, sonuc);
  // Fareyle gezerken her göz okunmaz; klavyede gözün adı okunur, yalnız reddin nedeni eklenir.
  if (sahne.kip === "klavye") {
    duyur(sahne, sonuc.tur === "engel" ? okuyucu.konamaz(sonuc) : "");
  }
}

export function vazgec(sahne: Sahne): void {
  if (sahne.tutulan) {
    birakildi(sahne);
    gozleriCiz(sahne);
    cubuguTazele(sahne);
    duyur(sahne, okuyucu.vazgecildi);
  }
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

function tasi(sahne: Sahne, ders: Ders, sonuc: Extract<Birakma, { durum: unknown }>): void {
  const yeni = dersBul(sonuc.durum, ders.id);
  sahne.gecmis = kaydet(sahne.gecmis, sonuc.durum);
  gosterVeCiz(sahne, yeni);
  const soz =
    sonuc.tur === "takas" ? uygulama.takasOldu(ders, sonuc.obur) : uygulama.yerlesti(yeni);
  bildir(sahne, soz, { geri: true });
  const yer = sonuc.tur === "tasindi" && yeni.yer ? ` ${demoTr.yerAdi(yeni.yer)}.` : "";
  duyur(sahne, `${soz}${yer} ${okuyucu.guncellendi}`);
  if (sahne.kip === "klavye" && yeni.yer) {
    gozBul(sahne, yeni.sinif.id, yeni.yer)?.oge.focus();
  }
}

/** Bırakılamadı: ders elde kalır, işaretler durur; neden çubukta ve bildirimde yazar. */
function reddet(sahne: Sahne, neden: string, kisa: string): void {
  cubukYaz(sahne, neden, "engel");
  bildir(sahne, uygulama.retBildirimi(neden, sahne.kip), { geri: false });
  duyur(sahne, sahne.kip === "klavye" ? kisa : uygulama.retBildirimi(neden, sahne.kip));
}

/** Uygun gözse ders oraya geçer ya da iki ders yer değiştirir; değilse elde kalır. */
export function birak(sahne: Sahne, goz: Goz | null): void {
  const ders = tutulanDers(sahne);
  if (!ders) {
    return;
  }
  if (!goz) {
    vazgec(sahne);
    return;
  }
  if (goz.sinif !== ders.sinif.id) {
    reddet(sahne, uygulama.satirDisi(ders.sinif.ad), okuyucu.satirDisi);
    return;
  }
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  if (sonuc.tur === "kendisi") {
    vazgec(sahne);
  } else if (sonuc.tur === "engel") {
    hedefle(sahne, goz);
    reddet(sahne, uygulama.ret(sonuc), okuyucu.konamaz(sonuc));
  } else {
    tasi(sahne, ders, sonuc);
  }
}

/** Son adımı geri alır: taşımayı, yer değiştirmeyi ya da (uygulamadaki gibi) dizmenin kendisini. */
export function geriAlAdim(sahne: Sahne): void {
  const onceki = geriAl(sahne.gecmis);
  if (!onceki) {
    return;
  }
  const eski = sahne.gecmis.simdi.dersler;
  sahne.gecmis = onceki;
  const degisen = onceki.simdi.dersler.filter((d, i) => d.yer !== eski[i]?.yer);
  const ders = degisen[0]?.yer ? degisen[0] : undefined;
  gosterVeCiz(sahne, ders);
  bildirimiKapat(sahne);
  const soz = `${uygulama.geriAlindi(ders)}.`;
  duyur(sahne, ders ? `${soz} ${okuyucu.guncellendi}` : `${soz} ${okuyucu.bosaldi}`);
}
