// Ürünün yapmadıkları. Ana sayfanın "Çizelge neyi yapmaz" bölümü ile Yardım'daki yanıtlar aynı sözleri
// buradan okur. İki öbek: biri gerekiyorsa ürün kuruma uygun değildir; öbürü yalnız yapılmayan işlerdir.
import type { Madde } from "./madde";

/** Okulun kapsamı: tek cümle, her yerde aynı (site.config.json `kapsam` da bu cümleyle biter; testli). */
export const okulKapsami =
  "Seçmeli ders, grup bölme, derse göre salon ve nöbet listesi gerekmiyorsa okullar da kullanabilir.";

export const uygunDegil: readonly Madde[] = [
  [
    "Grubu bölme ve seçmeli ders",
    "iki sınıfı birleştirmez, bir sınıfı gruplara bölmez, seçmeli ders düzenlemez. Her dersin bir sınıfı, bir öğretmeni olur.",
  ],
  [
    "Derse göre salon",
    "odayı derse göre seçmez, her gruba tek derslik yazılır. Laboratuvar, spor salonu, atölye ya da piyano odası aramaz.",
  ],
  ["Nöbet listesi", "hazırlamaz."],
  [
    "Ortak çalışma",
    "iki kişi aynı anda çalışamaz. Şubeler tek ekranda toplanmaz; ders programı bir yerden öbürüne dosyayla taşınır.",
  ],
];

export const yapmaz: readonly Madde[] = [
  [
    "Birebir ve telafi",
    "birebir ders için ayrı bir bölümü yoktur. Haftalık programda dersi istediğiniz güne taşırsınız. Yalnız bir günlük değişiklik “Bugün” ekranında yapılır: orada ders o günün başka saatine geçer, başka güne geçmez.",
  ],
  [
    "Ders süresi",
    "her gruba ayrı ders süresi veremezsiniz; aynı gün bütün gruplar aynı saatleri kullanır.",
  ],
  [
    "Etüt ve deneme sınavı",
    "öğrenciye etüt yazmaz, deneme sınavı planlamaz. Öğretmenin soru çözüm saatini boş bırakır.",
  ],
  ["Öğrenci işleri", "öğrenci kaydı, yoklama ve ücret takibi yapmaz."],
  ["Ek ders ücreti", "hesaplamaz. “Ay raporu”, kimin kaç kez başkasının dersine girdiğini sayar."],
  ["Başka programlar", "e-Okul’a ya da başka bir uygulamaya bağlanmaz."],
  [
    "Mesaj gönderme",
    "öğretmene ya da veliye kendiliğinden mesaj göndermez; WhatsApp’ı ya da e-postayı açar.",
  ],
  ["Telefon uygulaması", "yoktur. Çizelge bilgisayar ekranı için yapıldı."],
];

/** Yardım'daki tek liste: önce uygun olmadığı durumlar. */
export const yapmadiklari: readonly Madde[] = [...uygunDegil, ...yapmaz];
