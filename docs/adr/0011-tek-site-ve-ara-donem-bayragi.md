# 0011: Tek site asders.net ve ara dönem bayrağı

Tarih: 2026-12-23
Durum: Kabul edildi (canlı örneğin kapalı hâlde derlenmemesi ADR 0014 ile değişti)
Kapı: 1Y

## Bağlam

Ders programı ürününün adı "ASDers Çizelge" oldu; ayrı bir ürün sitesi olmayacak. Ürün sitesinin kodu
(`derzaman-site`, hiç yayımlanmadı) bu depoya taşındı. asders.net yayında; ürün sayfaları uygulamanın 7.0
sürümüyle birlikte açılacak. O güne kadar canlı site bugünkü gibi kalmalı, ama ürün sayfaları her değişiklikte
denetlenebilmeli ve denenebilmeli.

## Karar

### Adresler

Ürün sayfaları `/tr/cizelge/…` (ana sayfa, ozellikler, indir, lisans, yardim, yenilikler), rehber kökte
`/tr/rehber/…` (ileride başka ürünler de yazabilsin), RSS `/tr/rss.xml`. İletişim, künye ve gizlilik tek
kopyadır (`/tr/iletisim/`, `/tr/kunye/`, `/tr/gizlilik/`). Uygulama `https://cizelge.asders.net/`
(`site.config.json` `urunler[].uygulama`). Marka her sayfada ASDers'tir; ürün adı ayrı alandır
(`urunler[].ad`, `kisaAd`, `eskiAd`; kodda `cizelge`, `src/lib/site.ts`).

### Bayrak: `cizelgeAcik` (`site.config.json`)

- **Ürün sayfaları `src/pages` dışındadır** (`src/urun/sayfalar/`). Bayrak açıkken `src/urun/butunlesme.ts`
  bunları `injectRoute` ile ekler; yol tablosu `src/urun/yollar.ts`'tir ve site haritası da onu okur. Kapalıyken
  sayfa modülleri hiç derlenmez; bu yüzden ekran görüntüleri, canlı örneğin betiği ve stili derlemeye girmez
  (yalnız `getStaticPaths` boşaltmak yetmezdi: Astro istemci betiklerini ve toplu içe aktarılan görselleri yine
  çıkarır). `tests/seo/sizinti.test.ts` bunu kanıtlar.
- **Paylaşılan sayfaların ürün parçaları** `virtual:urun/…` adıyla içe aktarılır; bayrak kapalıyken boş parçaya
  (`src/urun/ekler/Bos.astro`) çözülür. Bugün tek parça: iletişim formunun konu alanları. Gizlilik metni yalnız
  sunucu tarafında iki hâllidir.
- **Worker** bayrağı `site.config.json`'u içe aktararak okur (`worker/index.ts`); wrangler `vars` ile ikinci bir
  kaynak açılmaz. Kapalıyken `tur=lisans` reddedilir (JSON 404, form 303 `/tr/#urunler`), Turnstile ve e-postaya
  gidilmez; `/tr/cizelge` ve `/tr/rehber` altındaki adresler 404 yerine **302** ile `/tr/#urunler`'e gider
  (301 önbellekte kalırdı).
- **Açık hâlin derlemesi** `CIZELGE_ACIK=true` ile `build/dist-acik`'a yapılır (`npm run build` ikisini de üretir).
  Yerelde Worker'a bayrak `--define CIZELGE_ACIK_DERLEME:true` (derleme zamanı sabiti) ile verilir. Klasör
  `build/` altındadır: kapı betikleri (`mimari_denetim`) `dist`'i atlar, `dist-acik` adlı bir kök klasörü
  atlamaz ve derlenmiş sayfadaki iletişim adresini depoda gerçek e-posta sayardı; betik değiştirilmedi.
- Yayın ayarı açıldıktan sonra da kapalı hâl sınanır: testler onu `.wrangler/kapali`'ya bir kez derler
  (`tests/obur-hal.ts`), uçtan uca `kapali` sunucusu da öyle.
- Yayın yalnız `dist/`'tir (`wrangler.jsonc`); `build/` yayınlanmaz ve git'e girmez.

### Kurallar ve kapılar

`src/demo/cekirdek` saflık kuralı (ADR 0009), kapsama ve mutasyon ayarı ürün deposundan taşındı; knip girişine
`src/urun/{sayfalar,ekler}` eklendi. Eşik ve kural gevşetilmedi. `npm run kontrol` iki hâli de derler
(`build`) ve sınar (`test`: SEO ve sızıntı testleri); `npm run e2e` üç sunucuyla üç Playwright projesi
(`kapali`, `acik`, `prova`: açık ve sürüm bilgisi dolu) koşar. CI aynı betikleri çağırır. Lighthouse ve lychee yayınlanan hâle (`dist/`) bakar.

### Konu satırı

ADR 0004 korunur: e-posta konusuna kullanıcının yazdığı hiçbir şey girmez. Ürün sitesindeki "Lisans isteği:
<kurum>" konusu alınmadı; konu `Lisans isteği (ASDers Çizelge[, n öğretmen])`, kurum adı gövdededir.
İletişim formunda ürün açıkken seçilen konu ve yer (sabit listeden) konuya eklenir.

## Değerlendirilen seçenekler

- **`noindex` ile üretmek:** canlıda olmayan uygulamaya bağlantı ve çalışan bir lisans formu yayımlanırdı.
- **`getStaticPaths` boşaltmak:** sayfalar üretilmez ama betikleri ve ekran görüntüleri `_astro`'ya sızar.
- **Uzun ömürlü ayrı dal:** açılış gününe kadar canlı site düzeltmeleriyle ayrışır; açık hâl denetlenmez.
- **wrangler `vars` ile bayrak:** site ve Worker için iki ayrı kaynak; canlıda birbirine ters düşebilir.
- **Ürün için ayrı Worker/alan adı:** tek marka kararına aykırı, iki yayın hattı.

## Sonuçlar

- \+ Canlı sitede ürün sayfası, bağlantısı ve görüntüsü yok (ana sayfadaki cihaz sahnesi: ADR 0014); açık hâl her kapı koşusunda derlenir ve sınanır.
- \+ Açılış tek satırdır: `cizelgeAcik: true` (README "7.0 günü").
- − Her derleme üç kez koşar (yayın, açık, prova); bazı ASDers sayfaları iki hâllidir (iletişim, gizlilik).
- − Depo herkese açık: bayrak ürün metnini ve görüntülerini canlı sitede gizler, GitHub'da gizlemez.

## Çıkış planı

Açılıştan sonra bayrağa gerek kalmazsa: ürün sayfaları `src/pages/[dil]/cizelge/` altına taşınır,
`butunlesme.ts`, `yollar.ts`, boş parça, Worker'daki kapı ve `dist-acik` hattı silinir.
