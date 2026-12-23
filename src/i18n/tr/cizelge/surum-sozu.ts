// Kurulum dosyaları yayımlanmadan kurulu sürüm "gelecek" diye yazılır: kurulu sürüme bağlanan her güvencenin
// yanında sıradaki sürüm anılır. Dosyalar yayımlanınca (surum.json) bu ekler kendiliğinden kalkar.
import { siradakiSurum, yayinda } from "../../../veri/surum";

const yayimda = yayinda();

/** Kurulu sürümü anan sözün yanına: yayımlanmadıysa " (7.0 ile gelecek)", yayımlandıysa boş. */
export const gelecekEki = yayimda ? "" : ` (${siradakiSurum} ile gelecek)`;

/** Yayımlandıysa ilk söz, henüz yayımlanmadıysa ikincisi. */
export const surumeGore = (yayimlaninca: string, simdilik: string): string =>
  yayimda ? yayimlaninca : simdilik;
