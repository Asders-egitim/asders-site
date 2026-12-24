# 0004: Worker güvenlik başlıkları, CSP ve e-postasız iletişim formu

Tarih: 2026-11-19
Durum: Kabul edildi
Kapı: 1Y

## Bağlam

Statik site bile saldırı yüzeyidir (XSS, clickjacking) ve iletişim formu spam çeker. Posta kutusu adresi
yayınlamadan mesaj almak, gizliliği (adres toplayıcılar) ve operasyonu (SMTP sırrı yok) kolaylaştırır.

## Karar

- **Başlıklar tek yerde:** `worker/index.ts` her yanıtı (statik varlıklar, 404, form yanıtları dahil)
  `worker/guvenlik.ts` içinden geçirir: CSP (`default-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`,
  `object-src 'none'`, `base-uri 'none'`), HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, COOP. `Set-Cookie` her zaman atılır: site çerezsizdir. Script ve stil yalnız `'self'`
  kaynaklıdır (satır içi yok; Astro ayarı ADR 0002). Turnstile (`challenges.cloudflare.com`: script, frame,
  connect) izinlidir; başka dış kaynak yoktur, ölçüm yapılmaz (ADR 0003).
- **Form ucu `POST /api/iletisim`:** saf çekirdek `worker/core/iletisim.ts` (ayrıştırma, honeypot, doğrulama,
  sıra: hız sınırı -> Turnstile -> gönderim) üç porta bağlıdır: `TurnstileDogrulayici`, `Postaci`, `HizSiniri`.
  Adaptörler `worker/iletisim/adaptorler.ts` içindedir: Turnstile `siteverify` (`fetch`), Email Routing
  `send_email` bağlaması, Workers Rate Limiting bağlaması. Gönderen adres çalışma zamanında
  `iletisim-formu@<ALAN_ADI>` olarak kurulur; alıcı yalnız `CONTACT_TO` secret'ından gelir (depoda adres yok).
- **Yanıt:** `Content-Type: application/json` ile JSON (200/403/422/429/502/503), aksi halde JS'siz form için
  `303` ile `/<dil>/iletisim/#<durum>`; sayfadaki `:target` CSS durum iletisini gösterir. Honeypot doluysa bota
  başarılı görünülür ama hiçbir şey gönderilmez. Başka kaynaklı (Origin) POST 403, 20 KB üstü gövde 413'tür.
- **Yapılandırma yoksa kapalı:** `CONTACT_TO` ya da `TURNSTILE_SECRET_KEY` yoksa uç 503 verir; yarım yapılandırmayla
  sessizce mesaj yutulmaz.
- **JS gerektirir (bilinen sınır):** Turnstile belirteci JavaScript ile üretilir. JS kapalıyken ya da denetim
  betiği açılamadığında "Gönder" gizlenir ve formun başında e-posta adresi verilir (paketin `FormKabugu` `yedek`
  yolu; betik açıksa bağlantı yazılanlarla dolu e-posta açar).
- **Testler:** `@cloudflare/vitest-plugin` (workerd, ağ yok): Turnstile ve e-posta sahte, hız sınırı bağlamasının
  sahtesi; çekirdek ayrıca saf birim testlidir (kapsama eşiği `worker/core/` için).

## Sertleştirme (2026-12-23)

Kurallar ürün sitesinin deposundakilerle aynıdır; iki depo aynı şablondan çıktı.

- **Uzunluk düzenli ifadeden önce** denetlenir; `content-length` büyükse gövde hiç okunmaz.
- **E-posta alanı** virgül, noktalı virgül, tırnak ve ayraç kabul etmez (tek alana ikinci adres sığmaz);
  telefon 7 rakamdan az, 40 karakterden uzun olamaz.
- **Konu satırı** sabittir (`İletişim formu (ASDers)`): ad, kurum ya da bağlantı taşımaz. Gövde "yabancı ileti"
  uyarısıyla başlar; satır sonu, denetim ve yön değiştirme karakterleri temizlenir.
- **Turnstile:** `ENVIRONMENT=production` iken yanıttaki `hostname` `ALAN_ADI` olmalıdır.
- **Hız sınırı anahtarı:** IPv4 tam adres, IPv6 /64 öneki (`worker/core/hiz.ts`).
- **Hata kaydı:** Turnstile ve e-posta hataları adım, hata adı, varsa kodu ve siteverify durumuyla yazılır; ileti
  metni ve kullanıcı verisi günlüğe girmez.
- **Kök `/`** 301 ile `/tr/`'ye gider.

## Lisans isteği ve konu seçimi (2026-12-23, ADR 0011)

Aynı uç iki tür alır (`tur`: iletişim ya da lisans); çekirdek `core/mesaj.ts` ve `core/lisans.ts`. Ürün sayfaları
kapalıyken lisans isteği reddedilir; açıkken iletişim formunda konu zorunludur. Mesaj yalnız "haber" konusunda
("Açılınca haber verin") boş olabilir; öbür kurallar (Turnstile, hız sınırı, uzunluk, başlık koruması) orada da aynıdır. Konu satırı yine yalnız sabit
listeden seçilenleri (konu, yer) ve doğrulanmış öğretmen sayısını taşır. JS'siz dönüş formun sayfasınadır
(`/<dil>/iletisim/`, `/<dil>/cizelge/lisans/`).

## Hız sınırı sınırı (best-effort)

Workers Rate Limiting bağlaması sayaçları isolate/konum bazında tutar ve kesin küresel sayaç değildir: farklı
isolate'lar arasında paylaşılmaz, iki isteğin sırası ve sayımı best-effort'tur. Bu yüzden asıl spam koruması
Turnstile'dır; hız sınırı (IP başına dakikada 5) maliyet ve kötüye kullanımı sınırlayan ikinci katmandır. Kesin
sayaç gerekirse Durable Object ya da D1 tabanlı sayaç ayrı bir ADR ile eklenir.

## Değerlendirilen seçenekler

- **SMTP/Resend/Mailgun:** sır ve üçüncü taraf gerekir; Email Routing hesapta zaten vardır.
- **CSP'yi `_headers` dosyasıyla vermek:** Worker `run_worker_first` ile zaten önde; testli tek kod yolu tercih edildi.
- **Yalnız honeypot:** tek başına yetersiz; Turnstile eklendi.

## Sonuçlar

- \+ Güvenlik başlıkları ve form kuralları ağsız testle kapıdadır; kırma senaryoları `kir/astro-site.worker.py`.
- \+ Depoda adres ve anahtar yoktur; secret adları README ve `.dev.vars.example`'dadır.
- − Hız sınırı kesin değil; JS'siz gönderim Turnstile nedeniyle başarısız olur.
- − Email Routing'de alan adı ve alıcı adresi elle doğrulanmalıdır (README).

## Çıkış planı

Port arayüzleri sabittir; Turnstile yerine başka bir doğrulayıcı ya da `send_email` yerine başka bir posta
sağlayıcısı yalnız adaptörü değiştirir, çekirdek ve testleri korunur.
