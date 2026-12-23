# asders-site

asders.net: Astro + TypeScript 6 + Cloudflare Worker, yalnız Türkçe site: statik çıktı, güvenlik başlıkları ve form ucu Worker'da.
Seviye: **urun** (`docs/adr/0001-seviye-ve-kapilar.md`). Temiz mimari sınırları, kod kalitesi kapıları ve CI
ilk commit'ten hazırdır. Bu repo `sablonlar` şablonunun `astro-site` yığınından üretildi; şablon düzeltmelerini
`uvx copier update` alır (cevaplar `.copier-answers.yml`).

## İlk kurulum

1. `npm ci --ignore-scripts`; `npm run kontrol` yeşil olmalı (`cp .dev.vars.example .dev.vars` yalnız yerel Worker için).
2. **Yasal ve iletişim bilgileri:** `site.config.json` içindeki `yasal.sorumlu` ve `yasal.adres` alanlarını (künye ve
   gizlilik) gerçek bilgilerle değiştir. `iletisim` alanları (`telefon`, `whatsapp`, `eposta` = adresin @ öncesi,
   `yanitSuresi`) boşken sitede hiç görünmez; yayından önce en az bir kanal dolu olmalı ya da form açılmalıdır. Şablonda gerçek kişisel bilgi yoktur; `‹...›` yer tutucusu kaldıkça
   `python3 scripts/mimari_denetim.py` kırmızıdır (CI'da çalışır).
3. `wrangler.jsonc` içindeki `routes` alan adı ve `site.config.json` `alanAdi` gerçek alan adınla aynı olmalı
   (`asders.net` şablon değeridir).
4. `docs/MIMARI.md` içindeki Adım 0 (ürün profili) alanlarını doldur; sapma varsa `docs/adr/`'ye ADR ekle.
5. `LICENSE` ve `docs/adr/` içindeki kararları ürüne göre gözden geçir.

## Komutlar

| Komut                                | Ne yapar                                                                                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------- |
| `npm run kontrol` (= `npm run kontrol`) | kapı uyumu, biome, `astro check`, Worker tipi kayması, dosya uzunluğu, jscpd, dependency-cruiser (0 modül kırmızı), knip, derleme, `wrangler deploy --dry-run`, vitest (birim, kenar, SEO) + kapsama |
| `npm run tipler`                     | `worker-configuration.d.ts` yeniden üretilir (`wrangler types`); `wrangler.jsonc` değişince çalıştır ve commit et |
| `npm run kuru`                       | `wrangler deploy --dry-run --outdir .wrangler/kuru` (önce `npm run build`; ağsız, hesapsız)    |
| `npm run dev`                        | Astro geliştirme sunucusu                                                                     |
| `npm run preview`                    | derlenmiş site + Worker, yerelde (`wrangler dev --local`)                                     |
| `npm run e2e`                        | derler, Playwright testlerini koşar: JS kapalı gezinti, axe, telefonda yana kayma, iletişim formu, CSP (CI'da da). `PORT` öntanım 8790 |
| `npm run mutasyon`                   | StrykerJS, `worker/core` (puan < %60 ise kırmızı; haftalık CI) |

## Yapı

- `src/`: Astro sayfaları (statik çıktı `dist/`). `worker/index.ts`: Worker bağlama noktası; `worker/core/`: saf mantık.
- `site.config.json`: alan adı, ana dil (`tr`), diller, yasal bilgiler, iletişim alanları ve ürün listesi: tek yapılandırma.
- Ortak tarz `@asders/tarz` paketindendir (`file:../asders-tarz`). Yeni ürün: `urunler` listesine bir satır (`vurgu` = paketteki `css/urun/<vurgu>.css`).
- Satır içi script/stil yok; CSP ve güvenlik başlıkları Worker'dan gelir.
- `worker-configuration.d.ts`: `wrangler types --include-runtime=false --strict-vars=false` çıktısı, commit'lidir; `npm run kontrol` yeniden üretip karşılaştırır,
  `wrangler.jsonc`'e bağlama ya da değişken eklenince `npm run tipler` ve commit gerekir. TypeScript derlemesine katılmaz (elle yazılmış `worker/env.ts` asıl tiptir;
  gerekçe `docs/adr/0007-worker-tipleri.md`). Telemetri kapalıdır (`WRANGLER_SEND_METRICS=false`).
- Derleme `lastmod` için git geçmişi ister: CI'da `fetch-depth: 0`; sığ klonda `CI=true` iken derleme açık mesajla kırılır.

## SEO, diller ve yasal sayfalar

- Her sayfa `/tr/...` altındadır; kök `/` Worker'da 302 ile `/tr/` adresine gider (ADR 0008). Sözler `src/i18n/tr/<bolum>.ts`
  dosyalarındadır. Başlık ≤ `seo_title`, açıklama ≤ `seo_aciklama` (`.kapi-esikler.toml`).
- SEO başlığı (canonical, hreflang + x-default, Open Graph/Twitter, JSON-LD), `sitemap.xml` (lastmod git tarihinden), `robots.txt`:
  `docs/adr/0003-seo-ve-i18n.md`. `tests/seo/dist.test.ts` derlenmiş `dist/` içinde bunların hepsini denetler.
- Künye (`/tr/kunye/`) ve gizlilik (`/tr/gizlilik/`) `noindex`'tir ve haritada yoktur; metinler genel bir başlangıçtır, hukuki danışmanlık değildir:
  yayına almadan önce gözden geçirtin.
- İletişim formu, güvenlik başlıkları ve CSP: `docs/adr/0004-worker-guvenlik-ve-form.md`. JavaScript'siz gönderim Turnstile
  nedeniyle doğrulama hatası verir (sayfadaki not bunu söyler).
- OG görseli `src/assets/og.png` (1200x630) kendi görselinle değiştirilir.

## Modüller

Seçilen modüller `.copier-answers.yml` içinde `moduller` olarak durur (bu üründe modül yok); ayrıntı `docs/adr/0005-moduller.md`.

- **blog:** `src/content/blog/<dil>/<slug>.md` (başlık, açıklama, tarih), `/<dil>/blog/` ve `/<dil>/rss.xml`; yazılar SEO testi kapsamındadır.
- **waitlist:** `/<dil>/bekleme/` ve `/api/bekleme`: Turnstile + honeypot, D1 (AB jurisdiction'ında), çift onay e-postası,
  e-postadaki bağlantıyla abonelikten çıkma ve silme, onaysız kayıtların 48 saat sonra günlük cron ile silinmesi. Ödeme yoktur.
  İlk kurulum: `npx wrangler d1 migrations apply asders-site-bekleme --remote` (veritabanı ilk `wrangler deploy`'da AB jurisdiction'ında
  otomatik oluşur). Onay e-postaları `send_email` bağlamasıyla (Cloudflare Email Sending) herhangi bir alıcıya gider: gönderen alan adı
  (`bekleme@<alan adı>`) Cloudflare'de doğrulanmış olmalıdır.
- **alt-alan:** `wrangler.jsonc` içinde ikinci bir `custom_domain` route'u (`app.asders.net`); aynı Worker sunar.
  Ayrı bir uygulama çalışacaksa route'u o uygulamanın Worker'ına taşı.

## Derleme değişkenleri (sır değildir)

Sitenin herkese açık değerleri derleme zamanında `.env.production` dosyasından (commit'lenir, gizli bilgi içermez) okunur:

| Ad                         | Ne için                                                                                   |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `PUBLIC_ILETISIM_FORMU`    | `acik` ise iletişim formu çizilir. Worker sırları verilmeden açılmaz.                       |
| `PUBLIC_TURNSTILE_SITEKEY` | Turnstile site anahtarı (herkese açık). Yoksa Cloudflare deneme anahtarı kullanılır; canlıda gönderim geçmez. |
| `PUBLIC_CF_ANALYTICS_TOKEN`| İsteğe bağlı Cloudflare Web Analytics token'ı (çerezsiz). Boşsa hiçbir analitik yüklenmez.  |

## Sırlar ve değişkenler

Gerçek değerler repoya yazılmaz; yalnız adlar. Yerelde `.dev.vars` (git'e girmez, örnek: `.dev.vars.example`).

| Ad                       | Nerede                  | Ne için                                                                 |
| ------------------------ | ----------------------- | ----------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`   | GitHub Secret           | Deploy (yalnız Workers düzenleme izni); token yenilenince burada da yenile |
| `CLOUDFLARE_ACCOUNT_ID`  | GitHub Secret           | Deploy                                                                  |
| `CF_ENABLED`             | GitHub Variable         | `true` değilse deploy işi kendini atlar                                 |
| `CONTACT_TO`             | Worker secret           | İletişim formunun yönlendirileceği e-posta (Email Routing hedefi); kodda ve repoda yok |
| `TURNSTILE_SECRET_KEY`   | Worker secret           | Cloudflare Turnstile sunucu tarafı doğrulama (site anahtarı herkese açıktır) |


Worker secret: `npx wrangler secret put CONTACT_TO`. Secret yenileme: aynı komut yeniden çalıştırılır; deploy gerekmez.

## Belgeler

`AGENTS.md` (kurallar ve eşikler), `docs/MIMARI.md`, `docs/adr/`, `GLOSSARY.md`, `RISKS.md`.
## Deploy

`.github/workflows/ci.yml` içindeki `deploy` işi hazırdır ama repo değişkeni `CF_ENABLED=true` olana dek kendini atlar
(GitHub > Settings > Secrets and variables > Actions > Variables). Açmadan önce:

1. GitHub'da `production` Environment'ını oluştur (onay kuralı ekle).
2. Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; Worker secret'ları (yukarıdaki tablo).
3. Yasal bilgiler ve alan adı gerçek değerlerle dolu olmalı (`mimari_denetim` yeşil).
4. Değişken: `CF_ENABLED=true`. Deploy yalnız `main`'e push'ta ve kontrol, sır taraması, site denetimi yeşilse çalışır.
5. İlk deploy'dan sonra canlıda `/saglik` ve sayfaları elle doğrula.
