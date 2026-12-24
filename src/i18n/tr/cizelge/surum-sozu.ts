// Kurulum dosyaları yayımlanmadan kurulu sürüm "gelecek" diye yazılır: sayfa başına bir kez, sayfanın girişinde
// (`surumNotu`). Satır içinde sürüm numarası yinelenmez. Dosyalar yayımlanınca (surum.json) notlar
// kendiliğinden kalkar.
import { siradakiSurum, yayinda } from "../../../veri/surum";

const yayimda = yayinda();

/** Yayımlandıysa ilk söz, henüz yayımlanmadıysa ikincisi. */
export const surumeGore = (yayimlaninca: string, simdilik: string): string =>
  yayimda ? yayimlaninca : simdilik;

/** Sayfanın girişine eklenen tek not; `ek`, o sayfada aynı sürüme bağlı öbür iş. Yayımlanınca boş. */
export const surumNotu = (ek = ""): string =>
  surumeGore(
    "",
    ` Bilgisayara kurulan sürüm ${siradakiSurum} ile gelecek; bugün tarayıcıda kullanılır.${ek}`,
  );

/** Çarşafın basım ölçüsü (varsayılan büyük yazı); yalnız Özellikler'de. Kaynak: uygulamanın basım ölçüleri. */
export const basimOlcusu =
  "Altı günlük haftada 20 sınıfa ya da 40 öğretmene kadar çarşaf, en küçük yazısı 8 punto kalarak tek A3 kâğıda sığar. Bunu kısa adlarla ekranda ölçtük, yazıcıda denemedik; uzun adlarda yazı küçülür, sayfa artabilir.";
