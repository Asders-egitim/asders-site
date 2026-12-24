// Izgarada görünen günler: en geniş çerçevede bütün hafta, sonra yarım hafta, darda tek gün. Kaç gün görüneceğini CSS söyler
// (`--cz-gun`, kap sorgusu); betik yalnız okur, günleri gösterir ve sayfayı çevirir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { gunGorunur, ortulu, parca, type Sahne, yaz } from "./sahne";
import { uygunGunler, uygunGunleriYaz } from "./uygun";

const GUN_SAYISI = 6;

const sonGun = ({ ilkGun, gunAdedi }: Sahne): number => ilkGun + gunAdedi - 1;

function oklariYaz(sahne: Sahne): void {
  const { onceki, sonraki } = demoTr.uygulama;
  const tur = sahne.gunAdedi === 1 ? "gun" : "yarim";
  const geri = parca(sahne, "onceki");
  const ileri = parca(sahne, "sonraki");
  geri.setAttribute("aria-label", onceki[tur]);
  ileri.setAttribute("aria-label", sonraki[tur]);
  // `disabled` değil: son sayfada odak düğmeden düşerdi.
  geri.setAttribute("aria-disabled", `${sahne.ilkGun === 0}`);
  ileri.setAttribute("aria-disabled", `${sonGun(sahne) >= GUN_SAYISI - 1}`);
}

function gunleriGoster(sahne: Sahne): void {
  for (const oge of sahne.ekran.querySelectorAll<HTMLElement>("table [data-gun]")) {
    oge.hidden = !gunGorunur(sahne, Number(oge.dataset.gun));
  }
  const baslik = sahne.ekran.querySelector("caption");
  if (baslik) {
    yaz(baslik, demoTr.okuyucu.tablo(sahne.ilkGun, sonGun(sahne)));
  }
}

/** Tab durağı görünmeyen günde ya da bir dersin altında kalırsa aynı satırın görünen ilk gününe geçer. */
export function duragiTasi(sahne: Sahne): void {
  const durak = sahne.gozler.find((g) => g.oge.tabIndex === 0);
  if (!durak || !(durak.oge.hidden || ortulu(durak))) {
    return;
  }
  const yeni = sahne.gozler.find((g) => g.sinif === durak.sinif && g.yer.gun === sahne.ilkGun);
  durak.oge.tabIndex = -1;
  if (yeni) {
    yeni.oge.tabIndex = 0;
  }
}

/** Verilen günü içeren sayfayı gösterir. */
export function gunuGoster(sahne: Sahne, gun: number): void {
  sahne.ilkGun = Math.floor(gun / sahne.gunAdedi) * sahne.gunAdedi;
  yaz(parca(sahne, "aralik"), demoTr.uygulama.aralik(sahne.ilkGun, sonGun(sahne)));
  oklariYaz(sahne);
  gunleriGoster(sahne);
  duragiTasi(sahne);
  uygunGunleriYaz(sahne);
}

/** Oklar: bir sayfa geri (-1) ya da ileri (1). Çevrilecek sayfa yoksa false. */
export function sayfaCevir(sahne: Sahne, yon: -1 | 1): boolean {
  const gun = sahne.ilkGun + yon * sahne.gunAdedi;
  if (gun < 0 || gun >= GUN_SAYISI) {
    return false;
  }
  gunuGoster(sahne, gun);
  return true;
}

/** Elde duran dersin konabileceği sıradaki günü açar; ileride yoksa haftanın başındakini. */
export function uygunGuneGec(sahne: Sahne): boolean {
  const gunler = uygunGunler(sahne);
  const hedef = gunler.find((g) => g.gun > sahne.ilkGun) ?? gunler[0];
  if (!hedef) {
    return false;
  }
  gunuGoster(sahne, hedef.gun);
  return true;
}

/** Çerçevenin genişliği değişince görünüm yeniden seçilir; görünen ilk gün ekranda kalır. */
export function gorunumuIzle(sahne: Sahne, degisti: () => void): void {
  const bak = (): void => {
    const adet = Number(getComputedStyle(sahne.ekran).getPropertyValue("--cz-gun")) || 3;
    if (adet !== sahne.gunAdedi) {
      sahne.gunAdedi = adet;
      gunuGoster(sahne, sahne.ilkGun);
    }
    degisti();
  };
  new ResizeObserver(bak).observe(sahne.ekran);
  gunuGoster(sahne, 0);
  bak();
}
