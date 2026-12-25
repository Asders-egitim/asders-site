// Güvenlik başlıkları ve CSP: Worker'dan geçen HER yanıta (statik varlıklar dahil) uygulanır.
// Çerez yoktur: yanıttaki Set-Cookie bile atılır. yalnız Turnstile alanı izinlidir (ölçüm yoktur); satır içi script/stil izni yoktur (astro.config: inlineStylesheets "never").

const TURNSTILE = "https://challenges.cloudflare.com";
/** Uygulamanın gösterim adresi: cihaz sahnesinin çerçeveleri (src/cihaz/adres.ts, ADR 0020). */
const GOSTERIM = "https://gosterim.asders.net";

export const CSP = [
  "default-src 'none'",
  `script-src 'self' ${TURNSTILE}`,
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
  `connect-src 'self' ${TURNSTILE}`,
  `frame-src ${TURNSTILE} ${GOSTERIM}`,
  "form-action 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const BASLIKLAR: Record<string, string> = {
  "Content-Security-Policy": CSP,
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  // Dosyalar başka siteden gömülmez (paylaşım görselini sosyal ağlar sunucudan çeker; bundan etkilenmez).
  "Cross-Origin-Resource-Policy": "same-origin",
};

/** Yanıtın kopyasına güvenlik başlıklarını yazar; `Set-Cookie` atılır. */
export function guvenlikBasliklari(yanit: Response): Response {
  const sonuc = new Response(yanit.body, yanit);
  sonuc.headers.delete("set-cookie");
  for (const [ad, deger] of Object.entries(BASLIKLAR)) sonuc.headers.set(ad, deger);
  return sonuc;
}
