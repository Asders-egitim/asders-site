// Bir dersi alma, göz üstünde gezdirme, bırakma, sabitleme: fare, dokunma, tıklama ve klavye aynı yoldan geçer.
// Ders kendi sınıfının satırından çıkmaz; elle konan ders yerinde sabitlenir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { type Birakma, birakmaSonucu, isaret } from "./cekirdek/birak";
import { kaydet } from "./cekirdek/gecmis";
import { dersBul, sabitle } from "./cekirdek/kurallar";
import type { Ders, Durum } from "./cekirdek/tipler";
import { bosBaslangiclar, bosNeden } from "./cekirdek/uygun";
import { TELEFON_OGRETMENI } from "./cekirdek/veri";
import { ciz, gozleriCiz } from "./ciz";
import { bildir, bildirimiKapat, cubuguTazele, cubukYaz, duyur, gecerkenYaz } from "./cubuk";
import { gunuGoster } from "./gunler";
import { hedefiBoya, hedefiSil, kuralVurgula } from "./hedef";
import { darMi, durakYap, type Goz, gozBul, gunGorunur, type Sahne } from "./sahne";
import { sor } from "./soru";

const { uygulama, okuyucu } = demoTr;

type Engelli = Extract<Birakma, { tur: "engel" }>;
type Konan = Exclude<Birakma, { tur: "engel" | "kendisi" }>;

export const tutulanDers = (sahne: Sahne): Ders | null =>
  sahne.tutulan ? dersBul(sahne.gecmis.simdi, sahne.tutulan) : null;

function birakildi(sahne: Sahne): void {
  hedefiSil(sahne);
  sahne.tutulan = null;
  sahne.secili = null;
  sahne.suruklendi = false;
  sahne.kok.removeAttribute("data-tutuyor");
  for (const { oge } of sahne.gozler) {
    oge.removeAttribute("data-isaret");
    oge.removeAttribute("data-harf");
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
    if (sonuc.tur === "takas") {
      // Boş saatte kimin oynayacağı harfiyle yazar; kendi öğretmeniyse ok yeter.
      const ayni = sonuc.obur.ogretmen.kod === ders.ogretmen.kod;
      oge.dataset.harf = ayni ? "⇄" : sonuc.obur.ogretmen.kod;
    }
    if (im === "kaynak") {
      oge.setAttribute("aria-selected", "true");
    }
  }
}

/** Görünen günlerdeki sarı işaretler, satırdaki sırasıyla ve birer kez. */
const sariIsaretler = (sahne: Sahne): string[] => [
  ...new Set(
    sahne.gozler
      .filter((g) => gunGorunur(sahne, g.yer.gun))
      .flatMap(({ oge }) => oge.dataset.harf ?? []),
  ),
];

/** Dersi alınca şeritte yazan: görünen yeşil saatler, öteki günlerdekiler ya da boş saatlerin neden almadığı;
 * sonunda sarı işaretlerin anlamı. */
function alindiSozu(sahne: Sahne, ders: Ders): string {
  const { simdi } = sahne.gecmis;
  const yerler = bosBaslangiclar(simdi, ders.id);
  const gorunen = yerler.filter((yer) => gunGorunur(sahne, yer.gun));
  const ek = uygulama.isaretEki(sariIsaretler(sahne));
  if (gorunen.length > 0) {
    return `${uygulama.yesil(sahne.kip, gorunen)}${ek}`;
  }
  if (yerler.length > 0) {
    return `${uygulama.otekiGunler(yerler)}${ek}`;
  }
  const gunler = Array.from({ length: simdi.gunSayisi }, (_, gun) => gun);
  const neden = bosNeden(
    simdi,
    ders.id,
    gunler.filter((gun) => gunGorunur(sahne, gun)),
  );
  return `${uygulama.yerYok(ders, neden)}${ek}`;
}

function alindiYaz(sahne: Sahne, ders: Ders): void {
  const varMi = sahne.gozler.some(({ oge }) =>
    ["olur", "takas"].includes(oge.dataset.isaret ?? ""),
  );
  const soz = sahne.kip === "klavye" ? uygulama.alindi(ders) : alindiSozu(sahne, ders);
  cubukYaz(sahne, soz, varMi ? "olur" : "uyari");
}

/** Dersi ele alır; sabitlenmişse oynamadığını ve nasıl çözüleceğini söyler. */
export function tut(sahne: Sahne, id: string): void {
  birakildi(sahne);
  bildirimiKapat(sahne);
  const ders = dersBul(sahne.gecmis.simdi, id);
  if (ders.sabit) {
    sahne.secili = id;
    cubuguTazele(sahne);
    duyur(sahne, uygulama.sabitlenmis(ders));
    return;
  }
  sahne.tutulan = id;
  sahne.tutulanGun = sahne.ilkGun;
  sahne.kok.setAttribute("data-tutuyor", "");
  isaretleriKoy(sahne, ders);
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  alindiYaz(sahne, ders);
  duyur(sahne, okuyucu.alindi(ders, alindiSozu(sahne, ders)));
}

