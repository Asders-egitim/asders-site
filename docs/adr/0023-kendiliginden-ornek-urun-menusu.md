# 0023: Örnek düğmesiz açılır, üst satırda ürün listesi, alt bilgi yenilenir

Tarih: 2026-12-25
Durum: Kabul edildi (ADR 0020'nin "çerçeve ancak dokununca istenir" ve ADR 0015'in "üç bağlantı" maddelerini, ADR 0017'nin alt
bilgideki dil adlarını değiştirir)
Kapı: 2Y

## Bağlam

Sahibi örneğin "Canlı deneyin"e basmadan da denenebilmesini, başka yerlerin de etkileşimli olmasını, üstte seçilebilir bir
"Ürünler" sekmesini, alt bilginin güzelleşmesini ve orada dil değiştirme olmamasını istedi.

## Karar

- **Örnek:** sahne ekrandayken ziyaretçi sayfada ilk kıpırdadığında (fare, parmak, kaydırma, klavye) öndeki cihazda uygulama
  kendiliğinden açılır; hiç kıpırdamayan ziyaretçi için istek gitmez. Düğme, uygulama gelene ya da açılamayana dek durur.
- **Kaydırma tuzağı yok:** dokunulana dek uygulamanın içi kaymaz; tekerlek ve parmak sayfayı kaydırır. İlk dokunuşta içi de
  kayar, fare ya da sahne ayrılınca yeniden durur (`gosterim-dokunuldu`, `gosterim-uyu` iletileri). Şerit de o zaman durur.
- **"Öğretmen gelmeyince kim girer?"** bölümünde görüntü yerine Bugün sayfası canlı durur. **Üç adım** kartlarında öğretmene
  dokununca haftada onun dersleri, kâğıtta onun günleri görünür; kâğıt örnek haftadan hesaplanır.
  Satırlar düğme olduğu için artık ekran okuyucuya açıktır; örnek adlar sözcük bütçesinde yine çizim sayılır.
- **Üst satır:** Ürünler listesi, Biz kimiz (ürün açıkken Yardım), İletişim. Liste `<details>`'tir, betiksiz de açılır; üç
  ürünü de gösterir, hazırlananlar ana sayfadaki yerlerine gider. Paketin üst bilgisinde liste olmadığı için satır sitede kurulur.
- **Alt bilgi:** solda marka ve sözü, yanında üç sütun, altta telif. Dil yalnız üsttedir.

## Değerlendirilen seçenekler

- **Üst satırda "İndir" ya da "Fiyat":** indirilecek dosya ve fiyat yayımlanmadı; indirme yeri ürün sayfasındadır.
- **Örneği sayfa açılır açılmaz istemek:** hiç bakmayan ziyaretçiye de 2,8 MB açar.

## Sonuçlar

- \+ Ziyaretçi bir şeye basmadan uygulamanın içindedir; sayfayı kaydırması engellenmez.
- − Örneğe bakan her ziyaretçi uygulamayı indirir (tarayıcı bir saat saklar).
