// Yerleşim, ara dönemde (ürün sayfaları kapalı): bugün canlı olan bütün sayfalar.
import { YABANCI_SAYFALAR } from "../diller";
import { yerlesimTestleri } from "../yerlesim";

yerlesimTestleri([
  "/tr/",
  "/tr/cizelge/",
  "/tr/iletisim/",
  "/tr/gizlilik/",
  "/tr/kvkk/",
  "/tr/kunye/",
  "/tr/tarz/",
  "/tr/yok/",
  ...YABANCI_SAYFALAR,
]);
