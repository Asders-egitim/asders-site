// Uygulamanın gösterim adresi (saf): yalnız Program ekranı, örnek okul, kayıt yok. Worker'ın CSP'si bu adrese çerçeve izni
// verir (worker/guvenlik.ts); src/cihaz/adres.test.ts ikisini karşılaştırır.
export const GOSTERIM = "https://gosterim.asders.net";

/** Uygulama tablosunu çizince gönderdiği iletinin türü. */
export const HAZIR = "gosterim-hazir";

export function cerceveAdresi(dil: string, koyu: boolean): string {
  const adres = new URL("/", GOSTERIM);
  adres.searchParams.set("gosterim", "program");
  adres.searchParams.set("tema", koyu ? "koyu" : "acik");
  adres.searchParams.set("dil", dil);
  return adres.href;
}
