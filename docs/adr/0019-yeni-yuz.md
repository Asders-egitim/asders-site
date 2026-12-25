# 0019: Sitenin yeni yüzü ve ana sayfası

Tarih: 2026-12-25
Durum: Kabul edildi (şerit ve ana sayfanın bölümleri ADR 0020 ile değişti; ADR 0016'nın ilk ekran, sözcük bütçesi, sade alt bilgi, "kart kenarı görünür" ve sahne ölçüsü maddelerini
değiştirir; tanıtım → ürünler → Biz kimiz sırası ve ziyaretçinin kaydırdığı şerit kalır)
Kapı: 2Y

## Bağlam

Sahibi yayımlanan ana sayfayı reddetti ("en baştan adam et"), örnek olarak traggert.de'nin iri cihaz sahnesini, asctimetables.com
ve roboders.com'u gösterdi, kaliteli yazılım sitelerinden harmanlanmış bir sayfa istedi. On dört site 1440 pikselde yan yana
açıldı. Bizimki onların yanında soluktu: 52 piksellik kitap yazısı başlık, bir karta ve ilk ekrana sıkıştırılmış cihazlar, altında
biten bir sayfa.

## Karar

### Yüz (bütün sayfalar, `src/styles/yuz.css`)

- Başlık yazısı Bricolage Grotesque, 700-800; gövde IBM Plex Sans kalır. Zemin beyaz ya da koyu lacivert, vurgu ilk ürünün
  çivididir. Düğmeler hap, köşeler 20 piksel ve üstü, üst bilgi yapışkan. Markanın simgesi hafta ızgarasından dört kutudur.
- Değişiklik paketin belirteçleri üzerinden yapılır; paket kurallarının kopyası yazılmaz.

### Ana sayfa

1. **Açılış:** "Okullar için yazılım yapıyoruz.", tek cümle, iki düğme. Yanlardaki parçalar üç ürünü simgeler, bir kez yerlerine
   oturur; hareketi azaltta durağandır, 1280 pikselin altında çizilmez.
2. **Ürünler:** üç tam slayt, üstte kısa adları ve oklar. Çizelge'nin slaytında üç cihazlı sahne kendi bölümünde ve büyüktür
   (1440 pikselde ekran 880 piksel); ilk ekrana sığması gerekmez. Öbür ikisinin yalnız adı, "Hazırlanıyor" ve çizimi vardır.
3. **Üç adımda program**, 4. **Biz kimiz**, 5. **Sık sorulanlar** (kapalı), 6. tek çağrı ve ortak alt bilgi.

Ürün cümleleri ürün sayfalarındaki ve Yardım'daki cümlelerin kısasıdır; fiyat, referans, sayı ve tarih yazılmaz.

### Sözcük bütçesi

Çerçevelerin ve çizimlerin dışında görünen: açılışta en çok 45, sayfa üst ve alt bilgiyle en çok 230 (`e2e/ortak/sozcuk.spec.ts`).
Bölüm sayısı ikiden altıya çıktı; sahibi "çok yazı" istemediği için sorular kapalıdır ve hiçbir öbek iki satırı geçmez.

### Dışarıdan alınanlar

| Ne | Nereden | Lisans | Nerede |
|---|---|---|---|
| Bricolage Grotesque | fontsource, github.com/ateliertriay/bricolage | OFL-1.1 | başlıklar |
| Kitap ve kod simgeleri, oklar | Lucide | ISC | Biz kimiz, şerit |
| Yalnız kalıp (kod ve görsel alınmadı) | traggert.de (üç cihaz), toddleapp.com (adlı ürün slaytı), linear.app, cal.com, untis.at | yok | düzen |

## Değerlendirilen seçenekler

- **Eski sayfayı cilalamak:** iki tur denendi, sahibi beğenmedi.
- **Müşteri logoları ve yorumlar:** örnek sitelerin hepsinde var; bizde gerçeği yok, uydurulmaz.
- **Hazır fotoğraf (asctimetables gibi):** sayfayı eskitiyor, ürünü göstermiyor.

## Sonuçlar

- \+ Marka, ürün ve kurucular ayrı ayrı okunur; uygulama gerçek boyuna yakın görünür.
- − Ders ızgarası 768 piksel boyunda ilk ekranda görünmez, bir kaydırma ister.
- − Paketin öntanımlı yüzü ile sitenin yüzü ayrıldı: kalıcı olunca `yuz.css` pakete taşınır.
