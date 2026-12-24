// Geri alma yığını: dizmeden ve her elle taşımadan önceki hafta saklanır.
import type { Durum } from "./tipler";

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
  const simdi = onceki.at(-1);
  return simdi ? { simdi, onceki: onceki.slice(0, -1) } : null;
}
