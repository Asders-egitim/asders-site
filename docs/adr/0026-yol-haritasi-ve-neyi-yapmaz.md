# 0026: "Sırada ne var?" bir yoldur; "neyi yapmaz" iki öbektir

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
  büyük okullar ("Sonra"). "Şimdi" tek iştir ve üzerinde çalışıldığı yazar. Tarih ve sürüm numarası yazılmaz, cümleler
  gelecek zamandadır.
- **Değişmeyecekler** aynı bölümün altında üç kısa sözdür: internetsiz çalışır, bulut isteyenedir, yedek cihazda şifrelenir.
  "Göremeyiz" sözü yalnız yedek içindir: toplu e-postada alıcının adresi ve kâğıdı sunucudan geçecektir.
- **Düzen:** sıra numaralı tek yol; dolu numara ve zemin "Şimdi", boş numara ve noktalı iz "Sonra" demektir. Ayrım renge
  bırakılmaz, sözle de yazar. Geniş ekranda yatay, telefonda dikeydir. Bölümün çapası `#sirada`dır.
- **Nöbet** maddesi ve "Çizelge'yle birlikte" rozeti kalktı: nöbet yayındadır.
- **"Neyi yapmaz":** "Sırada olanlar" (yol haritasına bağlanır) ve "Alanımız dışında olanlar" (öğrenci kaydı, yoklama, ücret,
  bordro). Kararı verilmemiş işler iki öbeğe de girmez; altında "söz vermiyoruz" diye yazılır.
- **Uygun olmayan kurum** bunu yine konunun başında, kapalı kutu açmadan okur (`uygunDegil`): bugün sınıf bölme yoktur. Yol
  haritası bu sözü yumuşatmaz.
- **Sınır** (ölçümden önce kondu): bölüm en çok 150 sözcük, 1366 px'te 640 px, 390 px'te 1300 px. Sayfanın öbür sınırları
  bu bölüm sayılmadan aynen ölçülür. Yardım yanıtının 60 sözcük sınırı öbekleri de sayar.

## Değerlendirilen seçenekler

- **Eski bölümde yalnız maddeleri değiştirmek:** bugün nerede olduğumuz görünmüyordu.
- **Hazır yol haritası bileşeni:** bulunanlar React ister ya da lisanssızdır; bölüm bir sıralı liste ve stildir.
- **Yüzde ya da ilerleme çubuğu:** ölçülmeyen bir sayı olurdu.
- **Kararsız işleri "alanımız dışında" saymak:** verilmemiş bir kararı verilmiş gösterirdi.

## Sonuçlar

- \+ Okur ne üzerinde çalışıldığını, neyin sonra geldiğini ve neyin gelmeyeceğini ayrı ayrı görür.
- − Beş madde ve üç söz de sözdür: sıra değişirse sayfa aynı gün değişir (`RISKS.md`).
- − Bir iş yayımlanınca madde, "Sırada olanlar" ve ilgili Yardım yanıtları birlikte elle değişir.
- − Bölüm eskisinden uzundur.
