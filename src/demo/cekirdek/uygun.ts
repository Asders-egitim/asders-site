// Eldeki dersin konabileceği saatler ve hiçbiri yoksa nedeni: uygulamanın şeridinde yazanların saf hâli.
import { birakmaSonucu } from "./birak";
import { dersBul, gozdeki } from "./kurallar";
import type { Durum, Engel, Yer } from "./tipler";
import { GUNDEKI_SAAT, SON_BASLANGIC } from "./veri";

const saatler = (gunler: readonly number[], sonSaat: number): Yer[] =>
  gunler.flatMap((gun) => Array.from({ length: sonSaat + 1 }, (_, saat) => ({ gun, saat })));

const butunGunler = ({ gunSayisi }: Durum): number[] =>
  Array.from({ length: gunSayisi }, (_, gun) => gun);

/** Dersin kimseyi oynatmadan başlayabileceği saatler, haftanın sırasıyla. Bir saat kaydırmak da sayılır. */
export function bosBaslangiclar(durum: Durum, id: string): Yer[] {
  const { yer } = dersBul(durum, id);
  const kalkmis = {
    ...durum,
    dersler: durum.dersler.map((d) => (d.id === id ? { ...d, yer: null } : d)),
  };
  return saatler(butunGunler(durum), SON_BASLANGIC).filter(
    (aday) =>
      !(aday.gun === yer?.gun && aday.saat === yer.saat) &&
      birakmaSonucu(kalkmis, id, aday).tur === "tasindi",
  );
}

/** Boş görünen saatler neden almıyor: çoğunda öğretmen derstedir, gelmiyordur ya da ders oraya sığmaz. */
export type BosNeden = "derste" | "gelmiyor" | "sigmaz" | Engel;

/** Görünen günlerde sınıfın boş duran saatlerinin çoğu bu dersi neden almıyor; boş saat yoksa null. */
export function bosNeden(durum: Durum, id: string, gunler: readonly number[]): BosNeden | null {
  const { ogretmen, sinif } = dersBul(durum, id);
  const bos = saatler(gunler, GUNDEKI_SAAT - 1).filter((yer) => !gozdeki(durum, sinif.id, yer));
  const derste = bos.filter(({ gun, saat }) =>
    durum.siniflar.some(
      ({ id: baska }) => gozdeki(durum, baska, { gun, saat })?.ogretmen.kod === ogretmen.kod,
    ),
  );
  const gelmiyor = bos.filter(
    (yer) =>
      !derste.includes(yer) &&
      durum.kapali.some((k) => k.ogretmen === ogretmen.kod && k.gun === yer.gun),
  );
  if (derste.length > 0 && derste.length >= gelmiyor.length) {
    return "derste";
  }
  if (gelmiyor.length > 0) {
    return "gelmiyor";
  }
  for (const yer of bos) {
    if (yer.saat > SON_BASLANGIC) {
      return "sigmaz";
    }
    const sonuc = birakmaSonucu(durum, id, yer);
    if (sonuc.tur === "engel") {
      return sonuc.neden;
    }
  }
  return null;
}
