// Uygulamanın gösterim adresi (saf): yalnız üç sayfa (Program, Bugün, kâğıt), örnek okul, kayıt yok. Worker'ın CSP'si bu adrese çerçeve izni
// verir (worker/guvenlik.ts); src/cihaz/adres.test.ts ikisini karşılaştırır.
export const GOSTERIM = "https://gosterim.asders.net";

/** Uygulama tablosunu çizince gönderdiği iletinin türü. */
export const HAZIR = "gosterim-hazir";

/** Ziyaretçi uygulamaya ilk dokunduğunda gelen iletinin türü. */
export const DOKUNULDU = "gosterim-dokunuldu";

/**
 * Odak uygulamanın penceresine gelince ve oradan çıkınca gelen iletiler; uygulama kendi girdisini `girdi` ile bildirir
 * ("klavye" ya da "fare"). Halkanın kararı odak.ts'te (ADR 0024).
 */
export const ODAK = "gosterim-odak";
export const ODAKSIZ = "gosterim-odaksiz";

/** Uygulamanın, örnekteki kâğıdı siteye indirtmek için gönderdiği ileti; denetimi pdf.ts'te (ADR 0024). */
export const PDF = "gosterim-pdf";

/** Siteden gider: uygulamanın içi, yeniden dokunulana dek kaymaz; tekerlek ve parmak sayfayı kaydırır. */
export const UYU = "gosterim-uyu";

/** `sayfa` boşsa Program, "kagit" ise öğretmenin kâğıdı önde açılır; öbür sayfalara uygulamanın sekmelerinden geçilir. */
export function cerceveAdresi(dil: string, koyu: boolean, sayfa = ""): string {
  const adres = new URL("/", GOSTERIM);
  adres.searchParams.set("gosterim", "program");
  adres.searchParams.set("tema", koyu ? "koyu" : "acik");
  adres.searchParams.set("dil", dil);
  if (sayfa) adres.searchParams.set("sayfa", sayfa);
  return adres.href;
}
