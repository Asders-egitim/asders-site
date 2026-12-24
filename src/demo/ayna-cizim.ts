// Küçük görünüşlerin çizim verisi (saf): sunucu (components/sahne) ve betik (ayna.ts) aynı gözleri çizer.
import { gozdeki } from "./cekirdek/kurallar";
import type { Ders, Durum, Yer } from "./cekirdek/tipler";
import { GUNDEKI_SAAT } from "./cekirdek/veri";

/** Ekranda ve tablette birlikte görünen gün sayısı. */
export const YARIM_HAFTA = 3;

/** Çekirdeğin yayını: bütün cihazlar bunu gösterir. */
export interface Yayin {
  readonly hafta: Durum;
  /** Son dokunulan ya da görünen gün: telefon bu günü, ekran ve tablet bunu içeren yarım haftayı açar. */
  readonly gun: number;
  /** Son dokunulan dersin öğretmeni. */
  readonly ogretmen: string;
  /** Elde tutulan ders. */
  readonly elde: string | null;
  /** Dersler yerine oturuyor. */
  readonly diziliyor: boolean;
}

export interface AynaGozu {
  readonly yer: Yer;
  /** Bu saatte başlayan ders; iki göz kaplar. */
  readonly ders: Ders | undefined;
  /** Dersin ikinci saati: çizilmez. */
  readonly ortulu: boolean;
}

export const yarimBasi = (gun: number): number => Math.floor(gun / YARIM_HAFTA) * YARIM_HAFTA;

/** Satır satır (sınıf), gün gün, saat saat bütün gözler. */
export function aynaGozleri(hafta: Durum, ilkGun: number, gunAdedi: number): AynaGozu[] {
  return hafta.siniflar.flatMap((sinif) =>
    Array.from({ length: gunAdedi * GUNDEKI_SAAT }, (_, i) => {
      const yer = { gun: ilkGun + Math.floor(i / GUNDEKI_SAAT), saat: i % GUNDEKI_SAAT };
      const kaplayan = gozdeki(hafta, sinif.id, yer);
      const ders = kaplayan?.yer?.saat === yer.saat ? kaplayan : undefined;
      return { yer, ders, ortulu: kaplayan !== undefined && !ders };
    }),
  );
}
