// Bir dersi tutma, göz üstünde gezdirme, bırakma, geri alma: fare, dokunma, tıklama ve klavye
// aynı yoldan geçer.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { anlik, ucur } from "./canlandir";
import { type Birakma, birakmaSonucu, isaret } from "./cekirdek/birak";
import { geriAl, kaydet } from "./cekirdek/gecmis";
import { arada, dersBul } from "./cekirdek/kurallar";
import type { Durum, Yer } from "./cekirdek/tipler";
import { rettiGoster } from "./gorunum";
import { adlandir, gozBul, gozYeri, kuralVurgula, type Sahne, soyle, yerineKoy } from "./sahne";

const PARLAMA_MS = 600;

/** Sürüklenen kutunun kaymasını siler: kutu gözündeki yerine döner. */
export function kaymayiSil(kutu: HTMLElement | undefined): void {
  kutu?.style.removeProperty("--x");
  kutu?.style.removeProperty("--y");
}

/** Ders elde değilken de, başka hedefe geçerken de eski hedef ve ✕ kalmaz. */
function hedefIzleriniSil(sahne: Sahne): void {
  for (const goz of sahne.gozler) {
    goz.removeAttribute("data-hedef");
    goz.removeAttribute("data-ret");
  }
}

const uygunSayisi = (sahne: Sahne): number =>
  sahne.gozler.filter((g) => g.dataset.isaret === "olur").length;

function temizle(sahne: Sahne): void {
  const kutu = sahne.kutular.get(sahne.tutulan ?? "");
  kutu?.removeAttribute("data-tutulan");
  kaymayiSil(kutu);
  hedefIzleriniSil(sahne);
  for (const goz of sahne.gozler) {
    goz.removeAttribute("data-isaret");
    goz.removeAttribute("aria-selected");
  }
  sahne.kok.removeAttribute("data-tutuyor");
  kuralVurgula(sahne, null);
  const tutuluydu = sahne.tutulan !== null;
  sahne.tutulan = null;
  sahne.hedef = null;
  if (tutuluydu) {
    adlandir(sahne);
  }
}

/** Vazgeçilen kutuyu bulunduğu görsel yerden gözüne geri kaydırır. */
function yerineDondur(sahne: Sahne, sure: string): void {
  const kutu = sahne.kutular.get(sahne.tutulan ?? "");
  if (kutu) {
    ucur(kutu, () => temizle(sahne), { sure });
  }
}

export function tut(sahne: Sahne, id: string): void {
  temizle(sahne);
  sahne.tutulan = id;
  sahne.kok.setAttribute("data-tutuyor", "");
  sahne.kutular.get(id)?.setAttribute("data-tutulan", "");
  for (const goz of sahne.gozler) {
    goz.dataset.isaret = isaret(sahne.gecmis.simdi, id, gozYeri(goz));
    if (goz.dataset.isaret === "kaynak") {
      goz.setAttribute("aria-selected", "true");
    }
  }
  adlandir(sahne);
  soyle(sahne, demoTr.tutuldu(dersBul(sahne.gecmis.simdi, id), uygunSayisi(sahne)));
}

/** Üstünde durulan gözü işaretler ve orada ne olacağını yazar. */
export function hedefle(sahne: Sahne, yer: Yer | null): void {
  const { tutulan: id, hedef } = sahne;
  if (!id || (hedef?.gun === yer?.gun && hedef?.saat === yer?.saat)) {
    return;
  }
  hedefIzleriniSil(sahne);
  sahne.hedef = yer;
  kuralVurgula(sahne, null);
  if (!yer) {
    return;
  }
  gozBul(sahne, yer)?.setAttribute("data-hedef", "");
  const durum = sahne.gecmis.simdi;
  const sonuc = birakmaSonucu(durum, id, yer);
  soyle(sahne, demoTr.hedef(yer, sonuc, dersBul(durum, id)));
  if (sonuc.tur === "engel") {
    kuralVurgula(sahne, sonuc.neden.tur);
  }
}

