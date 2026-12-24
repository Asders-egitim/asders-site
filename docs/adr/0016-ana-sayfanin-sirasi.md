# 0016: Ana sayfanın sırası: tanıtım, kayan ürünler, Biz kimiz

Tarih: 2026-12-24
Durum: Kabul edildi; aynı gün bağımsız denetimle güncellendi (tanıtımın ikinci satırı, oklar, sözcük sayımı, sade alt bilgi) (ADR 0014'ün "tek eylem, söz ve düğme ilk ekrana sığar" ve pencereye göre ölçü maddelerini, ADR 0015'in yazılı görünüm düğmesini değiştirir)
Kapı: 2Y

## Bağlam

Sahibi: "açık koyu renk şeyi sadece simge olabilir … asders ilk başta kendisini tanıtmalı sonra ürünler kaymalı sonra
aşağıda biz kimiz olaiblir en altta başka şeyler vesaire." Ana sayfa ürünün başlığıyla açılıyordu; marka kendini
tanıtmıyor, ürünler altta liste olarak duruyordu. Önceki sözü de geçerlidir: uygulama ilk bakışta görünmelidir.

## Karar

### Sıra

1. **Tanıtım:** tek cümle, "ASDers okullara, kurslara ve dershanelere yazılım yapar."; altında kimin kurduğu tek satır,
   "Bir öğretmen ile yazılımcı oğlu kurdu." Denetçi tanıtımı kişiliksiz bulmuştu. Düğme ve süs yok.
2. **Ürünler**, hemen altında, ziyaretçinin yana kaydırdığı şeritte (@asders/tarz `Serit`): "ASDers Çizelge" (canlı sahne,
   ADR 0014) ve "Sıradaki ürünler" (iki yazılım, iki renk alanında; yalnız adı, "Hazırlanıyor" ve simgesel bir çizim).
3. **Biz kimiz:** iki kurucu, ad ve görev, her biri kendi ders renginde bir alanda. Yakınlık yalnız tanıtımda yazar.
   Baş harfli kare yoktur: ikisi de "AS"tır, "Ad / Al" sözcük gibi okunur.
4. **En altta** tek satır iletişim ve sade alt bilgi: Künye, Gizlilik, e-posta, diller, telif (bilgisayarda tek satır, en çok
   160 px; `components/SadeAltBilgi.astro`). Öbür sayfalarda ürün bağlantılı ortak alt bilgi kalır.

### İlk ekran

- Tanıtım en çok 170 pikseldir; başlığı bilgisayarda en çok iki, telefonda üç satırdır (26 px). Alçak telefonda üç sınıf
  satırı sığsın diye başlık 22 px ve iki satır olur, sahnenin sekme satırı gizlenir. 1440×900, 1366×768, 1280×720, 390×844 ve 390×664'te ızgaranın **üç sınıf satırı
  kaydırmadan görünür**, altında en az 24 px pay kalır (`e2e/ortak/sahne.spec.ts`). Eylem 1440×900'de ilk ekrandadır;
  daha alçak pencerede kartın altındadır. ADR 0014'teki "düğme de ilk ekranda" kuralı kalkar.
