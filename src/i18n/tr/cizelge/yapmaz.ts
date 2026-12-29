// Ürünün yapmadıkları (ADR 0026). `uygunDegil` Yardım'da konunun başında açık durur: biri gerekiyorsa ürün kuruma bugün uygun
// değildir. "Neyi yapmaz?" yanıtı üç öbektir: sırada olanlar, daha sonra gelecekler ve Çizelge'nin işi olmayanlar; ayrıntıları kendi sorularındadır.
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
  "Hesap ekranı ve bilgisayarlar arası eşitleme",
  "Öğretmene telefon uygulaması, bağlantı ve toplu e-posta",
  "Şubeleri tek ekranda görme ve yetkiler",
  "Sınıfı bölme, seçmeli ve birleşik ders, sınıfa göre ders süresi",
  "Başka güne telafi, çarşaf için PDF düğmesi ve istenmeyen saat işareti",
];

/** Uzaktaki işler: ana.ts `sirada.dahaSonra` ile aynı işler. */
export const dahaSonra: readonly Madde[] = ["Birebir, etüt ve deneme sınavı", "Ek ders dökümü"];

/** Yapılmayacak işler: ders programı değildir. */
export const isiDegil: readonly Madde[] = [
  "Öğrenci kaydı, yoklama ve ücret takibi",
  "Muhasebe ve bordro",
];

/** Söz verilmeyen. */
export const sozYok =
  "Çizelge ders programı yapar. e-Okul bağlantısını araştıracağız, söz vermiyoruz.";
