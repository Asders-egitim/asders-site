// Örnekten gelen PDF iletisinin denetimi (saf, ADR 0024). Uygulama çerçevedeyken kâğıdın baytlarını siteye iletir,
// dosyayı site indirir: çerçevenin kendi `blob:` bağlantısını sitenin `frame-src` kuralı Safari ve Firefox'ta durdurur.
// Köken ve kaynak cihazlar.ts'te denetlenir; burada iletinin kendisi: tür, boy, PDF başı ve dosya adı.
import { PDF } from "./adres";

/** Bir kişinin kâğıdı bugün yaklaşık 60 KB'tır; bunun çok üstündeki ileti kâğıt değildir. */
const EN_BUYUK = 2 * 1024 * 1024;
/** "%PDF-" */
const BAS = [0x25, 0x50, 0x44, 0x46, 0x2d];
const VARSAYILAN_AD = "ders-programi.pdf";
const EN_UZUN_AD = 120;

export interface PdfDosyasi {
  ad: string;
  veri: ArrayBuffer;
}

/** Dosya adı: denetim karakterleri ve Windows'un kabul etmediği işaretler atılır, uzantı her zaman `.pdf` olur. */
export function dosyaAdi(ad: unknown): string {
  if (typeof ad !== "string") return VARSAYILAN_AD;
  const govde = ad
    .replace(/\.pdf$/i, "")
    .replace(/[\p{Cc}\p{Cf}\\/:*?"<>|]+/gu, " ")
    .replace(/\s+/g, " ")
    .replace(/^[ .]+|[ .]+$/g, "")
    .trim();
  // Harf harf kesilir: çift kodlu bir işaret ortasından bölünmesin.
  const kisa = [...govde].slice(0, EN_UZUN_AD).join("").trim();
  return kisa === "" ? VARSAYILAN_AD : `${kisa}.pdf`;
}

/** İleti bir kâğıtsa dosyası, değilse `null`. */
export function pdfDosyasi(ileti: unknown): PdfDosyasi | null {
  if (typeof ileti !== "object" || ileti === null) return null;
  const { tur, ad, veri } = ileti as Record<string, unknown>;
  if (tur !== PDF || !(veri instanceof ArrayBuffer)) return null;
  // Boyu sonradan değişebilen tampon dosyaya çevrilemez.
  if ((veri as ArrayBuffer & { resizable?: boolean }).resizable) return null;
  if (veri.byteLength > EN_BUYUK) return null;
  const bas = new Uint8Array(veri.slice(0, BAS.length));
  if (!BAS.every((bayt, i) => bas[i] === bayt)) return null;
  return { ad: dosyaAdi(ad), veri };
}
