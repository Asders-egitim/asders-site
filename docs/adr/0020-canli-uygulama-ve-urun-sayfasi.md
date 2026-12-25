# 0020: Gerçek uygulama cihazların içinde, kendiliğinden kayan ürünler, açık ürün sayfası

Tarih: 2026-12-25
Durum: Kabul edildi (Çizelge sayfasına bir bölüm ve odak halkasının yolu ADR 0024 ile, örnekteki sayfalar ADR 0022 ile, Çizelge sayfasının sonu ve ilkeler ADR 0021 ile değişti; ADR 0009'un yerine geçer; ADR 0014'ün sahnesini, ADR 0019'un şerit ve bölüm maddelerini, ADR 0011'in
"kapalıyken ürün sayfası derlenmez" kuralını tanıtım sayfası için değiştirir)
Kapı: 1Y

## Bağlam

Sahibi yeni yüzü beğendi ve şunları istedi: Çizelge'nin gerçek hâlinin bir kısmı bilgisayar, tablet ve telefonda dursun; ürünler
kendiliğinden kaysın, fare gelince dursun, sondan başa dönsün; Çizelge'nin kendi ayrıntılı sayfası olsun; ana sayfa markayı
anlatsın; sayfada tatlı etkileşimler olsun. O güne kadar cihazların içinde uygulamanın sitede yeniden yazılmış bir kopyası vardı.

## Karar

### Gerçek uygulama

- Uygulamanın gösterim kipi `gosterim.asders.net` adresinde durur (sahibi onayladı): yalnız Program ekranı, uydurma örnek okul,
  hiçbir şey kaydedilmez. Site onu çerçevede açar. Yeniden yazılan kopya (`src/demo`, `components/sahne`) silindi.
- Önce uygulamanın kendi görüntüsü durur; çerçeve ancak ziyaretçi dokununca (ya da fare yaklaşınca) istenir. On iki saniyede
  açılmazsa görüntü kalır ve söylenir. Sahne ekrandan çıkınca perde geri gelir.
- Güvenlik ilkesinde `frame-src` yalnız bu adresi ve Turnstile'ı tanır. İleti yalnız bu kökten ve bu çerçeveden kabul edilir.
- Telefon eninde yalnız telefon görünür; geniş ekranda üçü birden, seçilen öne gelir.

### Kayan ürünler

- Kaydırma Embla'nındır; süreyi CSS tutar: etkin adın altındaki çizgi sekiz saniyede dolar, dolunca sıradaki ürün gelir.
- Fare üstündeyken, klavye odağındayken ve şerit ekranda değilken bekler. Görünen bir durdur düğmesi vardır (WCAG 2.2.2).
  Uygulama açılınca ya da parmakla kaydırılınca bir daha kendiliğinden kaymaz. Azaltılmış harekette hiç kaymaz.

### Çizelge sayfası ürün yayımlanmadan açıktır

- `/<dil>/cizelge/` her derlemede vardır (sahibi onayladı): canlı ekran, üç adım, "Nerede ayrılıyor?" beş işi uygulamanın
  görüntüsüyle, üç kâğıt, altı kısa özellik, neyi yapmaz, sorular. Üst satırda "Çizelge" ona gider.
- Kapalıyken "Henüz yayında değil" ve "Açılınca haber verin" yazar; indirme, lisans, deneme süresi ve yardım yoktur, öbür ürün
  adresleri eskisi gibi Ürünler bölümüne gider. `tests/seo/sizinti.test.ts` bunu denetler.
- Derlemeden sonra hiçbir sayfanın anmadığı `_astro` dosyaları silinir (`scripts/derle.ts`): bileşenin bütün görüntüleri içe
  aktarması kapalı ürünün görsellerini sızdırıyordu.
- Hazırlanan iki ürünün yalnız adı bilinir; kendi sayfaları yoktur.

### Ana sayfa

Açılış, ürünler, "Nelere dikkat ediyoruz" (dokununca yanıt veren üç örnek), Biz kimiz, genel sorular, çağrı. Üç adım Çizelge
sayfasına taşındı. Sözcük sınırı aynıdır (açılışta 45, sayfada 230). Çizelge sayfası en çok 460 sözcük: ayrıntı istendi.

### Dışarıdan alınanlar

| Ne | Nereden | Lisans | Nerede |
|---|---|---|---|
| Embla Carousel | github.com/davidjerleke/embla-carousel | MIT | ürün şeridi |
| Yalnız kalıp (kod ve görsel alınmadı) | traggert.de (cihazda canlı uygulama), linear.app, cal.com | yok | düzen |

## Değerlendirilen seçenekler

- **Yeniden yazılmış kopyayı sürdürmek:** uygulama değiştikçe ayrılıyordu ve yaklaşık yedi bin satırdı.
- **Yalnız ekran görüntüsü ya da film:** denenemiyor; sahibi gerçek hâlini istedi.
- **Embla'nın kendiliğinden kaydırma eklentisi:** süre çizgisi ve dört ayrı bekleme nedeni yine bizde kalıyordu.

## Sonuçlar

- \+ Ziyaretçi uygulamanın kendisini dener; sitede sürdürülecek ikinci bir uygulama yoktur.
- − Gösterim ayrı yüklenir: uygulama değişince elle yenilenir (`RISKS.md`).
- − Şerit için yaklaşık 20 KB betik iner.