- **Sözcük** (`e2e/ortak/sozcuk.spec.ts`; çerçevelerin dışı, üç dil): açılışta kaydırmadan gerçekten görünen en çok 25
  (1366×768 ve 390×844; 1440×900'de kartın tamamı ilk ekranda olduğu için orada kart sınırı, 34, geçerlidir);
  tanıtım, düğmeler ve ilk kartın tamamı (`[data-ilk-ekran]`) en çok 34; sayfa en çok 170. Önce tek sayım vardı: ilk kartın
  tamamı "ilk ekran" sayılıp 25 ile sınırlanıyordu. Kimlik satırı ve karttaki ürün adı gelince ölçü adının dediğini ölçer
  oldu, kart büyümesin diye ikinci sınır kondu.

### Şerit

- Kendiliğinden kaymaz. Denetim iki adlı düğme ve kartın kenarındaki 48 px oktur; nokta ve sayaç yoktur. Okun adı
  gidilecek kartı söyler; bilgisayarda sıradaki kartın boş kenarında, telefonda kart başlığının yanındadır, sahnenin hiçbir
  gözünü örtmez. Ok adlı düğmeye basar: şeridin betiği pakette tektir.
- Kartın başında ürünün adı, yanında soluk yazıyla ne olduğu yazar.
- Sıradaki kartın renkli kenarı görünür (bilgisayarda 96, 1280 pikselde 64, telefonda 28 px), yazısı görünmez.
- Sahnede yapılan hiçbir iş şeridi oynatmaz: ders sürüklemek, ızgaradan başlayan parmak (`data-serit-tutma`), kartın
  içindeki düğmelerde yan oklar (`e2e/ortak/serit.spec.ts`).
- "Sıradaki ürünler"deki çizimler (tahtada kalem izi, kâğıtta şıklar) sitenindir ve simgedir; bir ekranı ya da özelliği
  göstermez, ekran okuyucuya kapalıdır. Alçak bilgisayar ekranında da kesilmez. Koyuda zemin koyu, ad ve kenar kendi rengindedir.

### Ölçü

- Sahne pencereye değil karta göre ölçülür (`@container kart`, `cqw`; `src/styles/sahne-olcu.css`). Pencerenin yalnız boyu
  sorulur. 704 pikselden itibaren üç gün görünür.
- 57,5rem'den dar kartta söz ve eylem soldaki kısa cihazın altındadır.

### Üst ve alt bilgi (bütün sayfalar)

- Görünüm düğmesi üstteki güneş / aydır; yazılı "Açık renk / Koyu renk" hiçbir yerde yoktur (sahibi yalnız simge istedi).
- Dil bağlantılarının yeri hazırdır (`dilBaglari`, `src/layouts/gezinti.ts`): `site.config.json`'da tek dil varken çizilmez.

### Dışarıdan alınanlar

| Ne | Nereden | Lisans | Nerede |
|---|---|---|---|
| Güneş-ay çizimi (uyarlandı) | web.dev theme switch, github.com/argyleink/gui-challenges | Apache-2.0 (paketin `THIRD-PARTY.md`'si) | üst bilgi |
| Ok simgeleri | Lucide, lucide.dev | ISC ve MIT (`THIRD-PARTY.md`) | şeridin okları |
| Hafta ızgarası (fikir; iki çizgilik CSS) | github.com/LeaVerou/css3patterns | MIT | tanıtımın sağı |
| Şeridin yapısı (kalıp; kod alınmadı) | W3C APG carousel | W3C | ürün şeridi |

## Değerlendirilen seçenekler

- **Büyük tanıtım ekranı, ürün altında:** uygulamanın tek satırı ilk ekranda kalmıyordu.
- **Üç kart ve "Önceki / Sonraki":** hazırlanan iki kart 780 piksel boş kalıyordu; iki ayrı denetim kafa karıştırıyordu.
- **Oku ilk karta koymak:** telefonda ızgaranın, bilgisayarda yan cihazın üstüne binerdi.
- **Kendiliğinden kayan şerit:** ders taşırken kart değişirdi; marka kuralı da izin vermez. Pakette ayar durur, kapalıdır.

## Sonuçlar

- \+ Marka önce gelir, uygulama ilk ekranda kalır, öbür ürünler tek hareketle görünür.
- − Telefonda ızgaranın üstünden kaydıran parmak öbür karta geçmez: düğmeyle, kartın başından ya da altından geçilir.
- − 1366×768'de "Açılınca haber verin" ilk ekranın altındadır.

## Çıkış planı

Üçüncü ürünün gösterilecek ekranı olunca "Sırada" kartı bölünür: her ürün kendi kartını alır (şerit dört kart taşır).
