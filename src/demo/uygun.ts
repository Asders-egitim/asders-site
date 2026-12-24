// Ders eldeyken nereye konabileceği: görünen ve görünmeyen günlerdeki işaretler sayılır. Konacak yer başka
// gündeyse çubuk bunu söyler, gün okunun yanında hangi günde kaç noktalı kutu olduğu yazar.
import { demoTr } from "../i18n/tr/cizelge/demo";
import type { Isaret } from "./cekirdek/birak";
import type { Ders } from "./cekirdek/tipler";
import { darMi, type Goz, gunGorunur, ortulu, parca, type Sahne, yaz } from "./sahne";

const isaretli = ({ gozler }: Sahne, im: Isaret): Goz[] =>
  gozler.filter((g) => g.oge.dataset.isaret === im && !ortulu(g));

/** Haftada konabilecek kutu sayısı (boş ya da yer değiştiren). */
export const uygunSayisi = (sahne: Sahne): number =>
  isaretli(sahne, "olur").length + isaretli(sahne, "takas").length;

/** Dersi alınca ne yapılacağı: noktalı kutu görünmüyorsa nerede olduğu. */
function yol(sahne: Sahne): { readonly soz: string; readonly var: boolean } {
  const olur = isaretli(sahne, "olur");
  const gorunen = (g: Goz): boolean => gunGorunur(sahne, g.yer.gun);
  if (sahne.kip === "klavye" || olur.some(gorunen)) {
    return { soz: demoTr.uygulama.nereye(sahne.kip), var: true };
  }
  const takas = isaretli(sahne, "takas").some(gorunen);
  const soz = demoTr.eklenen.noktaYok(sahne.gunAdedi === 1, {
    baskaGunde: olur.length > 0,
    takas,
  });
  return { soz, var: false };
}

/** Çubuğun ders alınınca söylediği; dar çubukta ders adı yazmaz: ders ızgarada kesik çerçevelidir. */
export function alindiSozu(sahne: Sahne, ders: Ders): { soz: string; ton: "olur" | "uyari" } {
  const { soz, var: konacak } = yol(sahne);
  const ad = darMi(sahne) && sahne.kip !== "klavye" ? "" : `${demoTr.uygulama.alindi(ders)} `;
  return { soz: `${ad}${soz}`, ton: konacak ? "olur" : "uyari" };
}

/** Gün okunun yanı: görünmeyen günlerdeki noktalı kutular; ders elde değilken boştur. */
export function uygunGunleriYaz(sahne: Sahne): void {
  const adet = new Map<number, number>();
  for (const { yer } of sahne.tutulan ? isaretli(sahne, "olur") : []) {
    if (!gunGorunur(sahne, yer.gun)) {
      adet.set(yer.gun, (adet.get(yer.gun) ?? 0) + 1);
    }
  }
  const gunler = [...adet].map(([gun, n]) => ({ gun, adet: n })).sort((a, b) => a.gun - b.gun);
  yaz(parca(sahne, "uygun-gunler"), demoTr.eklenen.gunler(gunler));
  parca(sahne, "uygun").hidden = gunler.length === 0;
}
