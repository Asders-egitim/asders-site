# 0010: Ortak tarz paketi `@asders/tarz`

Tarih: 2026-12-23
Durum: Kabul edildi (tek siteye göre güncellendi, ADR 0011)
Kapı: 2Y

## Bağlam

ASDers sayfaları, ürün sayfaları ve uygulama aynı tasarım dilini, aynı üst ve alt bilgiyi ve aynı form
davranışını kullanır. Bunlar ayrı ayrı yazıldığında renkler, yazı boyları ve form kuralları birbirinden
ayrışıyor.

## Karar

- Stiller, yazı yüzleri, Astro parçaları (üst ve alt bilgi, form) ve formun istemci kuralları `@asders/tarz`
  paketinden gelir; paket bu repoda salt okunurdur. Eksik parça pakete eklenir, sitede kopyalanmaz.
- Bağ yayımlanmış etikete sabittir (`git+https://github.com/Asders-egitim/asders-tarz.git#v0.2.2`);
  `package-lock.json` commit SHA'sını kaydeder.
- Sürüm yükseltmek: etiketi değiştir, kilidi yeniden üret, paketin README "geçiş" notlarını uygula, görünüşe bak.
- Sunucu kuralları paketten gelmez: Worker kendi doğrulamasını `worker/core/` içinde tutar ve istemcidekinden
  gevşek olamaz (telefonda en az 7 rakam).

## Sonuçlar

- Görünüş ve form davranışı tek yerden değişir; paket değişikliği siteye ancak etiket yükseltilince gelir.
- Site en az 0.2.2 ister: seçim ve isteğe bağlı alan denetimi (telefon, 1-9999 sayı), sunucu hatasının alana
  yazılması, robot denetimi açılamayınca yedek yol, hatalı gönderimin tek cümlelik duyurusu, dar ekranda
  "Tamamını gör" ve Turnstile anahtarı kuralı paketten gelir.
- Ürün vurgusu paketin `css/urun/derzaman.css` dosyasıdır (eski ad); 0.3.0'da `cizelge` olunca yalnız
  `src/styles/cizelge/vurgu.css` içindeki içe aktarma ve `site.config.json` `vurgu` değişir. Ürün sayfaları
  paketin stilini ve vurguyu bu tek modülden alır: ayrı içe aktarmada Vite paketin varsayılan (mürekkep)
  belirteçlerini ortak parçaya ayırıp vurgudan sonra bağlayabiliyordu.
- Sitede kalan küçük betik ve biçem: adresteki `?konu=`, koşullu yardım sözü (`src/urun/ekler/`), telefonda
  ürün üst bilgisinin iki sıra düzeni (`CizelgeTaban.astro`, pakete taşınacak), ürün iç sayfalarında başlık
  listesinin metnin sağında durması (`src/styles/cizelge/ic-duzen.css`), robot denetimi kutusunun yerinin baştan
  ayrılması (`Kabuk.astro`; paket düzeltince silinir).
