// Izgarada görünen günler: ekranda ve tablette yarım hafta, telefonda tek gün. Kaç gün görüneceğini CSS söyler
// (`--cz-gun`, kap sorgusu); betik yalnız okur, günleri gösterir ve sayfayı çevirir.

import { sayfaBasi } from "./ayna-cizim";
import { gunGorunur, ortulu, parca, type Sahne, yaz } from "./sahne";
import { soz } from "./soz";

const gunSayisi = (sahne: Sahne): number => sahne.gecmis.simdi.gunSayisi;

const sonGun = ({ ilkGun, gunAdedi }: Sahne): number => ilkGun + gunAdedi - 1;

function oklariYaz(sahne: Sahne): void {
  const { onceki, sonraki } = soz.uygulama;
  const tur = sahne.gunAdedi === 1 ? "gun" : "yarim";
  const geri = parca(sahne, "onceki");
  const ileri = parca(sahne, "sonraki");
  geri.setAttribute("aria-label", onceki[tur]);
  ileri.setAttribute("aria-label", sonraki[tur]);
  // `disabled` değil: son sayfada odak düğmeden düşerdi.
  geri.setAttribute("aria-disabled", `${sahne.ilkGun === 0}`);
  ileri.setAttribute("aria-disabled", `${sonGun(sahne) >= gunSayisi(sahne) - 1}`);
}

function gunleriGoster(sahne: Sahne): void {
  for (const oge of sahne.ekran.querySelectorAll<HTMLElement>("table [data-gun]")) {
    oge.hidden = !gunGorunur(sahne, Number(oge.dataset.gun));
  }
  const baslik = sahne.ekran.querySelector("caption");
  if (baslik) {
    yaz(baslik, soz.okuyucu.tablo(sahne.ilkGun, sonGun(sahne)));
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

/** Verilen günü gösterir: zaten görünüyorsa sayfa yerinde kalır. */
export function gunuGoster(sahne: Sahne, gun: number): void {
  sahne.gun = gun;
  if (!gunGorunur(sahne, gun)) {
    sahne.ilkGun = sayfaBasi(gun, sahne.gunAdedi, gunSayisi(sahne));
  }
  yaz(parca(sahne, "aralik"), soz.uygulama.aralik(sahne.ilkGun, sonGun(sahne)));
  oklariYaz(sahne);
  gunleriGoster(sahne);
  duragiTasi(sahne);
}

/** Oklar: bir sayfa geri (-1) ya da ileri (1). Çevrilecek sayfa yoksa false. */
export function sayfaCevir(sahne: Sahne, yon: -1 | 1): boolean {
  if (yon < 0 ? sahne.ilkGun === 0 : sonGun(sahne) >= gunSayisi(sahne) - 1) {
    return false;
  }
  const gun = sahne.ilkGun + yon * sahne.gunAdedi;
  gunuGoster(sahne, Math.max(gun, 0));
  return true;
}

/** Kasa değişince (öne alma, pencere) görünüm yeniden seçilir; son bakılan gün ekranda kalır. */
export function gorunumuUydur(sahne: Sahne): void {
  const adet = Number(getComputedStyle(sahne.ekran).getPropertyValue("--cz-gun")) || 3;
  if (adet !== sahne.gunAdedi) {
    sahne.gunAdedi = adet;
    sahne.ilkGun = sayfaBasi(sahne.gun, adet, gunSayisi(sahne));
    gunuGoster(sahne, sahne.gun);
  }
}

export function gorunumuIzle(sahne: Sahne): void {
  new ResizeObserver(() => gorunumuUydur(sahne)).observe(sahne.ekran);
  gunuGoster(sahne, 0);
  gorunumuUydur(sahne);
}
