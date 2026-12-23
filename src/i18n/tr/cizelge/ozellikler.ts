// Özellikler sayfası: çapalı bölümler. Bölüm sözleri ozellikler-dizme.ts ve ozellikler-kagit.ts'tedir.
import type { Bolum } from "./ozellik-tip";
import { dizmeBolumleri } from "./ozellikler-dizme";
import { kagitBolumleri } from "./ozellikler-kagit";

const bolumler: readonly Bolum[] = [...dizmeBolumleri, ...kagitBolumleri];

export const ozellikler = {
  seoBaslik: "Özellikler",
  seoAciklama:
    "ASDers Çizelge dersleri nasıl dizer, gelmeyen öğretmenin yerine kimi önerir, Excel’den listeyi nasıl alır, hangi kâğıtları basar: hepsi bu sayfada.",
  baslik: "Özellikler",
  giris:
    "Tırnak içindekiler, ASDers Çizelge’de göreceğiniz düğmelerin ve sekmelerin (ekranın üstündeki bölüm başlıklarının) adlarıdır.",
  icindekiler: "Bu sayfadaki bölümler",
  yapmaz: "ASDers Çizelge neyi yapmaz?",
  don: "İçindekilere dön",
  bolumler,
  kapanis: {
    baslik: "Kendi sınıflarınızla deneyin",
    ikinci: "ASDers Çizelge neyi yapmaz?",
  },
};
