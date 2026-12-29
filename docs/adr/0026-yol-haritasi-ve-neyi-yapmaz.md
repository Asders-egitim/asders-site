# 0026: "Sırada ne var?" bir yoldur; "neyi yapmaz" üç öbektir

Tarih: 2026-12-29
Durum: Kabul edildi (ADR 0024'ün "Bölüm", "Nöbet", "Başlıklar" ve "Sınır" maddelerinin yerine geçer; 0024'ün PDF, odak ve ileti
maddeleri aynen durur)
Kapı: 1Y

## Bağlam

Sahibi sitede bildirdiğimiz eksiklerin kapanmasını ve yönümüzün görünmesini istedi. Uygulamanın iş sırası 29 Aralık'ta değişti:
önce hesap, yedek ve eşitleme, en sonda büyük okullar. Sayfa eski sırayı yazıyordu. Nöbet ürünle çıktı. Yardım'daki
"neyi yapmaz" listesi yapılacak işle hiç yapılmayacak işi ayırmıyordu.

## Karar

- **Sıra:** bulut yedeği ("Şimdi"), sonra hesap ve lisans, bilgisayarlar arası eşitleme, öğretmenin telefonu ve toplu e-posta,
  şubeler ve yönetim, büyük okullar ("Sonra"). Hesap adımı hesap ekranını da söyler. "Şimdi" tek iştir ve üzerinde çalışıldığı yazar. Tarih ve sürüm numarası yazılmaz, cümleler
  gelecek zamandadır.
- **Değişmeyecekler** aynı bölümün altında üç kısa sözdür: internetsiz çalışır, bulut isteyenedir, yedek cihazda şifrelenir.
  "Göremeyiz" sözü yalnız yedek içindir: toplu e-postada alıcının adresi ve kâğıdı sunucudan geçecektir.
- **"Daha sonra"** tek satırdır, adım değildir: birebir ve etüt, deneme sınavı, ek ders dökümü. Yalnız ders programına ait
  uzak işler girer.
- **Düzen:** sıra numaralı tek yol; dolu numara ve zemin "Şimdi", boş numara ve noktalı iz "Sonra" demektir. Ayrım renge
  bırakılmaz, sözle de yazar. Geniş ekranda yatay, telefonda dikeydir. Bölümün çapası `#sirada`dır.
- **Nöbet** maddesi ve "Çizelge'yle birlikte" rozeti kalktı: nöbet yayındadır.
- **"Neyi yapmaz":** "Sırada olanlar" (yol haritasına bağlanır), "Daha sonra" ve "Çizelge'nin işi olmayanlar" (öğrenci
  kaydı, yoklama, ücret takibi, muhasebe, bordro: Çizelge ders programı yapar). Altında e-Okul'un araştırılacağı ama söz
  verilmediği yazar. "Telefon uygulaması" ana ekrana eklenen sitedir, mağaza uygulaması değildir.
- **Uygun olmayan kurum** bunu yine konunun başında, kapalı kutu açmadan okur (`uygunDegil`): bugün sınıf bölme yoktur. Yol
  haritası bu sözü yumuşatmaz.
- **Sınır:** bölüm en çok 175 sözcük, 1366 px'te 760 px, 390 px'te 1545 px. Altı adım için ölçümden önce 185 sözcük, 760 ve
  1570 px kondu; "Daha sonra" satırı kısalınca düşürüldü, taşan metin kısaltıldı. Beş adımda sınır 150 sözcük,
  640 ve 1300 px idi. Altıncı adım ve "Daha sonra" satırı birlikte yaklaşık 25 sözcük getirir; geniş ekranda altı adım tek satırda
  durduğu için sütunlar daralır, yazılar birkaç satır uzar; telefonda bir adım yaklaşık 155 px, satır 90 px'tir. Sayfanın
  öbür sınırları bu bölüm sayılmadan aynen ölçülür. Yardım yanıtının 60 sözcük sınırı öbekleri de sayar.

## Değerlendirilen seçenekler

- **Eski bölümde yalnız maddeleri değiştirmek:** bugün nerede olduğumuz görünmüyordu.
- **Hazır yol haritası bileşeni:** bulunanlar React ister ya da lisanssızdır; bölüm bir sıralı liste ve stildir.
- **Yüzde ya da ilerleme çubuğu:** ölçülmeyen bir sayı olurdu.
- **Birebir, etüt ve deneme sınavını da adım yapmak:** yol uzar, yakın işle uzak iş aynı ağırlıkta görünürdü.
## Sonuçlar

- \+ Okur ne üzerinde çalışıldığını, neyin sonra, neyin daha sonra geldiğini ayrı ayrı görür.
- − Altı adım, "Daha sonra" satırı ve üç söz de sözdür: sıra değişirse sayfa aynı gün değişir (`RISKS.md`).
- − Bir iş yayımlanınca madde, "Sırada olanlar" ve ilgili Yardım yanıtları birlikte elle değişir.
- − Bölüm eskisinden uzundur.
