// Sürüm bilgisi (surum.json): yayında güncellenir. Boş alan sitede çizilmez; şema bozuk veriyi derlemede kırar.
// İndirme bağlantısı her zaman sabit sürüme gider: sürüm boşsa bağlantı da indirme düğmesi de yoktur.
import { z } from "astro/zod";
import ham from "./surum.json";

const KOK = "https://github.com/AlparslanSemiz/Mozaik/releases/download/";

const tarih = z.union([z.literal(""), z.iso.date()]);

export const surumSemasi = z
  .object({
    /** GitHub etiketi "v" + bu değerdir. */
    surum: z.union([z.literal(""), z.string().regex(/^\d+\.\d+\.\d+$/)]),
    tarih,
    /** Yenilikler sayfasındaki sürümlerin tarihleri. */
    gecmis: z.array(z.object({ surum: z.string().regex(/^\d+\.\d+$/), tarih }).strict()),
    dosyalar: z.array(
      z
        .object({
          kimlik: z.enum(["windows", "windows-tasinabilir", "linux", "tek-dosya"]),
          ad: z.string().regex(/^[\w.-]+$/),
          sistem: z.string().min(1),
          boyut: z.string(),
          sha256: z.union([z.literal(""), z.string().regex(/^[0-9a-fA-F]{64}$/)]),
        })
        .strict(),
    ),
  })
  .strict();

export type Surum = z.infer<typeof surumSemasi>;
export type Dosya = Surum["dosyalar"][number];
export type DosyaKimligi = Dosya["kimlik"];

export const surum: Surum = surumSemasi.parse(ham);

export function dosya(kimlik: DosyaKimligi): Dosya {
  const bulunan = surum.dosyalar.find((d) => d.kimlik === kimlik);
  if (!bulunan) throw new Error(`surum.json içinde dosya yok: ${kimlik}`);
  return bulunan;
}

/** Yayımlanmış sürüm yazılı mı? Yazılı değilse indirme düğmesi de "indirin" adımı da basılmaz. */
export function yayinda(etiket: string = surum.surum): boolean {
  return etiket !== "";
}

/** Sıradaki sürümün kısa adı (Yenilikler listesinin ilki). */
export const siradakiSurum: string = surum.gecmis[0]?.surum ?? "";

/** Bu sürüm sıradaki sürüm ve henüz yayımlanmadı mı? (`etiket`: yayımlanmış "7.0.0" ya da boş.) */
export function bekleyenSurum(ad: string, etiket: string = surum.surum): boolean {
  return ad === siradakiSurum && !etiket.startsWith(`${ad}.`);
}

/** Dosyanın sabit sürümdeki adresi; yayımlanmış sürüm yazılı değilse `undefined`. */
export function indirmeBaglantisi(d: Dosya, etiket: string = surum.surum): string | undefined {
  return etiket === "" ? undefined : `${KOK}v${etiket}/${d.ad}`;
}

/** Yenilikler'deki bir sürümün tarihi; yazılı değilse boş. */
export function surumTarihi(ad: string): string {
  return surum.gecmis.find((g) => g.surum === ad)?.tarih ?? "";
}
