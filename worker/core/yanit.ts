// Saf yardımcılar: yanıt oluşturma. Framework, ağ ve dosya sistemi yok (docs/MIMARI.md, kural 1).
// Yalnız Web standardı Response kullanılır; bağlama ve G/Ç worker/index.ts'dedir.

/** JSON gövdeli yanıt; başlıklar ek olarak verilebilir. Önbelleğe alınmaz. */
export function jsonYanit(
  durum: number,
  govde: unknown,
  ekBasliklar: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(govde), {
    status: durum,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...ekBasliklar,
    },
  });
}

/**
 * Asıl adres: site yalnız `https://<alanAdi>` altında yayımlanır. İstek `http` ile ya da `www.` ön ekiyle
 * geldiyse aynı yolun asıl adresini döndürür; başka her durumda (asıl adres, önizleme, yerel) `null`.
 * `httpsZorla` kapalıyken yalnız `www.` ön eki düzeltilir: yerel `wrangler dev` isteği her zaman `http://<alanAdi>`
 * olarak gösterir, orada https'e çevirmek sonsuz döngü olur (wrangler.jsonc `HTTPS_ZORLA`).
 * Hedef yalnız yapılandırılmış alan adıdır: istekteki ana makine adı hedefe taşınmaz (açık yönlendirme yok).
 */
export function asilAdres(
  istekAdresi: string,
  alanAdi: string,
  httpsZorla: boolean,
): string | null {
  const adres = new URL(istekAdresi);
  const ana = adres.hostname.toLowerCase();
  if (ana !== alanAdi && ana !== `www.${alanAdi}`) return null;
  const httpsGerek = httpsZorla && adres.protocol !== "https:";
  if (!httpsGerek && ana === alanAdi) return null;
  return `https://${alanAdi}${adres.pathname}${adres.search}`;
}

/** Asıl adrese kalıcı yönlendirme; hedef yalnız `asilAdres` çıktısı olabilir. */
export function asilaYonlendir(hedef: string, alanAdi: string): Response {
  if (!hedef.startsWith(`https://${alanAdi}/`)) {
    throw new Error(`asıl adres dışına yönlendirme yok: ${hedef}`);
  }
  return new Response(null, {
    status: 301,
    headers: { location: hedef, "cache-control": "public, max-age=3600" },
  });
}

/** Yönlendirme yanıtı; hedef göreli yol olmalı (açık yönlendirme yok), öntanımlı 303 (POST sonrası GET). */
export function yonlendir(
  hedef: string,
  durum: 301 | 302 | 303 | 307 | 308 = 303,
  ekBasliklar: Record<string, string> = {},
): Response {
  if (!hedef.startsWith("/") || hedef.startsWith("//")) {
    throw new Error(`yönlendirme hedefi göreli bir yol olmalı: ${hedef}`);
  }
  return new Response(null, {
    status: durum,
    headers: { location: hedef, "cache-control": "no-store", ...ekBasliklar },
  });
}
