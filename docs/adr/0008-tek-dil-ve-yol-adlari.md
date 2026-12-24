# 0008: Yalnız Türkçe, Türkçe yol adları ve ürün listesi

Tarih: 2026-12-23
Durum: Kabul edildi (ürün sayfaları ve rehber yolları: ADR 0011; "yalnız Türkçe" ve kökte 301 ADR 0017 ile değişti)
Kapı: 1Y

## Bağlam

Şablon TR/EN/DE ve `impressum`/`datenschutz` yol adlarıyla gelir (ADR 0003). asders.net'in okuru Türkiye'deki
dershane ve okul yöneticileridir; bütün metin Türkçedir. Yol adları yayından sonra değişirse bağlantılar kırılır.

## Karar

- **Yalnız Türkçe yayınlanır.** `diller: ["tr"]`, `en.ts` ve `de.ts` silindi, Worker dil listesi tek dildir, dil
  seçici çizilmez. Sayfalar `/tr/...` altında kalır (ikinci dil gelirse adres taşınmaz); kök `/` Worker'da 301
  ile `/tr/` adresine gider.
- **Yol adları:** `impressum` -> `kunye`, `datenschutz` -> `gizlilik` (ikisi de `noindex`, haritada yok).
- **Sözler bölüm dosyalarında:** `src/i18n/tr.ts` yalnız birleştirir, metin `src/i18n/tr/<bolum>.ts` içindedir.
- **Ürünler yapılandırmada:** `site.config.json` `urunler`. Yeni ürün kartı bir satır ve paketteki
  `css/urun/<vurgu>.css` dosyasıdır; vurgu `/urunler.css` içinde ürün sınıfıyla kapsanır. Ürünün kendi sayfaları
  ayrıca yazılır (ADR 0011).
- **İletişim alanları:** `iletisim` içindeki boş alan çizilmez; e-posta yalnız @ öncesiyle tutulur. Form
  `PUBLIC_ILETISIM_FORMU=acik` ile derlenince çizilir.

## Değerlendirilen seçenekler

- **Şablonun üç dilini tutmak:** çevrilmemiş ya da örnek metin yayına çıkardı.
- **Dil önekini kaldırmak (`/kunye/`):** ikinci dil gelince bütün adresler taşınırdı.

## Sonuçlar

- \+ İkinci dil eklemek güvenlidir: eksik çeviri derlemeyi kırar.
- − Şablondan sapma: `copier update` sonrasında i18n, yol adları ve `lib/sitemap.ts` elle birleştirilir.

## Çıkış planı

`Dil` türüne dil eklenir, `src/i18n/<dil>.ts` yazılır, `site.config.json` diller dizisi genişletilir.
