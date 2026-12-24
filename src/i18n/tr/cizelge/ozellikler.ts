// Özellikler sayfası: çapalı bölümler. Bölüm sözleri ozellikler-dizme.ts ve ozellikler-kagit.ts'tedir.
import type { Bolum } from "./ozellik-tip";
import { dizmeBolumleri } from "./ozellikler-dizme";
import { kagitBolumleri } from "./ozellikler-kagit";
import { surumNotu } from "./surum-sozu";

const hepsi: readonly Bolum[] = [...dizmeBolumleri, ...kagitBolumleri];

export const ozellikler = {
  seoBaslik: "Özellikler",
  seoAciklama:
    "ASDers Çizelge dersleri nasıl dizer, gelmeyen öğretmenin yerine kimi önerir, Excel’den listeyi nasıl alır, hangi kâğıtları basar: hepsi bu sayfada.",
  baslik: "Özellikler",
  giris:
    "Tırnak içindekiler, düğme ve sekme adlarıdır." +
    surumNotu(" Çarşafın basım ölçüsü de o sürüm içindir."),
  yapmaz: "ASDers Çizelge neyi yapmaz?",
  ayrinti: "Ayrıntılar",
  /** Görüntüsü olanlar önce ve kendi satırında; öbürleri altta iki sütun. */
  gorselliler: hepsi.filter((b) => b.gorsel),
  kisalar: hepsi.filter((b) => !b.gorsel),
};
