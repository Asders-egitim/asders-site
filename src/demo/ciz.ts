// Haftanın ekrana çizilmesi. Kartlar taşınmaz: her gözün kartı yerinde durur, içi haftaya göre yazılır; bu
// yüzden taşırken odak düşmez ve düzen oynamaz.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { dizilmeyenSaat, gozdeki, saatleri } from "./cekirdek/kurallar";
import type { Durum } from "./cekirdek/tipler";
import { BLOK } from "./cekirdek/veri";
import { cubuguTazele } from "./cubuk";
import { duragiTasi } from "./gunler";
import { basliklari } from "./kimlik";
import { dizildiMi, type Goz, parca, type Sahne, yaz } from "./sahne";

/** Ders ilk saatinin gözünde iki sütun kaplar; ikinci saatinin gözü örtülür. */
function gozuCiz(durum: Durum, { oge, sinif, yer }: Goz, dizili: boolean): void {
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
    // Ögeler yerinde kalır: basılan yazı silinseydi tıklama ızgaranın dışından gelmiş sayılırdı.
    yaz(soyad, ders?.ogretmen.soyad ?? "");
    yaz(brans, ders ? demoTr.kisaltma(ders.ogretmen.brans) : "");
  }
  oge.toggleAttribute("data-sabit", ders?.sabit === true);
  const igne = oge.querySelector<HTMLElement>(".cz-igne");
  if (igne) {
    igne.hidden = !ders?.sabit;
  }
  const ad = oge.querySelector(".as-gorunmez");
  if (ad) {
    yaz(ad, dizili ? demoTr.okuyucu.gozAdi(yer, ders, oge.dataset.isaret) : "");
  }
}

/** Gözlerin yazıları ve erişilebilir adları (işaretler değişince de çağrılır). */
export function gozleriCiz(sahne: Sahne): void {
  const dizili = dizildiMi(sahne);
  for (const goz of sahne.gozler) {
    gozuCiz(sahne.gecmis.simdi, goz, dizili);
  }
}

/** Izgara dizilince tek Tab durağı olan bir "grid", boşken düz tablodur. */
function rolleriYaz(sahne: Sahne, dizili: boolean): void {
  const tablo = sahne.ekran.querySelector("table");
  if (dizili) {
    tablo?.setAttribute("role", "grid");
  } else {
    tablo?.removeAttribute("role");
  }
  const durak = sahne.gozler.find((g) => g.oge.tabIndex === 0 && !g.oge.hidden);
  for (const goz of sahne.gozler) {
    if (dizili) {
      goz.oge.tabIndex = goz === (durak ?? sahne.gozler[0]) ? 0 : -1;
    } else {
      goz.oge.removeAttribute("tabindex");
    }
  }
}

/** Her ders dizilince dizilmeyen dersler kalkar (uygulamadaki gibi); yeri satırlara geçer, çerçevenin boyu değişmez. */
function dizilmeyenleriCiz(sahne: Sahne, kalan: number): void {
  yaz(parca(sahne, "havuz-basi"), demoTr.uygulama.dizilmeyenler(kalan));
  parca(sahne, "havuz").hidden = kalan === 0;
}

/** Haftanın hâli değişti: dizme, taşıma, geri alma, baştan başlama. */
export function ciz(sahne: Sahne): void {
  const { simdi, onceki, sonraki } = sahne.gecmis;
  const dizili = dizildiMi(sahne);
  sahne.kok.toggleAttribute("data-dizildi", dizili);
  rolleriYaz(sahne, dizili);
  gozleriCiz(sahne);
  dizilmeyenleriCiz(sahne, dizilmeyenSaat(simdi));
  parca(sahne, "dugme").hidden = dizili;
  parca(sahne, "bastan").hidden = !dizili;
  parca(sahne, "geri").toggleAttribute("disabled", onceki.length === 0);
  parca(sahne, "ileri").toggleAttribute("disabled", sonraki.length === 0);
  duragiTasi(sahne);
  cubuguTazele(sahne);
  sahne.izle(dizili ? simdi : null);
}

/** Bütün derslerin saat sayısı. */
export const toplamSaat = ({ dersler }: Durum): number => dersler.length * BLOK;
