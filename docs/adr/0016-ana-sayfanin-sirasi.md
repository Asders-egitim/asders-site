# 0016: Ana sayfanın sırası: tanıtım, kayan ürünler, Biz kimiz

Tarih: 2026-12-24
Durum: Kabul edildi (ADR 0014'ün "tek eylem, söz ve düğme ilk ekrana sığar" ve pencereye göre ölçü maddelerini, ADR 0015'in yazılı görünüm düğmesini değiştirir)
Kapı: 2Y

## Bağlam

Sahibi: "açık koyu renk şeyi sadece simge olabilir … asders ilk başta kendisini tanıtmalı sonra ürünler kaymalı sonra
aşağıda biz kimiz olaiblir en altta başka şeyler vesaire." Ana sayfa ürünün başlığıyla açılıyordu; marka kendini
tanıtmıyor, ürünler altta liste olarak duruyordu. Önceki sözü de geçerlidir: uygulama ilk bakışta görünmelidir.

## Karar

### Sıra

1. **Tanıtım:** tek cümle, "ASDers, okullar, kurslar ve dershaneler için yazılım yapar." Düğme, süs ve kurucu satırı yok.
2. **Ürünler**, hemen altında, ziyaretçinin yana kaydırdığı şeritte (@asders/tarz `Serit`): "ASDers Çizelge" (canlı sahne,
   ADR 0014) ve "Sırada" (iki yazılım, iki renk alanında; yalnız adı ve "Hazırlanıyor", ekran çizilmez).
3. **Biz kimiz:** iki kurucu, ad ve görev, en çok bir cümle.
4. **En altta** tek satır iletişim ve alt bilgi. Ana sayfanın alt bilgisinde marka cümlesi yinelenmez.

### İlk ekran

- Tanıtım en çok iki satır ve 170 pikseldir. 1440×900, 1366×768, 1280×720, 390×844 ve 390×664'te ızgaranın **üç sınıf satırı
  kaydırmadan görünür**, altında en az 24 px pay kalır (`e2e/ortak/sahne.spec.ts`). Eylem 1440×900'de ilk ekrandadır;
  daha alçak pencerede kartın altındadır. ADR 0014'teki "düğme de ilk ekranda" kuralı kalkar.
- İlk ekranın sözcükleri `[data-ilk-ekran]` işaretli iki yerden ve şeridin düğmelerinden sayılır: en çok 25; sayfa en çok 170.

### Şerit

- Kendiliğinden kaymaz. Denetim iki adlı düğmedir; ok, nokta, sayaç yoktur. Ürünün adını düğme yazar, kartın başında ne
  olduğu yazar (ekran okuyucu ikisini de duyar; betiksiz hâlde ad kartta görünür).
- Sıradaki kartın renkli kenarı görünür, yazısı görünmez.
- Sahnede yapılan hiçbir iş şeridi oynatmaz: ders sürüklemek, ızgaradan başlayan parmak (`data-serit-tutma`), kartın
  içindeki düğmelerde yan oklar (`e2e/ortak/serit.spec.ts`).
- "Sırada"nın alt yarısındaki kalem izi ve şık harfleri sitenin kendi işaretidir; bir ekranı ya da özelliği göstermez.

### Ölçü

- Sahne pencereye değil karta göre ölçülür (`@container kart`, `cqw`; `src/styles/sahne-olcu.css`). Pencerenin yalnız boyu
  sorulur. 704 pikselden itibaren üç gün görünür.
- 57,5rem'den dar kartta söz ve eylem soldaki kısa cihazın altındadır.

### Üst ve alt bilgi (bütün sayfalar)

- Üstte görünüm düğmesi yalnız güneş / aydır; yazılı "Açık renk / Koyu renk" alt bilgidedir.
- Dil bağlantılarının yeri hazırdır (`dilBaglari`, `src/layouts/gezinti.ts`): `site.config.json`'da tek dil varken çizilmez.

### Dışarıdan alınanlar

| Ne | Nereden | Lisans | Nerede |
|---|---|---|---|
| Güneş-ay çizimi (uyarlandı) | web.dev theme switch, github.com/argyleink/gui-challenges | Apache-2.0 (paketin `THIRD-PARTY.md`'si) | üst bilgi |
| Hafta ızgarası (fikir; iki çizgilik CSS) | github.com/LeaVerou/css3patterns | MIT | tanıtımın sağı |
| Şeridin yapısı (kalıp; kod alınmadı) | W3C APG carousel | W3C | ürün şeridi |

## Değerlendirilen seçenekler

- **Büyük tanıtım ekranı, ürün altında:** uygulamanın tek satırı ilk ekranda kalmıyordu.
- **Üç kart ve "Önceki / Sonraki":** hazırlanan iki kart 780 piksel boş kalıyordu; iki ayrı denetim kafa karıştırıyordu.
- **Kendiliğinden kayan şerit:** ders taşırken kart değişirdi; marka kuralı da izin vermez. Pakette ayar durur, kapalıdır.

## Sonuçlar

- \+ Marka önce gelir, uygulama ilk ekranda kalır, öbür ürünler tek hareketle görünür.
- − Telefonda ızgaranın üstünden kaydıran parmak öbür karta geçmez: düğmeyle, kartın başından ya da altından geçilir.
- − 1366×768'de "Açılınca haber verin" ilk ekranın altındadır.

## Çıkış planı

Üçüncü ürünün gösterilecek ekranı olunca "Sırada" kartı bölünür: her ürün kendi kartını alır (şerit dört kart taşır).
