# 0013: Önizleme ortamı (onizleme.asders.net)

Tarih: 2026-12-23
Durum: Kapandı (2026-12-28: kod silindi; paneldeki Worker ve DNS kaydı elle silinir)
Kapı: 2Y

## Bağlam

`cizelgeAcik: false` iken ürün sayfaları canlıda yok (ADR 0011); sahibi onları yayın öncesinde kendi telefonunda
ve tabletinde görmek istiyor. Asıl siteye ve arama sonuçlarına hiçbir şey sızmamalı.

## Karar

- `wrangler.jsonc` `env.onizleme`: ayrı Worker `asders-site-onizleme`, özel alan adı `onizleme.asders.net`,
  varlıklar `build/dist-acik`, `define CIZELGE_ACIK_DERLEME=true`. `workers.dev` ve sürüm adresleri kapalı.
- `ONIZLEME=evet`: her yanıtta `X-Robots-Tag: noindex, nofollow` ve HTML sayfada tek
  `<meta name="robots" content="noindex, nofollow">` (`worker/onizleme.ts`); `/robots.txt` taramaya izin verir;
  `/sitemap.xml` 404 (`worker/core/onizleme.ts`). Sayfaların kanonik adresi asıl siteyi göstermeye devam eder.
  `robots.txt` ile kapatılmaz (2026-12-24): engellenen sayfanın `noindex`'i okunmaz, bağlantı verilirse adresi
  yine dizine girebilir.
- `ALAN_ADI=onizleme.asders.net`: http yönlendirmesi ve robot denetiminin alan adı denetimi bu ada göredir
  (`ENVIRONMENT=production` olduğu için denetim açık). E-posta gönderen adresi `POSTA_ALANI=asders.net`:
  Email Routing asıl alanda kurulu.
- Sırlar asıl Worker'la aynı adlarla, ayrıca verilir. Hız sınırı sayacı ayrıdır.
- Yükleme elledir; CI yalnız asıl yayını yapar (`wrangler deploy --env=""`).

## Değerlendirilen seçenekler

- **Yalnız yerelde bakmak:** telefon ve tablette denenemez.
- **Asıl Worker'da gizli yol:** canlıda ürün sayfası yayımlamak demek; bayrağın amacını bozar.
- **`workers.dev` adresi:** Turnstile bileşeni ve Email Routing alan adı tutmaz.
- **Erişim parolası (Cloudflare Access):** gerekirse panelden eklenir; kod istemez.

## Sonuçlar

- \+ Açık hâl gerçek alan adında, gerçek form ve başlıklarla denenir.
- − Adresi bilen herkes açabilir (yalnız dizine girmez); formdan gönderilen her şey gerçek kutuya düşer.
- − Asıl site güncellense de önizleme ayrıca yüklenmedikçe eskir.

## Çıkış planı

Açılıştan sonra `env.onizleme`, `ONIZLEME` dalı ve `POSTA_ALANI` silinir; panelden Worker ve DNS kaydı kaldırılır.
