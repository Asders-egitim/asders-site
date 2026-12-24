# 0015: Tek satır gezinti ve kısa ürün sayfaları

Tarih: 2026-12-24
Durum: Kabul edildi (görünüm düğmesi ADR 0016 ile simge oldu; ADR 0012'nin yerini alır)
Kapı: 2Y

## Bağlam

Sahibi siteye bakınca "çok karmaşık çok yazı olmuş ne nerede belli de değil" dedi. ASDers ana sayfası ADR 0014 ile
sadeleşti; ürün sayfalarında iki gezinti satırı, 723 sözcüklük ana sayfa ve 2.052 sözcüklük Özellikler kaldı.

## Karar

### Gezinti

- Üst bilgi her sayfada **tek satırdır**: "ASDers" ve üç bağlantı. Ürün açıkken **Çizelge, Yardım, İletişim**; kapalıyken
  Ürünler, Biz kimiz, İletişim. Sağda görünüm düğmesi. Gizli menü yoktur; 390 px'te bağlantılar ikinci sıraya iner.
- Özellikler, İndir, Lisans ve Yenilikler menüde yoktur: alt bilgide dururlar; ilk üçü ve Yardım ürün ana sayfasının ilk
  ekranında, düğmenin yanındadır. Bu
  sayfalarda menüde "Çizelge" etkindir ve başlığın üstünde "Çizelge › Lisans" satırı yazar.
- Alt bilgi üç sütundur: Çizelge (kapalıyken bağlantısız söz), ASDers, e-posta.

### Sayfalar

- **Ürün ana sayfası beş bölümdür:** ilk ekran (başlık, tek satır, düğme, öbür sayfalar, uygulamanın bütün ekranı), üç adım, öğretmen gelmediyse, üç kâğıt, sorular. Çerçeve dışı en çok 260
  sözcük; bölüm başına tek fikir.
- **Özellikler:** iki sütunlu kart ızgarası: yedi kart, her birinde küçük görüntü, başlık, tek cümle, "Büyüt" ve kapalı
  "Ayrıntılar"; görüntüsüz on konu tek kapalı bölümdedir ("Daha fazlası"). En çok 160 görünen sözcük, 1366 px'te 2.900 px,
  390 px'te 5.500 px.
- **Lisans** en çok 130 görünen sözcüktür: formda üç alan görünür, isteğe bağlı beşi ve "Yazınca ne olur?" kapalıdır.
- **Yardım'da hiçbir yanıt 60 sözcüğü geçmez** (`yardim.test.ts`).
- **Yardım, İndir, Lisans, Yenilikler tek kalıptır:** solda başlık, söz ve tek eylem; sağda kapalı konular
  (`components/cizelge/ic/Konu.astro`). "Bu sayfada" listesi bu sayfalarda yoktur: konu listesi odur.
- **Rehber yazısı** ortada tek sütundur (en çok 40rem): başlık, yazar, "Kısaca", "Bu sayfada", yazı, çağrı.
- **İletişim:** form ve e-posta görünür; ne yazılacağı ve mesajın nereye gittiği kapalı kutulardadır.
- **İki çerçeve vardır:** uygulama ekranı ve kâğıt (PDF de kâğıttır). Üç adımın görüntüleri kesiksiz, okunur bir parçadır
  ve "Büyüt" ile açılır. Üç kâğıt geniş ekranda bütünüyle, telefonda hücre ortasından kesilmeyen bir parçayla görünür.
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
