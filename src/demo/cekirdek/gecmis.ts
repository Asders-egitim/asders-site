// Geri alma ve ileri alma yığını: dizme, her elle taşıma ve sabitleme birer adımdır.
import type { Durum } from "./tipler";

export interface Gecmis {
  readonly simdi: Durum;
  readonly onceki: readonly Durum[];
  readonly sonraki: readonly Durum[];
}

export const gecmisKur = (durum: Durum): Gecmis => ({ simdi: durum, onceki: [], sonraki: [] });

/** Yeni adım geri alınmış adımları siler. */
export const kaydet = ({ simdi, onceki }: Gecmis, yeni: Durum): Gecmis => ({
  simdi: yeni,
  onceki: [...onceki, simdi],
  sonraki: [],
});

/** Son adımı geri alır; alınacak adım yoksa null. */
export function geriAl({ simdi, onceki, sonraki }: Gecmis): Gecmis | null {
  const yeni = onceki.at(-1);
  return yeni ? { simdi: yeni, onceki: onceki.slice(0, -1), sonraki: [simdi, ...sonraki] } : null;
}

/** Son geri alınan adımı yeniden yapar; yoksa null. */
export function ileriAl({ simdi, onceki, sonraki }: Gecmis): Gecmis | null {
  const [yeni, ...kalan] = sonraki;
  return yeni ? { simdi: yeni, onceki: [...onceki, simdi], sonraki: kalan } : null;
}

/** İki hafta arasındaki adım: bildirimin ne diyeceği buna göre seçilir. */
export type Adim =
  | { readonly tur: "dizildi"; readonly saat: number }
  | { readonly tur: "tasindi"; readonly dersler: Durum["dersler"] }
  | { readonly tur: "sabitlendi" | "cozuldu"; readonly dersler: Durum["dersler"] };

export function adimBul(once: Durum, sonra: Durum): Adim {
  const eski = (i: number) => once.dersler[i];
  const tasinan = sonra.dersler.filter((d, i) => {
    const yer = eski(i)?.yer;
    return d.yer?.gun !== yer?.gun || d.yer?.saat !== yer?.saat;
  });
  if (once.dersler.every((d) => d.yer === null)) {
    return { tur: "dizildi", saat: tasinan.length * 2 };
  }
  if (tasinan.length > 0) {
    return { tur: "tasindi", dersler: tasinan };
  }
  const dersler = sonra.dersler.filter((d, i) => d.sabit !== eski(i)?.sabit);
  return { tur: dersler.some((d) => d.sabit) ? "sabitlendi" : "cozuldu", dersler };
}