export function vazgec(sahne: Sahne): void {
  if (sahne.tutulan) {
    yerineDondur(sahne, "--as-sure");
    soyle(sahne, demoTr.durum.vazgecildi);
  }
}

/** Haftayı `yeni` hâle getirir: değişen kutular birlikte kayar, gözleri parlar. */
function uygula(sahne: Sahne, eski: Durum): void {
  const yeni = sahne.gecmis.simdi;
  const degisen = yeni.dersler.filter((d, i) => d.yer !== eski.dersler[i]?.yer);
  const kutular = degisen.flatMap((d) => sahne.kutular.get(d.id) ?? []);
  const once = kutular.map((k) => k.getBoundingClientRect());
  temizle(sahne);
  for (const { id } of degisen) {
    yerineKoy(sahne, id);
  }
  kutular.forEach((kutu, i) => {
    const kaynak = once[i];
    if (kaynak) {
      ucur(kutu, () => undefined, { sure: "--as-sure", kaynak });
    }
    anlik(kutu.parentElement ?? kutu, "data-parla", PARLAMA_MS);
  });
  adlandir(sahne);
  sahne.izle(yeni);
}

function tasimayiYaz(sahne: Sahne, id: string, sonuc: Birakma & { durum: Durum }): void {
  const eski = sahne.gecmis.simdi;
  const ders = dersBul(sonuc.durum, id);
  const eskiYer = dersBul(eski, id).yer;
  sahne.gecmis = kaydet(sahne.gecmis, sonuc.durum);
  uygula(sahne, eski);
  const obur = sonuc.tur === "takas" && eskiYer ? { ders: sonuc.obur, yer: eskiYer } : undefined;
  const bos = eskiYer && arada(sonuc.durum, eskiYer) ? eskiYer : undefined;
  if (ders.yer) {
    soyle(sahne, demoTr.tasindi(ders.yer, ders, obur, bos), "olur");
  }
}

/**
 * Bırakılamayan hamle: kutu gözüne döner ama ders elde kalır, ✓ işaretleri durur. `yer` hedef olarak
 * kalır: imleç aynı gözde kıpırdayınca neden yazısının üstüne yazılmaz.
 */
function eldeTut(sahne: Sahne, yer: Yer): void {
  const kutu = sahne.kutular.get(sahne.tutulan ?? "");
  if (kutu) {
    ucur(kutu, () => kaymayiSil(kutu), { sure: "--demo-sure-ucus" });
  }
  hedefIzleriniSil(sahne);
  sahne.hedef = yer;
}

/** Uygun gözse ders oraya geçer ya da iki ders yer değiştirir; değilse elde kalır, neden yazılır. */
export function birak(sahne: Sahne, yer: Yer | null): void {
  const id = sahne.tutulan;
  if (!id) {
    return;
  }
  const sonuc = yer && birakmaSonucu(sahne.gecmis.simdi, id, yer);
  if (!yer || !sonuc || sonuc.tur === "kendisi") {
    vazgec(sahne);
  } else if (sonuc.tur === "ayniDers") {
    eldeTut(sahne, yer);
    soyle(sahne, demoTr.ayniDers(dersBul(sahne.gecmis.simdi, id).ad, uygunSayisi(sahne)));
  } else if (sonuc.tur === "engel") {
    eldeTut(sahne, yer);
    const goz = gozBul(sahne, yer);
    goz?.setAttribute("data-ret", "");
    kuralVurgula(sahne, sonuc.neden.tur);
    soyle(sahne, demoTr.ret(sonuc, uygunSayisi(sahne)), "ret");
    if (goz) {
      rettiGoster(sahne, goz);
    }
  } else {
    tasimayiYaz(sahne, id, sonuc);
  }
}

export function geriAlAdim(sahne: Sahne): void {
  const onceki = geriAl(sahne.gecmis);
  if (!onceki) {
    return;
  }
  const eski = sahne.gecmis.simdi;
  sahne.gecmis = onceki;
  uygula(sahne, eski);
  const donen = onceki.simdi.dersler.filter((d, i) => d.yer !== eski.dersler[i]?.yer);
  soyle(sahne, demoTr.geriAlindi(donen));
}
