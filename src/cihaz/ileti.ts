// Örnekten gelen iletinin kaynağı ve kâğıdın indirilmesi (ADR 0024).
import { GOSTERIM } from "./adres";
import type { PdfDosyasi } from "./pdf";

/**
 * İleti örneğin adresinden ve bu cihazın çerçevesinden mi geldi (saf). İkisi de aranır: çerçeve başka bir adrese
 * giderse pencere aynı kalır, köken değişir; sayfadaki başka bir pencere de örneğin adresinden yazabilir.
 */
export function ornektenMi(
  ileti: Pick<MessageEvent, "origin" | "source">,
  pencere: unknown,
): boolean {
  return ileti.origin === GOSTERIM && pencere != null && ileti.source === pencere;
}

/** İki indirme arasında en az bu kadar süre geçer. */
export const INDIRME_ARASI = 1000;

/**
 * Kâğıt indirilir mi (saf). Üç koşul birlikte aranır: cihaz önde ve canlı, ziyaretçi az önce bir şeye bastı
 * (tarayıcı bunu bilmiyorsa `undefined`: engellenmez) ve son indirmenin üstünden süre geçti. Örnek bozulsa da
 * dokunulmadan dosya indiremez; bir basışın ardından tarayıcının basışı saydığı sürece (yaklaşık 5 sn) saniyede bir indirebilir.
 */
export function indirmeIzni(durum: {
  canli: boolean;
  basildi: boolean | undefined;
  simdi: number;
  sonIndirme: number;
}): boolean {
  return durum.canli && durum.basildi !== false && durum.simdi - durum.sonIndirme >= INDIRME_ARASI;
}

let sonIndirme = Number.NEGATIVE_INFINITY;

/** İzin varsa kâğıdı indirir: çerçevenin kendi indirmesini sitenin `frame-src` kuralı Safari ve Firefox'ta durdurur. */
export function indir({ ad, veri }: PdfDosyasi, canli: boolean): void {
  const simdi = performance.now();
  const basildi = navigator.userActivation?.isActive;
  if (!indirmeIzni({ canli, basildi, simdi, sonIndirme })) return;
  sonIndirme = simdi;
  const adres = URL.createObjectURL(new Blob([veri], { type: "application/pdf" }));
  const bag = document.createElement("a");
  bag.href = adres;
  bag.download = ad;
  bag.click();
  // Tıklama indirmeyi yalnız başlatır; tarayıcı dosyayı sonra okur.
  window.setTimeout(() => URL.revokeObjectURL(adres), 30_000);
}
