# 0012: İki satırlı gezinti ve tek alt bilgi

Tarih: 2026-12-23
Durum: Yerini ADR 0015 aldı (2026-12-24)
Kapı: 2Y

## Bağlam

Tek sitede (ADR 0011) ASDers sayfaları ve ürün sayfaları ayrı üst bilgi taşıyordu: İletişim'e gidince menü
değişiyor, ASDers sayfalarından ürüne gezintiyle ulaşılamıyordu. Kitlede az gören ve teknolojiyle arası
olmayan okurlar var; gizli menü ve 18 px'ten küçük yazı kullanılmaz.

## Karar

- **Genel satır her sayfada aynıdır:** "ASDers" adı (`/tr/`) ve en çok üç bağlantı. Ürün açıkken "Ders
  programı" (`/tr/cizelge/`), kapalıyken "Ürünler" (`/tr/#urunler`); ardından "Biz kimiz" (`/tr/#biz`) ve
  "İletişim". Dördüncü bağlantı 390 px'te kaydırmanın arkasında kalıyor.
- **Ürün satırı yalnız ürün sayfalarındadır** (`/tr/cizelge/…`): "ASDers Çizelge" adı, Özellikler, İndir, Lisans,
  Yardım ve "Tarayıcıda aç" (ürün ana sayfasında ikincil, öbürlerinde birincil; dokunmatik tablette yerine
  "Bağlantıyı kendinize gönderin"). Rehber kökte genel sayfadır: ürün satırı ve çivit vurgu yoktur.
- **Alt bilgi tektir:** ürün sütunu (açıkken ürün sayfaları; kapalıyken yalnız "ASDers Çizelge: haftalık ders
  programı" sözü, bağlantısız), ASDers sütunu ve açıkken Rehber. Eski ad satırı 2026-12-27'de kalktı:
  tek ad ASDers Çizelge.
- Parçalar `@asders/tarz` 0.5.1'dendir (`UstBilgi` `genel`/`urun`). Hangi bağlantının nerede olduğu tek saf
  modüldedir: `src/layouts/gezinti.ts` (`src/lib`'de olsaydı `i18n` ile klasör döngüsü kurardı).
- Ölçüler e2e ile sınanır (0.5.1): iki satır 320 px'te 164, 360 ve 390'da 128, 820 ve 1366'da 116 px'i; tek satır
  telefonda 89, geniş ekranda 61 px'i geçmez; yazı en az 18 px; yana kayma yok. Görünüm düğmesi her genişlikte üst
  bilgidedir.

## Değerlendirilen seçenekler

- **İki ayrı üst bilgi (eski hâl):** gezinti sayfadan sayfaya değişiyordu.
- **Ürün menüsünü ASDers menüsüne katmak:** yedi bağlantı dar ekrana sığmaz, gizli menü gerekirdi.
- **Rehberde de ürün satırı:** rehber ileride başka ürünler de yazabilsin diye kökte.

## Sonuçlar

- \+ Her sayfadan ürüne, iletişime ve kurucu notuna aynı yerden gidilir.
- − Ürün sayfalarında üst bilgi telefonda 119-163 px yer kaplar.
- − Paketin alt bilgisinde bağlantısız satır yok: kapalıyken `href`siz `<a>` çizilir (RISKS.md).

## Çıkış planı

İkinci ürün gelince genel satırdaki ürün bağlantısı "Ürünler"e döner; ürün satırı ürüne göre seçilir.
