// İstek yönlendirme: asıl adres, önizlemenin robots.txt'i, kök, sağlık, form ucu, kapalıyken ürün adresleri,
// sonra statik varlıklar.
// Ürünün açık olup olmadığı parametredir; bağlama (ayardan okuma) worker/index.ts'dedir.
import { onizlemeDosyasi } from "./core/onizleme";
import { urunlerBolumu, urunYoluMu } from "./core/urun";
import { asilAdres, asilaYonlendir, jsonYanit, yonlendir } from "./core/yanit";
import type { Env } from "./env";
import { iletisimUcu } from "./iletisim/ucu";

export async function yonlendirici(istek: Request, env: Env, urunAcik: boolean): Promise<Response> {
  // http ile ya da www ön ekiyle gelen istek asıl adrese (https, ön eksiz) gider.
  const asil = asilAdres(istek.url, env.ALAN_ADI, env.HTTPS_ZORLA === "evet");
  if (asil !== null) return asilaYonlendir(asil, env.ALAN_ADI);
  const yol = new URL(istek.url).pathname;
  const onizleme = env.ONIZLEME === "evet" ? onizlemeDosyasi(yol) : null;
  if (onizleme !== null) return onizleme;
  // Kök adres ana dile gider; sayfalar /<dil>/ altındadır.
  if (yol === "/") return yonlendir(`/${env.ANA_DIL}/`, 301);
  if (yol === "/saglik") return jsonYanit(200, { durum: "tamam" });
  if (yol === "/api/iletisim") return iletisimUcu(istek, env, { urunAcik });
  // Kapalıyken ürün ve rehber adresleri 404 yerine geçici olarak ana sayfadaki Ürünler bölümüne gider.
  if (!urunAcik && urunYoluMu(yol)) return yonlendir(urunlerBolumu(env.ANA_DIL), 302);
  return env.ASSETS.fetch(istek);
}
