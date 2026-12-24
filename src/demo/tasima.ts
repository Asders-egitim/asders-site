// Bir dersi alma, göz üstünde gezdirme, bırakma: fare, dokunma, tıklama ve klavye aynı yoldan geçer. Ders kendi
// sınıfının satırından çıkmaz. Uygulama elle konan dersi sabitler; burada sabitlenmez: ziyaretçi aynı dersi yeniden
// taşıyabilsin (ADR 0009, sapmalar).
import { demoTr } from "../i18n/tr/cizelge/demo";
import { type Birakma, birakmaSonucu, isaret } from "./cekirdek/birak";
import { type Gecmis, kaydet } from "./cekirdek/gecmis";
import { dersBul, sabitle } from "./cekirdek/kurallar";
import type { Ders } from "./cekirdek/tipler";
import { bosBaslangiclar, bosNeden } from "./cekirdek/uygun";
import { ciz, gozleriCiz, yayinla } from "./ciz";
import { cubuguTazele, cubukYaz, duyur, gecerkenYaz } from "./cubuk";
import { kaydir, yerleriOlc } from "./gecis";
import { gunuGoster } from "./gunler";
import { hedefiBoya, hedefiSil } from "./hedef";
import { durakYap, type Goz, gozBul, gunGorunur, type Sahne } from "./sahne";
import { sor } from "./soru";

const { uygulama, okuyucu } = demoTr;

type Engelli = Extract<Birakma, { tur: "engel" }>;
type Konan = Exclude<Birakma, { tur: "engel" | "kendisi" }>;

export const tutulanDers = (sahne: Sahne): Ders | null =>
  sahne.tutulan ? dersBul(sahne.gecmis.simdi, sahne.tutulan) : null;

function birakildi(sahne: Sahne): void {
  hedefiSil(sahne);
  sahne.tutulan = null;
  sahne.suruklendi = false;
  sahne.kok.removeAttribute("data-tutuyor");
  for (const { oge } of sahne.gozler) {
    oge.removeAttribute("data-isaret");
    oge.removeAttribute("data-sonuc");
    oge.removeAttribute("aria-selected");
    oge.closest("tr")?.removeAttribute("data-etkin");
  }
}

function isaretleriKoy(sahne: Sahne, ders: Ders): void {
  for (const { oge, sinif, yer } of sahne.gozler) {
    if (sinif !== ders.sinif.id) {
      continue;
    }
    const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, yer);
    const im = isaret(sonuc);
    oge.dataset.isaret = im;
    oge.closest("tr")?.setAttribute("data-etkin", "");
    const soz =
      sonuc.tur === "engel"
        ? okuyucu.konamaz(sonuc)
        : (im === "olur" || im === "takas") && okuyucu.sonuc[im];
    if (soz) {
      oge.dataset.sonuc = soz;
    }
    if (im === "kaynak") {
      oge.setAttribute("aria-selected", "true");
    }
  }
}

/** Görünen günlerde yer değiştirecek ders var mı. */
const takasGorunur = (sahne: Sahne): boolean =>
  sahne.gozler.some((g) => g.oge.dataset.isaret === "takas" && gunGorunur(sahne, g.yer.gun));

/** Görünen günlerin boş saatleri bu dersi neden almıyor. */
function yerYokSozu(sahne: Sahne, ders: Ders): string {
  const { simdi } = sahne.gecmis;
  const gunler = Array.from({ length: simdi.gunSayisi }, (_, gun) => gun);
  const gorunen = gunler.filter((gun) => gunGorunur(sahne, gun));
  return uygulama.yerYok(ders, bosNeden(simdi, ders.id, gorunen));
}

/** Dersi alınca şeritte yazan: yeşil saate basın, öteki günlerdeki saatler ya da boş saatlerin neden almadığı;
 * sonunda ⇄ işaretinin anlamı. */
