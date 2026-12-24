// İstek yönlendirme: asıl adres, önizlemenin robots.txt'i, kök, sağlık, form ucu, kapalıyken ürün adresleri,
// sonra statik varlıklar.
// Ürünün açık olduğu diller parametredir; bağlama (ayardan okuma) worker/index.ts'dedir.
import { kokDili } from "./core/dil";
import { type Dil, dilSec } from "./core/iletisim";
import { onizlemeDosyasi } from "./core/onizleme";
import { urunlerBolumu, urunYolununDili } from "./core/urun";
import { asilAdres, asilaYonlendir, jsonYanit, yonlendir } from "./core/yanit";
import type { Env } from "./env";
import { iletisimUcu } from "./iletisim/ucu";

export async function yonlendirici(
  istek: Request,
  env: Env,
  urunDilleri: readonly Dil[],
): Promise<Response> {
  // http ile ya da www ön ekiyle gelen istek asıl adrese (https, ön eksiz) gider.
  const asil = asilAdres(istek.url, env.ALAN_ADI, env.HTTPS_ZORLA === "evet");
  if (asil !== null) return asilaYonlendir(asil, env.ALAN_ADI);
  const yol = new URL(istek.url).pathname;
  const onizleme = env.ONIZLEME === "evet" ? onizlemeDosyasi(yol) : null;
  if (onizleme !== null) return onizleme;
  // Kök adres tarayıcının diline gider; sayfalar /<dil>/ altındadır.
  if (yol === "/") {
    const dil = kokDili(istek.headers.get("accept-language"));
    return yonlendir(`/${dil}/`, 302, { vary: "Accept-Language" });
  }
  if (yol === "/saglik") return jsonYanit(200, { durum: "tamam" });
  if (yol === "/api/iletisim") return iletisimUcu(istek, env, { urunDilleri });
  // Kapalıyken ürün ve rehber adresleri 404 yerine geçici olarak o dilin Ürünler bölümüne gider.
  const urunDili = urunYolununDili(yol);
  if (urunDili !== undefined) {
    const dil = dilSec(urunDili, dilSec(env.ANA_DIL, "tr"));
    if (!urunDilleri.includes(dil)) return yonlendir(urunlerBolumu(dil), 302);
  }
  return env.ASSETS.fetch(istek);
}
