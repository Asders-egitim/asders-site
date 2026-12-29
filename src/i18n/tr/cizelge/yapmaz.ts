// Ürünün yapmadıkları (ADR 0026). `uygunDegil` Yardım'da konunun başında açık durur: biri gerekiyorsa ürün kuruma bugün uygun
// değildir. "Neyi yapmaz?" yanıtı iki öbektir: sırada olanlar ve alanımız dışında olanlar; ayrıntıları kendi sorularındadır.
import type { Madde } from "./madde";

/** Okulun kapsamı: tek cümle, her yerde aynı (site.config.json `kapsam` da bu cümleyle biter; testli). */
export const okulKapsami = "Seçmeli ders ve sınıfı bölme gerekmiyorsa okullar da kullanabilir.";

export const uygunDegil: readonly Madde[] = [
  [
    "Sınıfı bölme ve seçmeli ders",
    "iki sınıfı birleştirmez, bir sınıfı gruplara bölmez, seçmeli ders düzenlemez. Her dersin bir sınıfı, bir öğretmeni olur.",
  ],
  [
    "Ortak çalışma",
    "iki kişi aynı anda çalışamaz. Şubeler tek ekranda toplanmaz; ders programı bir yerden öbürüne dosyayla taşınır.",
  ],
];

/** Bugün yok, sırada (ADR 0026): ana.ts `sirada` ile ve uygulamanın iş sırasıyla birlikte değişir. */
export const siradaOlan: readonly Madde[] = [
  "Bulut yedeği",
  "Hesapla giriş ve bilgisayarlar arası eşitleme",
  "Öğretmenin telefonuna bağlantı ve toplu e-posta",
  "Sınıfı bölme, seçmeli ders ve birleşik ders",
  "Başka güne telafi, çarşaf için PDF düğmesi ve istenmeyen saat işareti",
];

/** Yapılmayacak işler. */
export const alanDisi: readonly Madde[] = [
  "Öğrenci kaydı, yoklama ve ücret takibi",
  "Bordro ve ek ders ücreti",
];

/** Kararı verilmemiş işler: iki öbeğe de girmez. */
export const sozYok =
  "Şunlar için söz vermiyoruz: birebir bölümü, sınıfa göre ders süresi, e-Okul bağlantısı, deneme sınavı ve telefon uygulaması.";
