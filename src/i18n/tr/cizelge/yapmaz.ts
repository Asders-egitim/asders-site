// Ürünün yapmadıkları. Tam liste Yardım'dadır ("Kurumuma uyar mı?"): `uygunDegil` konunun
// başında açık durur, `yapmaz` sorusunun yanıtındadır; ürün ana sayfası tek cümlesini yazar. İki öbek: biri gerekiyorsa ürün kuruma uygun değildir; öbürü yalnız yapılmayan işlerdir.
import type { Madde } from "./madde";

/** Okulun kapsamı: tek cümle, her yerde aynı (site.config.json `kapsam` da bu cümleyle biter; testli). */
export const okulKapsami =
  "Seçmeli ders, sınıfı bölme ve nöbet listesi gerekmiyorsa okullar da kullanabilir.";

/** Ürün ana sayfasındaki tek cümle; yanında Yardım'ın "uyar mı" bölümüne bağlantı durur. */
export const yapmazKisa = "Seçmeli ders, sınıfı bölme ve nöbet listesi yoktur.";

export const uygunDegil: readonly Madde[] = [
  [
    "Sınıfı bölme ve seçmeli ders",
    "iki sınıfı birleştirmez, bir sınıfı gruplara bölmez, seçmeli ders düzenlemez. Her dersin bir sınıfı, bir öğretmeni olur.",
  ],
  ["Nöbet listesi", "hazırlamaz."],
  [
    "Ortak çalışma",
    "iki kişi aynı anda çalışamaz. Şubeler tek ekranda toplanmaz; ders programı bir yerden öbürüne dosyayla taşınır.",
  ],
];

/** Yapılmayan öbür işler; ayrıntıları kendi sorularındadır. */
export const yapmaz: readonly Madde[] = [
  ["Birebir ve telafi", "ayrı bölümü yoktur."],
  ["Ders süresi", "sınıfa göre değişmez."],
  ["Etüt ve deneme sınavı", "planlamaz."],
  ["Öğrenci işleri", "kayıt, yoklama, ücret takibi yapmaz."],
  ["Ek ders ücreti", "hesaplamaz."],
  ["Başka programlar", "e-Okul’a ve başkalarına bağlanmaz."],
  ["Mesaj gönderme", "kendiliğinden göndermez, siz gönderirsiniz."],
  ["Telefon uygulaması", "yoktur."],
];
