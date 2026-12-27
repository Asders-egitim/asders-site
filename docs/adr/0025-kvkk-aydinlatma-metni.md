# 0025: KVKK aydınlatma metni ayrı bir sayfadır

Tarih: 2026-12-27
Durum: Kabul edildi
Kapı: 2Y

## Bağlam

Sahibi siteye bir KVKK metni istedi. Gizlilik sayfası neyin nereye gittiğini sade dille anlatıyor, ama 6698 sayılı
Kanun'un 10. maddesinin istediklerinin hepsini yazmıyor: veri sorumlusu, hukuki sebep ve 11. maddedeki haklar.

## Karar

- Metin `/tr/kvkk/` adresinde ayrı bir sayfadır; gizlilik sayfasıyla aynı düzeni kullanır
  (`src/components/YasalBolumler.astro`).
- Yalnız Türkçedir: Türk kanununun istediği metindir. Yol tablosunda tarz sayfası gibi tek dillidir (ADR 0017).
- Kanun bilgilendirmeyi bilgi alınırken ister: bağlantısı alt bilgide, gizlilik sayfasında ve iki formun altındadır.
- Rıza kutusu yoktur. Dayanaklar rıza değil, Kanun'un 5. maddesinin 2. fıkrasındaki sebeplerdir.
- Yalnız gerçekten yapılan yazılır. Form, posta, sunucu kaydı ya da uygulamanın verisi değişince metin de değişir.

## Sonuçlar

- Hukukçu görmedi (RISKS.md). Açık soru: yurt dışına aktarımın dayanağı (Kanun md. 9) ve posta adresi.
- Hesap ve bulut yedeği gelince bu metin yeniden yazılır.
