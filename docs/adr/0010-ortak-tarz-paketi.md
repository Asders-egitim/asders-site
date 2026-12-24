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
- Bağ yayımlanmış etikete sabittir (`git+https://github.com/Asders-egitim/asders-tarz.git#v0.6.0`);
  `package-lock.json` commit SHA'sını kaydeder.
- Sürüm yükseltmek: etiketi değiştir, kilidi yeniden üret, paketin README "geçiş" notlarını uygula, görünüşe bak.
- Sunucu kuralları paketten gelmez: Worker kendi doğrulamasını `worker/core/` içinde tutar ve istemcidekinden
  gevşek olamaz (telefonda en az 7 rakam).

## Sonuçlar

- Görünüş ve form davranışı tek yerden değişir; paket değişikliği siteye ancak etiket yükseltilince gelir.
- Site en az 0.3.0 ister: iki satırlı üst bilgi (ADR 0012), aygıt çerçeveleri (`Aygit`), `cizelge` vurgusu,
  robot denetimi kutusunun yerinin ayrılması, betik kapalıyken formun gizlenip e-posta yolunun kalması; 0.2.2'nin
  seçim ve isteğe bağlı alan denetimi, yedek yol ve Turnstile anahtarı kuralı.
- 0.4.0 (2026-12-24): koyu görünüm (erken betik, `TemaDugmesi`, `as-gorsel--yumusat`), "Bağlantıyı kendinize
  gönderin" (`BaglantiGonder`; sitedeki kopya silindi), üst bilgide `etkin` menü ögesi (küçük betik kalktı).
- 0.5.0 ve 0.5.1 (2026-12-24): tek çerçeve (ayaksız ince kasa; site çerçeveyi ezmez), tema düğmesi her genişlikte
  üst bilgide, tek açılır bölüm biçimi (`Acilir`), yazdırmada kapalı yanıtlar açık ve sayfa sonunda künye
  (`AltBilgi baski`). Ürün adının bölünmemesi paketin `.as-bolunmez` sınıfı yerine derlenmiş HTML'de bölünmez
  boşlukla sağlanır (`src/lib/yazim.ts`): sözler düz metindir ve flex dizilişindeki düğme yazısı sarmal ögeyle
  parçalanırdı.
- 0.6.0 (2026-12-24): simge görünüm düğmesi, dil bağlantılarının yeri, ürün şeridi (`Serit`; ADR 0016).
- Sitede kalan tek görünüş ezmesi: dokunmatik tabletin üst bilgisinde gönderme düğmesinin satır aralığı
  (`src/styles/genel.css`; paketin ölçüsü 1 px taşıyor).
- Ürün sayfaları paketin stilini ve `css/urun/cizelge.css` vurgusunu tek modülden alır
  (`src/styles/cizelge/vurgu.css`): ayrı içe aktarmada Vite paketin varsayılan (mürekkep) belirteçlerini ortak
  parçaya ayırıp vurgudan sonra bağlayabiliyordu.
- Sitede kalan küçük betik ve biçem: adresteki `?konu=`, koşullu yardım sözü (`src/urun/ekler/`), ürün iç
  sayfalarında başlık listesinin metnin sağında durması (`src/styles/cizelge/ic-duzen.css`).
