# 0014: Cihaz sahnesi ve kapalı hâlde ürün parçası

Tarih: 2026-12-24
Durum: Kabul edildi (ADR 0011'in "canlıda ürünün hiçbir izi yok" sonucunu değiştirir)
Kapı: 1Y

## Bağlam

Sahibi canlı ana sayfada ürünün kendisini görmek istiyor: ortada ekran, sol altta tablet, sağ altta telefon; üçünde de
uygulamanın yalnız bir parçası. ADR 0011 ürün kapalıyken canlı örneğin betiğini ve stilini derlemeye almıyordu; ana
sayfada bunun yerine durağan bir tablo ve uzun sözler vardı. Bugünkü çekirdek (ADR 0009) bu iş için yeterlidir, ama
çerçevesi bütün uygulama ekranını taklit ediyordu.

## Karar

### Kapalı hâl

- Sahne (`src/components/sahne/`) iki hâlde de ana sayfadadır; ürün açıkken ürün ana sayfasının ilk ekranı da odur.
- Kapalı hâlde yasak kalanlar: ürün ve rehber sayfaları, onlara ve uygulamaya giden her adres, ekran görüntüleri, sürüm
  numarası, indirme sözü. `tests/seo/sizinti.test.ts` deseninden yalnız `data-demo` çıktı.
- Kapalı hâlde "Çizelge henüz yayında değil." ana sayfada bir kez, sahnenin sözünde durur.

### Yapı

- **Üç cihaz da denenir, tek durumla.** Bir anda tek cihaz öndedir (`data-onde`): etkileşimli tek `.cz` onun kasasındadır,
  gerçek boydadır. Öbür ikisi yanda küçük canlı görünüştür ve her biri bir düğmedir; basınca o cihaz öne gelir, öndeki
  yana geçer. Öne alma çekirdeğe dokunmaz: yalnız kasa değişir, ızgara kabın enine göre üç gün ya da tek gün gösterir.
- Başlangıçta ekran öndedir. 44rem'den dar pencerede yalnız telefon vardır; o da aynı `.cz`'dir, kasasını CSS çizer.
- Ekran ve tablet Program ızgarasıdır (üç sınıf, üç gün). Telefon tek günlük ızgaradır, altında dokunulan dersin
  öğretmeninin haftası durur.
- Küçük görünüşler çekirdeğin DOM kopyası değildir: `id`, rol, canlı bölge taşımayan ayrı çizimlerdir ve çekirdeğin
  yayınladığı `{ hafta, gun, ogretmen, elde }` durumunu yazarlar (`src/demo/ayna.ts`). Boyları `cqw` iledir: ölçekleme,
  `ResizeObserver` ve `style` özniteliği yoktur.
- **Küçük cihazlar etkileşimli hiçbir gözü örtmez:** ekranın yalnız kasa ve ayak payına binerler; e2e dikdörtgen
  kesişimini ölçer.
- Sayfa dizilmiş haftayla açılır; sunucu ve betik aynı sabitten (`baslangicHaftasi`) başlar. Betiksiz hâl aynı haftadır,
  düğmeleri görünmez.
- Çerçeveler sitenin kendi CSS çizimidir (`src/styles/sahne.css`); ortak pakette tablet yoktur ve telefon kasası dar
  ekranda kalkar. Geçişler tarayıcınındır (View Transitions, Web Animations); "hareketi azalt"ta yoktur.

## Değerlendirilen seçenekler

- **Gerçek uygulamayı `iframe` ile göstermek:** 2,5 MB, `frame-src` ve uygulamanın `frame-ancestors` kuralı değişirdi.
- **Çekirdeğin üç DOM kopyası:** yinelenen `id`, üç canlı bölge, ilk bulunana bağlanan seçiciler.
- **Kapalı hâlde yalnız görüntü:** denenemez; sahibinin istediği bu değildi.

## Sonuçlar

- \+ Canlı ana sayfa ürünü gösterir ve denetir; üç cihaz aynı haftayı gösterir ve denenir.
- − Yayımlanmamış ürünün küçük bir kopyası canlıdadır; "henüz yayında değil" sözü bu yüzden şarttır.
- − Ana sayfaya önizlemenin betiği ve stili eklenir.

## Çıkış planı

Uygulamanın kendi gösterim kipi çıkarsa ekranın içi onunla değişir; kasa, küçük görünüşler ve yayın biçimi kalır.
