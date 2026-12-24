// Geri alma yığını: dizme ve her elle taşıma birer adımdır.
import type { Ders, Durum } from "./tipler";

export interface Gecmis {
  readonly simdi: Durum;
  readonly onceki: readonly Durum[];
}

export const gecmisKur = (durum: Durum): Gecmis => ({ simdi: durum, onceki: [] });

export const kaydet = ({ simdi, onceki }: Gecmis, yeni: Durum): Gecmis => ({
  simdi: yeni,
  onceki: [...onceki, simdi],
});

/** Son adımı geri alır; alınacak adım yoksa null. */
export function geriAl({ onceki }: Gecmis): Gecmis | null {
  const yeni = onceki.at(-1);
  return yeni ? { simdi: yeni, onceki: onceki.slice(0, -1) } : null;
}

/** İki hafta arasında yeri değişen dersler, `sonra`daki yerleriyle. */
export const degisenler = (once: Durum, sonra: Durum): Ders[] =>
  sonra.dersler.filter((d, i) => {
    const yer = once.dersler[i]?.yer;
    return d.yer?.gun !== yer?.gun || d.yer?.saat !== yer?.saat;
  });
