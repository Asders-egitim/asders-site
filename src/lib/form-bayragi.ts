// Derleme değişkenlerinin okunduğu tek yer (.env.production). Paketin bileşenleri ortam okumaz.

/** Form yalnız `PUBLIC_ILETISIM_FORMU=acik` ile derlenince çizilir. */
export const formAcik = import.meta.env.PUBLIC_ILETISIM_FORMU === "acik";

/** Cloudflare'in herkese açık deneme anahtarları (1x, 2x, 3x ile başlar). */
const DENEME_ANAHTARI = /^[123]x0{5}/;
const anahtar = import.meta.env.PUBLIC_TURNSTILE_SITEKEY ?? "";

// Deneme anahtarıyla yayımlanan formda her gönderim canlıda reddedilir: derleme burada kırılır.
if (formAcik && import.meta.env.PROD && (anahtar === "" || DENEME_ANAHTARI.test(anahtar))) {
  throw new Error("İletişim formu açık ama PUBLIC_TURNSTILE_SITEKEY yok ya da deneme anahtarı.");
}

/** Herkese açık site anahtarı (sır değil). `astro dev` sırasında yoksa deneme anahtarı kullanılır. */
export const siteAnahtari = anahtar || "1x00000000000000000000AA";
