// Izgarada görünen günler: geniş çerçevede yarım hafta, darda tek gün. Kaç gün görüneceğini CSS söyler
// (`--cz-gun`, kap sorgusu); betik yalnız okur, günleri gösterir ve sayfayı çevirir.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { parca, type Sahne, yaz } from "./sahne";

const GUN_SAYISI = 6;

const sonGun = ({ ilkGun, gunAdedi }: Sahne): number => ilkGun + gunAdedi - 1;
export const gorunur = (sahne: Sahne, gun: number): boolean =>
  gun >= sahne.ilkGun && gun <= sonGun(sahne);

/** Görünmeyen günlerdeki derslerin sayısı: hafta sayfalıdır, dizilenin yarısı arkada kalır. */
export function sayaciYaz(sahne: Sahne): void {
  const gizli = sahne.gecmis.simdi.dersler.filter((d) => d.yer && !gorunur(sahne, d.yer.gun));
  const oburIlk = sahne.ilkGun === 0 ? sahne.gunAdedi : 0;
  const adlar =
    sahne.gunAdedi === 1
      ? demoTr.oburGunler(GUN_SAYISI - 1)
      : demoTr.uygulama.aralik(oburIlk, oburIlk + sahne.gunAdedi - 1);
  yaz(parca(sahne, "gizli-sayi"), gizli.length > 0 ? demoTr.gizliSayaci(adlar, gizli.length) : "");
}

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
    oge.hidden = !gorunur(sahne, Number(oge.dataset.gun));
  }
  for (const tablo of sahne.ekran.querySelectorAll("table")) {
    tablo.hidden = tablo.querySelector("th[data-gun]:not([hidden])") === null;
    const baslik = tablo.querySelector("caption");
    if (baslik) {
      yaz(baslik, demoTr.okuyucu.tablo(sahne.ilkGun, sonGun(sahne)));
    }
  }
}

/** Tab durağı görünmeyen günde kalırsa aynı satırın görünen ilk gününe geçer. */
function duragiTasi(sahne: Sahne): void {
  const durak = sahne.gozler.find((g) => g.oge.tabIndex === 0);
  if (!durak?.oge.hidden) {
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
  sayaciYaz(sahne);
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