function alindiSozu(sahne: Sahne, ders: Ders): string {
  const yerler = bosBaslangiclar(sahne.gecmis.simdi, ders.id);
  const soz = yerler.some((yer) => gunGorunur(sahne, yer.gun))
    ? uygulama.yesil(sahne.kip)
    : yerler.length > 0
      ? uygulama.otekiGunler(yerler)
      : yerYokSozu(sahne, ders);
  return takasGorunur(sahne) ? `${soz}. ${uygulama.takasEki}` : `${soz}.`;
}

function alindiYaz(sahne: Sahne, ders: Ders): void {
  const varMi = sahne.gozler.some(({ oge }) =>
    ["olur", "takas"].includes(oge.dataset.isaret ?? ""),
  );
  const soz = sahne.kip === "klavye" ? uygulama.alindi(ders) : alindiSozu(sahne, ders);
  cubukYaz(sahne, soz, varMi ? "olur" : "uyari");
}

/** Dersi ele alır; öbür cihazlarda aynı ders işaretlenir, telefon onun öğretmenine geçer. */
export function tut(sahne: Sahne, id: string): void {
  if (sahne.diziliyor) {
    return;
  }
  birakildi(sahne);
  const ders = dersBul(sahne.gecmis.simdi, id);
  sahne.tutulan = id;
  sahne.ogretmen = ders.ogretmen.kod;
  sahne.gun = ders.yer?.gun ?? sahne.gun;
  sahne.kok.setAttribute("data-tutuyor", "");
  isaretleriKoy(sahne, ders);
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  alindiYaz(sahne, ders);
  yayinla(sahne);
  duyur(
    sahne,
    okuyucu.alindi(ders, {
      yerler: bosBaslangiclar(sahne.gecmis.simdi, ders.id),
      yerYok: yerYokSozu(sahne, ders),
      klavye: sahne.kip === "klavye",
    }),
  );
}

/** Ders eldeyken gün değişti: eski hedef kalkar, şerit yeni günlerde yer olup olmadığını söyler. */
export function gunDegisti(sahne: Sahne): void {
  const ders = tutulanDers(sahne);
  if (ders) {
    hedefiSil(sahne);
    alindiYaz(sahne, ders);
  }
}

function hedefSozu(sahne: Sahne, ders: Ders, sonuc: Birakma): void {
  switch (sonuc.tur) {
    case "kendisi":
      alindiYaz(sahne, ders);
      break;
    case "tasindi":
      cubukYaz(sahne, uygulama.birakilabilir, "olur");
      break;
    case "takas":
      cubukYaz(sahne, uygulama.takasOlacak(ders, sonuc.obur), "uyari");
      break;
    case "engel":
      cubukYaz(sahne, uygulama.kisaRet(sonuc), "engel");
  }
}

/** Üstünde durulan gözü işaretler ve orada ne olacağını şeride yazar; satır dışında dersin satırını söyler. */
export function hedefle(sahne: Sahne, goz: Goz | null): void {
  const ders = tutulanDers(sahne);
  if (!ders || (goz && sahne.hedef === goz)) {
    return;
  }
  hedefiSil(sahne);
  if (goz?.sinif !== ders.sinif.id) {
    cubukYaz(sahne, uygulama.satirDisi(ders.sinif.ad), "engel");
    return;
  }
  sahne.hedef = goz;
  const sonuc = birakmaSonucu(sahne.gecmis.simdi, ders.id, goz.yer);
  hedefiBoya(sahne, goz, sonuc);
  hedefSozu(sahne, ders, sonuc);
  // Gezerken canlı bölge susar: klavyede odaklanan gözün adı orada ne olacağını, konamıyorsa nedenini söyler.
  if (sahne.kip === "klavye") {
    duyur(sahne, "");
  }
}

