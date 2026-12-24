# 0015: Tek satır gezinti ve kısa ürün sayfaları

Tarih: 2026-12-24
Durum: Kabul edildi (ADR 0012'nin yerini alır)
Kapı: 2Y

## Bağlam

Sahibi siteye bakınca "çok karmaşık çok yazı olmuş ne nerede belli de değil" dedi. ASDers ana sayfası ADR 0014 ile
sadeleşti; ürün sayfalarında iki gezinti satırı, 723 sözcüklük ana sayfa ve 2.052 sözcüklük Özellikler kaldı.

## Karar

### Gezinti

- Üst bilgi her sayfada **tek satırdır**: "ASDers" ve üç bağlantı. Ürün açıkken **Çizelge, Yardım, İletişim**; kapalıyken
  Ürünler, Biz kimiz, İletişim. Sağda görünüm düğmesi. Gizli menü yoktur; 390 px'te bağlantılar ikinci sıraya iner.
- Özellikler, İndir, Lisans ve Yenilikler menüde yoktur: alt bilgide ve ürün ana sayfasının sonunda dururlar. Bu
  sayfalarda menüde "Çizelge" etkindir ve başlığın üstünde "Çizelge › Lisans" satırı yazar.
- Alt bilgi üç sütundur: Çizelge (kapalıyken bağlantısız söz), ASDers, e-posta.

### Sayfalar

- **Ürün ana sayfası beş bölümdür:** sahne, üç adım, öğretmen gelmediyse, üç kâğıt, sorular. Çerçeve dışı en çok 260
  sözcük; bölüm başına tek fikir.
- **Özellikler:** başlık başına bir görüntü ve en çok iki cümle; gerisi kapalı "Ayrıntılar" kutusundadır. En çok 700
  görünen sözcük, 1366 px'te 5.500 px.
- **Yardım, İndir, Lisans, Yenilikler tek kalıptır:** solda başlık, söz ve tek eylem; sağda kapalı konular
  (`components/cizelge/ic/Konu.astro`). "Bu sayfada" listesi bu sayfalarda yoktur: konu listesi odur.
- Kalkan metin silinmez, doğru alt sayfaya taşınır (`tests/seo/cizelge.test.ts` yeni yerlerini sınar). Kapalı metin
  DOM'dadır: sayfa içi arama bulur, çapası açar, yazdırırken açılır.
- Üç eş parçalı bölümler 4 | 4 | 4 ızgarasındadır (`uc-es`); söz ve görüntü 5 | 7'dir.

## Değerlendirilen seçenekler

- **Ürün satırını korumak:** iki satır "ne nerede" sorusunun nedeniydi.
- **Özellikler'i sekmelere bölmek:** görünmeyen sekme aramada ve kâğıtta kaybolur, yeni betik ister.

## Sonuçlar

- \+ Her sayfada aynı üç bağlantı; bilgi sayfalarının tamamı tek ekrana sığar.
- − İndir ve Lisans'a menüden doğrudan gidilmez; bir adım uzaktadır.
- − Ayrıntıyı okumak isteyen kutuyu açar.

## Çıkış planı

İkinci ürün gelince ilk bağlantı "Ürünler"e döner, Yardım ürünün kendi sayfasına taşınır.
