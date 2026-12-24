// Kurulum dosyaları yayımlanmadan kurulu sürüm "gelecek" diye yazılır: kurulu sürüme bağlanan her güvencenin
// yanında sıradaki sürüm anılır. Dosyalar yayımlanınca (surum.json) bu ekler kendiliğinden kalkar.
import { siradakiSurum, yayinda } from "../../../veri/surum";

const yayimda = yayinda();

/** Kurulu sürümü anan sözün yanına: yayımlanmadıysa " (7.0 ile gelecek)", yayımlandıysa boş. */
export const gelecekEki = yayimda ? "" : ` (${siradakiSurum} ile gelecek)`;

/** Yayımlandıysa ilk söz, henüz yayımlanmadıysa ikincisi. */
export const surumeGore = (yayimlaninca: string, simdilik: string): string =>
  yayimda ? yayimlaninca : simdilik;

/** Çarşafın basım ölçüsü (varsayılan büyük yazı): ürünün ana sayfasında ve Özellikler'de aynı iki cümle. */
export const basimOlcusu = `Altı günlük haftada, varsayılan büyük yazıyla 20 sınıfa kadar bütün sınıfların haftası, öğretmen kısaltmalarıyla tek A3 kâğıda sığar${gelecekEki}. 40 öğretmenin haftası da tek A3 kâğıda sığar. Bu kâğıtlarda en küçük yazı 8 punto ve üstüdür. Bu ölçü kısa adlarla ekrandaki yerleşimden alındı, yazıcıda henüz denenmedi: uzun adlarda yazı küçülür, kâğıt sayısı artabilir.`;