/** Ders eldeyken gün değişti: eski hedef kalkar, şerit yeni günlerde yer olup olmadığını söyler. */
export function gunDegisti(sahne: Sahne): void {
  const ders = tutulanDers(sahne);
  if (ders) {
    hedefiSil(sahne);
    alindiYaz(sahne, ders);
  }
}

/** Tıklayarak ve klavyeyle taşırken cevabın başında saat yazar; dar çerçevede ve sürüklerken yazmaz. */
const cevap = (sahne: Sahne, sonuc: Birakma, soz: string): string =>
  sahne.surukleniyor || darMi(sahne) ? soz : uygulama.yerdeki(sonuc.yer, soz);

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
    case "engel": {
      const soz = darMi(sahne) ? uygulama.kisaRet(sonuc) : uygulama.ret(sonuc);
      cubukYaz(sahne, cevap(sahne, sonuc, soz), "engel");
    }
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
  kuralVurgula(sahne, sonuc);
  hedefSozu(sahne, ders, sonuc);
  // Fareyle gezerken her göz okunmaz; klavyede gözün adı okunur, yalnız reddin nedeni eklenir.
  if (sahne.kip === "klavye") {
    duyur(sahne, sonuc.tur === "engel" ? okuyucu.konamaz(sonuc) : "");
  }
}

/** Ders yerinde kalır; `don`: alındığı günler yeniden açılır (Esc ve Vazgeç). */
export function vazgec(sahne: Sahne, { don = false }: { readonly don?: boolean } = {}): void {
  if (!sahne.tutulan && !sahne.secili) {
    return;
  }
  const elde = sahne.tutulan !== null;
  birakildi(sahne);
  bildirimiKapat(sahne);
  if (don && elde) {
    gunuGoster(sahne, sahne.tutulanGun);
  }
  gozleriCiz(sahne);
  cubuguTazele(sahne);
  duyur(sahne, elde ? uygulama.vazgecildi : "");
}

/** Hafta değişti: yeniden çizilir, değişen ders görünmeyen gündeyse sayfası açılır. */
export function gosterVeCiz(sahne: Sahne, ders: Ders | undefined): void {
  birakildi(sahne);
  if (ders?.yer) {
    gunuGoster(sahne, ders.yer.gun);
  }
  ciz(sahne);
}

/** Telefondaki PDF'in öğretmeninin haftası değiştiyse duyuruya eklenir. */
export function telefonEki(once: Durum, sonra: Durum): string {
  const degisti = sonra.dersler.some(
    ({ ogretmen, yer }, i) =>
      ogretmen.kod === TELEFON_OGRETMENI &&
      (yer?.gun !== once.dersler[i]?.yer?.gun || yer?.saat !== once.dersler[i]?.yer?.saat),
  );
  return degisti ? ` ${okuyucu.guncellendi}` : "";
}

function tasi(sahne: Sahne, ders: Ders, sonuc: Konan): void {
  const yeni = dersBul(sonuc.durum, ders.id);
  const ek = telefonEki(sahne.gecmis.simdi, sonuc.durum);
  sahne.gecmis = kaydet(sahne.gecmis, sonuc.durum);
  gosterVeCiz(sahne, yeni);
  const takas = sonuc.tur === "takas" ? sonuc.obur : null;
  bildir(sahne, takas ? uygulama.takasOldu(ders, takas) : uygulama.dizildi(yeni), "geri");
  duyur(sahne, `${takas ? okuyucu.yerDegisti(ders, takas) : okuyucu.dizildiDers(yeni)}${ek}`);
  if (yeni.yer) {
    gozBul(sahne, yeni.sinif.id, yeni.yer)?.oge.focus({ preventScroll: sahne.kip !== "klavye" });
  }
}

/** Başka bir ders oynayacaksa önce sorulur; ders bu arada elden bırakılmıştır (uygulamadaki gibi). */
function takasSor(sahne: Sahne, ders: Ders, sonuc: Extract<Konan, { tur: "takas" }>): void {
  birakildi(sahne);
  gozleriCiz(sahne);
  cubuguTazele(sahne);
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
  if (sahne.suruklendi) {
    // Fare artık başka yerdedir: neden, işaretlerin anlamıyla birlikte (uygulamadaki gibi) sarı yazar.
    cubukYaz(sahne, `${uygulama.ret(sonuc)}${uygulama.isaretEki(sariIsaretler(sahne))}`, "uyari");
  } else {
    hedefSozu(sahne, ders, sonuc);
  }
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

/** Dersi yerinde sabitler ya da sabitlemesini kaldırır (şeritteki düğme ve P). */
export function sabitlemeyiCevir(sahne: Sahne, id: string): void {
  const sabit = !dersBul(sahne.gecmis.simdi, id).sabit;
  sahne.gecmis = kaydet(sahne.gecmis, sabitle(sahne.gecmis.simdi, [id], sabit));
  gosterVeCiz(sahne, undefined);
  const soz = sabit ? uygulama.dersSabitlendi : uygulama.sabitlemeKalkti;
  bildir(sahne, soz);
  duyur(sahne, soz);
}
