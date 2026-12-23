// Ürünün yapmadıkları. Ana sayfanın "Çizelge neyi yapmaz" listesi ile Yardım'daki "Çizelge neyi yapmaz?"
// yanıtı aynı sözleri buradan okur.
import type { Madde } from "./madde";

export const yapmadiklari: readonly Madde[] = [
  ["Nöbet listesi", "hazırlamaz."],
  [
    "Grubu bölme ve seçmeli ders",
    "iki sınıfı birleştirmez, bir sınıfı gruplara bölmez, seçmeli ders düzenlemez. Her dersin bir sınıfı, bir öğretmeni olur.",
  ],
  [
    "Birebir ve telafi",
    "birebir ders için ayrı bir bölümü yoktur. Telafiyi başka güne yazmaz; bir dersi yalnız aynı gün içinde başka saate alırsınız.",
  ],
  [
    "Derslik",
    "odayı derse göre seçmez, her gruba tek derslik yazılır. Laboratuvar, atölye ya da piyano odası aramaz.",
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
    "Ortak çalışma",
    "iki kişi aynı anda çalışamaz. Şubeler tek ekranda toplanmaz; ders programı bir yerden öbürüne dosyayla taşınır.",
  ],
  [
    "Mesaj gönderme",
    "öğretmene ya da veliye kendiliğinden mesaj göndermez. WhatsApp’ta ya da e-postada “Gönder”e siz basarsınız.",
  ],
  ["Telefon uygulaması", "yoktur. Çizelge bilgisayar ekranı için yapıldı."],
];
