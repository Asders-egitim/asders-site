# 0021: Çizelge sayfasında indirme yeri; "Neyi yapmaz?" ve "bilgisayarınızda durur" sözleri kalktı

Tarih: 2026-12-25
Durum: Kabul edildi (ADR 0020'nin Çizelge sayfası ve ilkeler maddelerini değiştirir)
Kapı: 2Y

## Bağlam

Sahibi üç şey istedi: Çizelge'nin kendi sayfasında indirme yeri olsun; "bilgisayarda durur, bize gelmez" ve "Neyi yapmaz?"
sözleri kalksın, çünkü uygulama başka ders programı yazılımlarının yaptıklarının çoğunu yapacak; sayfa kişi ve uzman
canlandırmalarıyla tıklanarak iyileştirilsin. Beş canlandırma siteyi görünmez tarayıcıda gezdi (gerçek kullanıcı değildir).

## Karar

- **İndirme yeri** (`components/cizelge/ana/Indir.astro`): Windows, Linux, tarayıcı ve Mac. Dosyalar yayımlanınca düğmeler
  `surum.json`'dan kendiliğinden gelir; o güne dek durum bir kez yazar ve eylem açılış haberidir. Ziyaretçinin bilgisayarına
  uyan kart işaretlenir (`lib/sistem.ts`), telefonda hiçbiri.
- **"Neyi yapmaz?"** sayfadan kalktı. Olmayan özellik var gibi yazılmaz: "Bizim kuruma uyar mı?" sorusu öne alındı ve seçmeli
  ders, sınıfı bölme ve nöbeti anar. Tam liste ürün açıkken Yardım'dadır.
- **"Bize gelmez"** sözü ana sayfadan ve sorulardan kalktı (sunucu planı var); yerine geri alma örneği geldi. Gizlilik ve Yardım
  sayfaları bugünkü gerçeği yazmayı sürdürür.
- **Deneme ve ücret** Çizelge'nin sorularında da yazar (İletişim'deki söz, tek kaynak); tutar yazmaz.
- **Özellikler** uygulamayı yapan oturumun 25 Aralık 2026 tarihli listesinden, çalıştığı görülenlerden seçildi. "864 saat"
  yerine aynı gün ölçülen 433 saatlik örnek okul yazar. Müsaitlik görüntüsü kalktı (o tablo bugünkü uygulamada yok), işi kutuda
  anlatılır. Geri alma "aynı gün içinde son 30 işlem"dir.
- **Şerit** yalnız ürün adları ekrandayken kayar: aşağıda uygulamaya bakan kişinin önünden ürün gitmez.
- **Etkileşim:** "Programı diz" gerçekten dizer; ders sürüklenip geri alınır; öne gelen cihaz geçerken üstte kalır.
- Hazırlanan ürünlerin slaytı ortalandı; yüksek karşıtlıkta seçili olan ayrılır; bekleme ve açılamama ekran okuyucuya söylenir.

## Değerlendirilen seçenekler

- **Yayımlanmış eski sürümü (5.0) indirtmek:** eski adı ve eski lisansı taşır; 7.0 beklenir.
- **"Sırada ne var" bölümü:** sahibinin kararı bekleniyor.
- **Müşteri sözü, fiyat:** gerçeği yok.

## Sonuçlar

- \+ İndirmek isteyen yerini hemen bulur; açılış günü yalnız `surum.json` dolar.
- − Üç kart açılışa kadar bekleyen bir yerdir.
- − Seçmeli ders ve nöbet sınırı artık yalnız bir sorunun içinde yazar.
