// Derleme değişkenlerinin okunduğu tek yer (.env.production). Paketin bileşenleri ortam okumaz.
import { siteAnahtariSec } from "@asders/tarz/form/anahtar";

/** Form yalnız `PUBLIC_ILETISIM_FORMU=acik` ile derlenince çizilir. */
export const formAcik = import.meta.env.PUBLIC_ILETISIM_FORMU === "acik";

/** Herkese açık site anahtarı (sır değil). Açık formda deneme anahtarıyla üretim derlemesi kırılır. */
export const siteAnahtari = siteAnahtariSec({
  anahtar: import.meta.env.PUBLIC_TURNSTILE_SITEKEY,
  formAcik,
  uretim: import.meta.env.PROD,
});
