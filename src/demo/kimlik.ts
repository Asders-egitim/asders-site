// Izgaranın başlık kimlikleri: gözleri sınıf, gün ve saat başlıklarına bağlar (`headers`). Sunucu da betik de okur.
import type { Yer } from "./cekirdek/tipler";

export const kimlik = {
  sinif: (sinif: string): string => `cz-sinif-${sinif}`,
  gun: (gun: number): string => `cz-gun-${gun}`,
  saat: ({ gun, saat }: Yer): string => `cz-saat-${gun}-${saat}`,
};

/** `yerler`: gözün kapladığı saatler (derste iki, boş gözde bir). */
export const basliklari = (sinif: string, gun: number, yerler: readonly Yer[]): string =>
  [kimlik.sinif(sinif), kimlik.gun(gun), ...yerler.map(kimlik.saat)].join(" ");
