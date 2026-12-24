// Worker bağlama noktası (tek yer): ürün ayarını okur, yönlendiriciyi çağırır ve HER yanıta güvenlik
// başlıklarını (CSP dahil) uygular. Saf mantık worker/core/ altındadır.
import yapilandirma from "../site.config.json";
import type { Dil } from "./core/iletisim";
import { dizinDisi } from "./core/onizleme";
import type { Env } from "./env";
import { guvenlikBasliklari } from "./guvenlik";
import { etiketiKapat } from "./onizleme";
import { yonlendirici } from "./yonlendirici";

export type { Env } from "./env";

// Ürünün açık hâli yerelde `wrangler dev --define CIZELGE_ACIK_DERLEME:true --assets build/dist-acik` ile
// denenir (e2e). Canlıda sabit tanımlı değildir: site.config.json geçer; site derlemesiyle aynı kaynak.
declare const CIZELGE_ACIK_DERLEME: boolean | undefined;
const urunAcik =
  typeof CIZELGE_ACIK_DERLEME === "boolean" ? CIZELGE_ACIK_DERLEME : yapilandirma.cizelgeAcik;
const urunDilleri = urunAcik ? (yapilandirma.cizelgeDilleri as Dil[]) : [];

export default {
  async fetch(istek: Request, env: Env): Promise<Response> {
    const yanit = guvenlikBasliklari(await yonlendirici(istek, env, urunDilleri));
    return env.ONIZLEME === "evet" ? dizinDisi(etiketiKapat(yanit)) : yanit;
  },
} satisfies ExportedHandler<Env>;
