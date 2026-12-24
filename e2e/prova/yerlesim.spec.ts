// Yerleşim, açılış günü (sürüm bilgisi dolu): sürüme göre değişen sayfalar.
import { urunSayfalari } from "../diller";
import { yerlesimTestleri } from "../yerlesim";

yerlesimTestleri([
  "/tr/",
  "/tr/cizelge/",
  "/tr/cizelge/ozellikler/",
  "/tr/cizelge/indir/",
  "/tr/cizelge/lisans/",
  "/tr/cizelge/yardim/",
  "/tr/cizelge/yenilikler/",
  ...urunSayfalari("en"),
  ...urunSayfalari("de"),
]);