/** Ders yerinde kalır; `don`: alındığı günler yeniden açılır (Esc ve Vazgeç). */
export function vazgec(sahne: Sahne, { don = false }: { readonly don?: boolean } = {}): void {
  const ders = tutulanDers(sahne);
  if (!ders) {
    return;
  }
  birakildi(sahne);
  if (don) {
    gunuGoster(sahne, ders.yer?.gun ?? sahne.gun);
  }
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  yayinla(sahne);
  duyur(sahne, uygulama.vazgecildi);
}

/** Yeni haftayı gösterir: değişen dersin günü açılır, kart eski yerinden yenisine kayar. */
export function haftayiGoster(sahne: Sahne, yeni: Gecmis, degisen: readonly Ders[]): void {
  const eski = yerleriOlc(sahne);
  birakildi(sahne);
  sahne.gecmis = yeni;
  const ilk = degisen[0];
  if (ilk?.yer) {
    sahne.ogretmen = ilk.ogretmen.kod;
    gunuGoster(sahne, ilk.yer.gun);
  }
  ciz(sahne);
  kaydir(
    sahne,
    eski,
    degisen.map((d) => d.id),
  );
}

function tasi(sahne: Sahne, ders: Ders, sonuc: Konan): void {
  const takas = sonuc.tur === "takas" ? sonuc.obur : null;
  const idler = [ders.id, ...(takas ? [takas.id] : [])];
  const durum = sabitle(sonuc.durum, idler, false);
  const yeni = dersBul(durum, ders.id);
  haftayiGoster(
    sahne,
    kaydet(sahne.gecmis, durum),
    idler.map((id) => dersBul(durum, id)),
  );
  duyur(sahne, takas ? okuyucu.yerDegisti(ders, takas) : okuyucu.tasindi(yeni));
  if (yeni.yer) {
    gozBul(sahne, yeni.sinif.id, yeni.yer)?.oge.focus({ preventScroll: sahne.kip !== "klavye" });
  }
}

/** Başka bir ders oynayacaksa önce sorulur; ders bu arada elden bırakılmıştır (uygulamadaki gibi). */
function takasSor(sahne: Sahne, ders: Ders, sonuc: Extract<Konan, { tur: "takas" }>): void {
  birakildi(sahne);
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  yayinla(sahne);
  // Vazgeçilirse odak derse döner.
  if (ders.yer) {
    durakYap(sahne, gozBul(sahne, ders.sinif.id, ders.yer));
  }
  sor(sahne, `${uygulama.takasOlacak(ders, sonuc.obur)}.`, () => tasi(sahne, ders, sonuc));
}

/** Konamadı: ders elde kalır; neden şeritte yazar. */
function reddet(sahne: Sahne, goz: Goz, ders: Ders, sonuc: Engelli): void {
  sahne.suruklendi = sahne.surukleniyor;
  sahne.surukleniyor = false;
  cubuguTazele(sahne);
  hedefle(sahne, goz);
  hedefSozu(sahne, ders, sonuc);
  duyur(sahne, uygulama.retBildirimi(uygulama.ret(sonuc)));
}

/** Dersin satırı dışına bırakıldı; tıklayarak taşırken ders elde kalır, sürüklenen yerine döner. */
function satirDisi(sahne: Sahne, ders: Ders, baskaSatir: boolean): void {
  if (sahne.surukleniyor || !baskaSatir) {
    sahne.surukleniyor = false;
    vazgec(sahne);
  }
  if (baskaSatir) {
    const soz = uygulama.satirDisi(ders.sinif.ad);
    gecerkenYaz(sahne, soz);
    duyur(sahne, soz);
  }
}

/** Uygun gözse ders oraya geçer; doluysa iki dersin yer değiştirmesi sorulur. */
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
  } else if (sonuc.tur === "engel") {
    reddet(sahne, goz, ders, sonuc);
  } else if (sonuc.tur === "takas") {
    takasSor(sahne, ders, sonuc);
  } else {
    tasi(sahne, ders, sonuc);
  }
}
