// Ders eldeyken nereye konabileceği: görünen ve görünmeyen günlerdeki işaretler sayılır. Konacak yer başka
// gündeyse çubuk oraya geçmeyi söyler; gün okunun yanındaki düğme hangi günde kaç noktalı kutu olduğunu yazar,
// basınca o güne geçer.
import { demoTr } from "../i18n/tr/cizelge/demo";
import type { Isaret } from "./cekirdek/birak";
import type { Ders } from "./cekirdek/tipler";
import { darMi, type Goz, gunGorunur, ortulu, parca, type Sahne, yaz } from "./sahne";

const isaretli = ({ gozler }: Sahne, im: Isaret): Goz[] =>
  gozler.filter((g) => g.oge.dataset.isaret === im && !ortulu(g));

/** Haftada konabilecek kutu sayısı (boş ya da yer değiştiren). */
export const uygunSayisi = (sahne: Sahne): number =>
  isaretli(sahne, "olur").length + isaretli(sahne, "takas").length;

export interface UygunGun {
  readonly gun: number;
  readonly adet: number;
}

/** Görünmeyen günlerden noktalı kutusu olanlar, haftanın sırasıyla; ders elde değilken boştur. */
export function uygunGunler(sahne: Sahne): UygunGun[] {
  const adet = new Map<number, number>();
  for (const { yer } of sahne.tutulan ? isaretli(sahne, "olur") : []) {
    if (!gunGorunur(sahne, yer.gun)) {
      adet.set(yer.gun, (adet.get(yer.gun) ?? 0) + 1);
    }
  }
  return [...adet].map(([gun, n]) => ({ gun, adet: n })).sort((a, b) => a.gun - b.gun);
}

/** Çubukta hangi oka basılacağı da yazar: "‹ Sal 2 › Cum 3, Cmt 3". */
function okluGunler(sahne: Sahne): string {
  const { gunler } = demoTr.eklenen;
  const hepsi = uygunGunler(sahne);
  const once = hepsi.filter((g) => g.gun < sahne.ilkGun);
  const sonra = hepsi.filter((g) => g.gun > sahne.ilkGun);
  return [
    ...(once.length > 0 ? [`‹\u00a0${gunler(once)}`] : []),
    ...(sonra.length > 0 ? [`›\u00a0${gunler(sonra)}`] : []),
  ].join(" ");
}

/** Dersi alınca ne yapılacağı: noktalı kutu görünmüyorsa nerede olduğu. */
function yol(sahne: Sahne): { readonly soz: string; readonly var: boolean } {
  const gorunen = (g: Goz): boolean => gunGorunur(sahne, g.yer.gun);
  if (sahne.kip === "klavye" || isaretli(sahne, "olur").some(gorunen)) {
    return { soz: demoTr.uygulama.nereye(sahne.kip), var: true };
  }
  const takas = isaretli(sahne, "takas").some(gorunen);
  const soz = demoTr.eklenen.noktaYok({ gunler: okluGunler(sahne), takas });
  return { soz, var: false };
}

/** Çubuğun ders alınınca söylediği; dar çubukta ders adı yazmaz: ders ızgarada kesik çerçevelidir. */
export function alindiSozu(sahne: Sahne, ders: Ders): { soz: string; ton: "olur" | "uyari" } {
  const { soz, var: konacak } = yol(sahne);
  const ad = darMi(sahne) && sahne.kip !== "klavye" ? "" : `${demoTr.uygulama.alindi(ders)} `;
  return { soz: `${ad}${soz}`, ton: konacak ? "olur" : "uyari" };
}

/** Gün okunun yanındaki düğme. */
export function uygunGunleriYaz(sahne: Sahne): void {
  const gunler = uygunGunler(sahne);
  yaz(parca(sahne, "uygun-gunler"), demoTr.eklenen.gunler(gunler));
  parca(sahne, "uygun").hidden = gunler.length === 0;
}
