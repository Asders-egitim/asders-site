// Haftanın ekrana çizilmesi. Kartlar taşınmaz: her gözün kartı yerinde durur, içi haftaya göre yazılır; bu
// yüzden taşırken odak düşmez ve düzen oynamaz.

import { sayfaBasi, YARIM_HAFTA } from "./ayna-cizim";
import { gozdeki, saatleri } from "./cekirdek/kurallar";
import type { Durum } from "./cekirdek/tipler";
import { BLOK } from "./cekirdek/veri";
import { cubuguTazele } from "./cubuk";
import { duragiTasi } from "./gunler";
import { basliklari } from "./kimlik";
import { type Goz, parca, type Sahne, yaz } from "./sahne";
import { soz } from "./soz";

/** Ders ilk saatinin gözünde iki sütun kaplar; ikinci saatinin gözü örtülür. */
function gozuCiz(durum: Durum, { oge, sinif, yer }: Goz): void {
  const kaplayan = gozdeki(durum, sinif, yer);
  const ders = kaplayan?.yer?.saat === yer.saat ? kaplayan : undefined;
  oge.toggleAttribute("data-ortulu", kaplayan !== undefined && !ders);
  (oge as HTMLTableCellElement).colSpan = ders ? BLOK : 1;
  oge.setAttribute("headers", basliklari(sinif, yer.gun, ders ? saatleri(yer) : [yer]));
  const kart = oge.querySelector<HTMLElement>(".cz-kart");
  const [soyad, brans] = kart?.children ?? [];
  if (kart && soyad && brans) {
    kart.hidden = !ders;
    kart.dataset.renk = `${ders?.ogretmen.renk ?? ""}`;
    kart.dataset.ders = ders?.id ?? "";
    // Ögeler yerinde kalır: basılan yazı silinseydi tıklama ızgaranın dışından gelmiş sayılırdı.
    yaz(soyad, ders?.ogretmen.soyad ?? "");
    yaz(brans, ders ? soz.kisaltma(ders.ogretmen.brans) : "");
  }
  const ad = oge.querySelector(".as-gorunmez");
  if (ad) {
    yaz(ad, soz.okuyucu.gozAdi(yer, ders, oge.dataset.sonuc));
  }
}

/** Gözlerin yazıları ve erişilebilir adları (işaretler değişince de çağrılır). */
export function gozleriCiz(sahne: Sahne): void {
  for (const goz of sahne.gozler) {
    gozuCiz(sahne.gecmis.simdi, goz);
  }
}

/** Öbür cihazlar aynı durumu gösterir. */
export function yayinla(sahne: Sahne): void {
  const { simdi } = sahne.gecmis;
  sahne.yayinla({
    hafta: simdi,
    gun: sahne.gun,
    ilkGun:
      sahne.gunAdedi === YARIM_HAFTA
        ? sahne.ilkGun
        : sayfaBasi(sahne.gun, YARIM_HAFTA, simdi.gunSayisi),
    ogretmen: sahne.ogretmen,
    elde: sahne.tutulan,
    diziliyor: sahne.diziliyor,
  });
}

/** Haftanın hâli değişti: dizme, taşıma, geri alma. */
export function ciz(sahne: Sahne): void {
  gozleriCiz(sahne);
  // `disabled` değil: geri alınacak adım bitince odak düğmeden düşerdi.
  parca(sahne, "geri").setAttribute("aria-disabled", `${sahne.gecmis.onceki.length === 0}`);
  duragiTasi(sahne);
  cubuguTazele(sahne);
  yayinla(sahne);
}
