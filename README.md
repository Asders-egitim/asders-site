# asders-site

asders.net: Astro + TypeScript 6 + Cloudflare Worker, Türkçe, İngilizce ve Almanca site (ürün sayfaları Türkçe): statik çıktı, güvenlik başlıkları ve form ucu Worker'da.
Seviye: **urun** (`docs/adr/0001-seviye-ve-kapilar.md`). Temiz mimari sınırları, kod kalitesi kapıları ve CI
ilk commit'ten hazırdır. Bu repo `sablonlar` şablonunun `astro-site` yığınından üretildi; şablon düzeltmelerini
`uvx copier update` alır (cevaplar `.copier-answers.yml`).

## İlk kurulum

1. `npm ci --ignore-scripts`; `npm run kontrol` yeşil olmalı (`cp .dev.vars.example .dev.vars` yalnız yerel Worker için).
2. **Yasal ve iletişim bilgileri:** `site.config.json` içindeki `yasal.sorumlu` ve `yasal.adres` alanlarını (künye ve
   gizlilik) gerçek bilgilerle değiştir. `iletisim` alanları (`telefon`, `whatsapp`, `eposta` = adresin @ öncesi)
   boşken sitede hiç görünmez; yayından önce en az bir kanal dolu olmalı ya da form açılmalıdır. Şablonda gerçek kişisel bilgi yoktur; `‹...›` yer tutucusu kaldıkça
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
| `npm run kuru`                       | asıl ve önizleme ortamı için `wrangler deploy --dry-run` (önce `npm run build`; ağsız, hesapsız) |
| `npm run dev`                        | Astro geliştirme sunucusu                                                                     |
| `npm run preview`                    | derlenmiş site + Worker, yerelde (`wrangler dev --local`)                                     |
| `npm run build`                      | üç derleme: `dist/`, `build/dist-acik` ve prova `build/dist-prova` (`scripts/derle.ts`; Windows'ta da) |
| `npm run build:acik`                 | yalnız açık hâli `build/dist-acik`'a derler                                                     |
| `npm run e2e`                        | derler, Playwright testlerini üç hâlde koşar: JS kapalı gezinti, axe, telefonda yana kayma, iki form, canlı örnek, CSP (CI'da da). `PORT` öntanım 8790 |
| `npm run mutasyon`                   | StrykerJS, `worker/core` (puan < %60 ise kırmızı; haftalık CI) |

## Yapı

- `src/`: Astro sayfaları (statik çıktı `dist/`). `worker/index.ts`: Worker bağlama noktası; `worker/core/`: saf mantık.
- ASDers sayfaları `src/sayfalar/` (ana sayfa `src/pages/[dil]/`; adresleri `src/lib/adres.ts`); ürün ve rehber sayfaları `src/urun/sayfalar/` (yol tablosu `src/urun/yollar.ts`).
  Ürün parçaları `src/components/cizelge/`, sözleri `src/i18n/<dil>/cizelge/` (ADR 0018), canlı uygulamanın sahnesi `src/cihaz/` (ADR 0020),
  uygulama görüntüleri `src/assets/ekran/`, rehber yazıları `src/content/blog/`, sürüm bilgisi `src/veri/surum.json`.
  Yerleşimler: `Kabuk.astro` (tek alt bilgi) üzerinde `Taban.astro` (ASDers ve rehber) ve `CizelgeTaban.astro`
  (ürün); hangi bağlantının nerede olduğu `src/layouts/gezinti.ts` (ADR 0015).
- `site.config.json`: alan adı, ana dil (`tr`), diller, yasal bilgiler, iletişim alanları ve ürün listesi: tek yapılandırma.
- Ortak tarz `@asders/tarz` paketindendir (yayımlanmış etikete sabit, ADR 0010). Yeni ürün: `urunler` listesine bir satır (`vurgu` = paketteki `css/urun/<vurgu>.css`).
- Satır içi script/stil yok; CSP ve güvenlik başlıkları Worker'dan gelir.
- `worker-configuration.d.ts`: `wrangler types --include-runtime=false --strict-vars=false` çıktısı, commit'lidir; `npm run kontrol` yeniden üretip karşılaştırır,
  `wrangler.jsonc`'e bağlama ya da değişken eklenince `npm run tipler` ve commit gerekir. TypeScript derlemesine katılmaz (elle yazılmış `worker/env.ts` asıl tiptir;
  gerekçe `docs/adr/0007-worker-tipleri.md`). Telemetri kapalıdır (`WRANGLER_SEND_METRICS=false`).
- Derleme `lastmod` için git geçmişi ister: CI'da `fetch-depth: 0`; sığ klonda `CI=true` iken derleme açık mesajla kırılır.

## Gezinti

- **Üst bilgi** her sayfada tek satır (ADR 0015): "ASDers" (`/tr/`) ve üç bağlantı. Ürün açıkken Çizelge, Yardım, İletişim;
  kapalıyken Ürünler, Biz kimiz, İletişim. Ürünün alt sayfalarında "Çizelge" etkindir, başlığın üstünde "Çizelge › Lisans"
  yazar; "İletişim"e giden bağlantılar `?konu=cizelge` taşır (`CizelgeTaban.astro`).
- **Alt bilgi** tek: Çizelge'nin sayfaları, ASDers (ürün açıkken Rehber'le) ve e-posta. Yeni bağlantı `gezinti.ts`'e yazılır.
- **Geniş ekran:** ASDers, rehber ve ürün sayfalarında (`genis`) kap 1320 px'ten itibaren 82,5rem, 1536 px'ten
  itibaren pencereyle büyür (`styles/genel.css`); üst bilgi, gövde ve alt bilgi aynı kenardadır. Sütunlar: ürün
  ana sayfası `styles/cizelge/ana-bolumler.css`, ürün bilgi sayfaları `ic-duzen.css`, rehber yazısı `ic-makale.css`.
  Bölüm ritmi her sayfada 48 px (dar ekranda 32 px). Ürün ana sayfasının telefon sıkılaştırması `ana-dar.css`'te.
- **Ana sayfa** (ADR 0019): açılış, ziyaretçinin kaydırdığı ürün slaytları (`components/ana/UrunSeridi.astro`), üç adım, Biz kimiz,
  sorular, çağrı. Yüzün renkleri `styles/yuz-belirtec.css`, kuralları `styles/yuz.css` içindedir.
- **Diller** (ADR 0017): üstte "TR EN DE", altta tam adlar; bağlantı aynı sayfanın karşılığına gider, karşılığı yoksa
  çizilmez (`dilBaglari`). Ürün sayfaları da üç dildedir, rehber yalnız Türkçe (ADR 0018). Tırnak içindeki arayüz
  adları `tests/veri/arayuz-adlari.json` ile sınanır: uygulamanın sözleri değişince o dosya yenilenir. Yeni sayfa: yol tablosuna satır, `src/sayfalar/<ad>.astro`, her dilin sözü.
- **Koyu görünüm** (paket 0.6.0): site açık renkle başlar, makinenin tercihini izlemez; üst bilgide yalnız güneş / ay
  düğmesi vardır. Seçim `localStorage` (`asders-tema`) içindedir; erken betik
  `Kabuk.astro`'da stillerden önce gelir. Sitenin CSS'inde sabit renk yazılmaz: `--as-…` belirteci kullanılır
  (uçtan uca denetim `e2e/ortak/tema.spec.ts`: axe ve 7:1).
- **Paylaşım görselleri:** `src/assets/og.png` (ASDers ve rehber; `og-en.png`, `og-de.png` öbür diller), `src/assets/og-cizelge.png` (ürün sayfaları; `og-cizelge-en.png`, `og-cizelge-de.png`).

## SEO, diller ve yasal sayfalar

- Sayfalar `/tr/`, `/en/`, `/de/` altındadır; kök `/` tarayıcının diline 302 ile gider (listede Türkçe varsa hep `/tr/`;
  ADR 0017). Sözler `src/i18n/<dil>/<bolum>.ts` dosyalarındadır; tip kaynağı Türkçesidir. Başlık ≤ `seo_title`, açıklama ≤ `seo_aciklama` (`.kapi-esikler.toml`).
- SEO başlığı (canonical, hreflang + x-default, Open Graph/Twitter, JSON-LD), `sitemap.xml` (lastmod git tarihinden), `robots.txt`:
  `docs/adr/0003-seo-ve-i18n.md`. `tests/seo/dist.test.ts` derlenmiş `dist/` içinde bunların hepsini denetler.
- Künye (`/tr/kunye/`, `/en/legal-notice/`, `/de/impressum/`) ve gizlilik (`/tr/gizlilik/`, `/en/privacy/`, `/de/datenschutz/`) `noindex`'tir ve haritada yoktur; metinler genel bir başlangıçtır, hukuki danışmanlık değildir:
  yayına almadan önce gözden geçirtin.
- İletişim formu, güvenlik başlıkları ve CSP: `docs/adr/0004-worker-guvenlik-ve-form.md`. JavaScript kapalıyken ya da robot
  denetimi açılamayınca "Gönder" gizlenir, formun başında e-posta adresi çıkar.
- OG görseli `src/assets/og.png` (1200x630) kendi görselinle değiştirilir.

## Ara dönem: `cizelgeAcik`

Ders programı ürünü ASDers Çizelge, uygulamanın 7.0 sürümüyle yayımlanacak; asders.net ondan önce yayında. Ürünün
ayrı bir sitesi yoktur: sayfaları bu depodadır (`/<dil>/cizelge/…`, rehber `/tr/rehber/…`; ADR 0011, 0018).

`site.config.json` içinde `cizelgeAcik: false` iken (bugün):

- Üründen yalnız tanıtım sayfası (`/<dil>/cizelge/`, ADR 0020) derlenir; alt sayfaları, rehber ve RSS **derlenmez**. Hiçbir
  sayfanın anmadığı görüntü ve betik `dist/`'ten silinir (`scripts/derle.ts`).
- Ana sayfada ve tanıtım sayfasında uygulamanın gerçek hâli üç cihazdadır (`gosterim.asders.net` çerçevesi); ürünün durumu yazar,
  eylem "Açılınca haber verin"dir (İletişim'e, konusu seçili; o konuda mesaj isteğe bağlıdır).
- `/<dil>/cizelge/` altındaki sayfalar ve `/<dil>/rehber` 302 ile `/<dil>/#urunler`'e gider; lisans isteği kabul edilmez.
- İletişim formu konu sormaz; gizlilik yalnız siteyi ve formunu anlatır.

`true` iken: ürün sayfaları ve rehber açılır; ana sayfanın düğmesi ürün sayfasına
gider; alt bilgiye ürün sayfaları ve rehber; iletişim formuna konu
seçimi ve takıldım soruları; gizlilik lisans formunu ve uygulamayı da anlatır.

### Üç derleme hattı

| Klasör | Ne | Nasıl |
| --- | --- | --- |
| `dist/` | Yayınlanan; bayrak yalnız `site.config.json`'daki değerle | `npm run build` |
| `build/dist-acik/` | Bayrak zorla açık; yayınlanmaz, git'e girmez | `npm run build` ya da `npm run build:acik` |
| `build/dist-prova/` | Açık ve sürüm bilgisi dolu **prova** (deneme verisi `tests/prova/surum.json`); açılış gününün indirme dalı | `npm run build` |

Açık hâli yerelde görmek:

```bash
npm run build
npx wrangler dev --local --var HTTPS_ZORLA:hayir --define CIZELGE_ACIK_DERLEME:true --assets build/dist-acik
```

`CIZELGE_ACIK`, `PROVA_SURUM` ve `CIZELGE_ACIK_DERLEME` yalnız yerel deneme ve testler içindir; `npm run build`
ilk ikisini kabuktan almaz, yayın ortamında hiçbiri verilmez.

`npm run kontrol` üç hâli de derler ve sınar (SEO, sızıntı, ara dönem ve prova testleri). `npm run e2e` üç sunucu
açar: `kapali` projesi `dist/`'e `PORT`'ta (öntanım 8790), `acik` projesi `build/dist-acik`'a, `prova` projesi
`build/dist-prova`'ya sonraki iki portta koşar. CI'da uçtan uca testler ayrı `e2e` işinde üç dilimdedir (`kapali` ve
`prova` birlikte, `acik` ikiye bölünmüş; `.github/workflows/ci.yml`). CI'da `site-denetim` yayınlanan `dist/`'i, `site-denetim-prova`
prova derlemesini Lighthouse ve lychee ile denetler.

### 7.0 günü, sırayla

1. Uygulama `https://cizelge.asders.net/` adresinde açılmış olmalı (`urunler[].uygulama`). `RISKS.md` içindeki
   "Açılıştan önce" satırları kapatılır (ör. ürün metninde ad değişiminin editör okuması).
2. GitHub'daki uygulama deposunda herkese açık `v7.0.0` sürümü ve dört dosya, adları `src/veri/surum.json`
   içindekilerle birebir (indirme adresi `src/veri/surum.ts` içindeki `KOK`, etiket ve dosya adından kurulur).
3. `src/veri/surum.json` doldurulur: `surum` "7.0.0" biçiminde, `tarih`, `gecmis[0].tarih`, her dosyanın boyutu
   ve SHA-256'sı. İndirme düğmeleri gelir, "7.0 ile gelecek" sözleri kendiliğinden kalkar. Uygulamada adı değişen
   ekran görüntüleri yeniden çekilir ve gosterim.asders.net yeni sürümle yeniden yüklenir (`RISKS.md`). Sürüme göre
   dallanan testler (`e2e/cizelge/ana.spec.ts`, `gorsel.spec.ts`, `ic.spec.ts`, `e2e/kapali/ara-donem.spec.ts`,
   `tests/seo/prova.test.ts`) dosyayı kendileri okur; beklentilerde elle yazılmış gün yoktur. "Sırada ne var?" bölümünden
   nöbet kendiliğinden düşer (ADR 0024). Nöbeti "hazırlamaz" diyen sözler elle değişir: `src/i18n/*/cizelge/yapmaz.ts`
   (kapsam cümlesi dahil) ve `yardim-uyar.ts`, üç dilde. Nöbet bu sürümde çıkmadıysa madde bölüme geri konur.
4. `lychee.toml` içindeki `cizelge.asders.net` dışlaması silinir. `wa.me` paylaşım adresleri ile dört indirme
   bağlantısı bağlantı denetiminin dışındadır (aynı dosya): 7. adımda elle denenir.
5. `site.config.json` içinde `cizelgeAcik: true`, `npm run kontrol`, `npm run e2e`, commit ve `main`. Yayın
   için repo değişkeni `CF_ENABLED` `true` olmalı (değilse deploy işi sessizce atlanır).
6. Önizleme kapatılır (ADR 0013 "Çıkış planı"). Silinecekler ve değişecekler:
   - `wrangler.jsonc` `env.onizleme`; `package.json` `kuru` komutunun `--env onizleme` yarısı;
   - `worker/core/onizleme.ts`, `worker/onizleme.ts` ve testleri (`worker/core/onizleme.test.ts`,
     `worker/onizleme.test.ts`);
   - `worker/index.ts` (`dizinDisi`, `etiketiKapat` satırı), `worker/yonlendirici.ts` (`onizlemeDosyasi` dalı),
     `worker/iletisim/ucu.ts` (`POSTA_ALANI` yedeği, `konuOnEki`) ve `adaptorler.ts` (`konuOnEki` alanı);
   - `worker/env.ts` `ONIZLEME` ve `POSTA_ALANI`; sonra `npm run tipler` (`worker-configuration.d.ts`);
   - bu dosyadaki "Önizleme" bölümü; panelden `asders-site-onizleme` Worker'ı ve `onizleme.asders.net` DNS kaydı.
7. Canlıda dene: üst bilgideki "Ürünler", ana sayfanın iki ürün düğmesi, `/tr/cizelge/`, İndir'den dört dosyanın
   her biri, bir "WhatsApp’la gönder", iki formdan birer gerçek gönderim, `/tr/rehber/`, `/sitemap.xml`.
8. Geri alma: `npx wrangler deployments list` + `npx wrangler rollback <kimlik>`, ardından `git revert`.

## Önizleme (onizleme.asders.net)

Ürün sayfaları açık hâli yayın öncesinde telefonda ve tablette denemek için ayrı bir Worker'dır
(`asders-site-onizleme`, ADR 0013). Arama motorlarına kapalıdır (her yanıtta `X-Robots-Tag: noindex, nofollow`,
her sayfada aynı robots etiketi, site haritası yok; `robots.txt` taramaya izin verir ki bunlar okunabilsin), ama
adresi bilen açabilir. Sayfaların kanonik adresi asıl siteyi gösterir.

İlk kurulumda sırlar (asıl Worker'daki değerlerle; hiçbir dosyaya yazılmaz):

```bash
npx wrangler secret put CONTACT_TO --env onizleme
npx wrangler secret put TURNSTILE_SECRET_KEY --env onizleme
```

Her yüklemede:

```bash
npm run build:acik                     # build/dist-acik'ı üretir
npx wrangler deploy --env onizleme
```

`onizleme.asders.net` DNS kaydını deploy açar; Turnstile bileşeni `asders.net` alt alanlarını kapsar. Formdan
gönderilen mesajlar asıl kutuya düşer. Yüklemeden denemek: `npx wrangler deploy --env onizleme --dry-run`.
Asıl yayın `--env=""` ile yapılır (CI).

## Modüller

Seçilen modüller `.copier-answers.yml` içinde `moduller` olarak durur (bu üründe: blog; adres `/tr/rehber/`); ayrıntı `docs/adr/0005-moduller.md`.

- **blog:** rehber yazıları `src/content/blog/tr/<slug>.md` (başlık, açıklama, tarih), adres `/tr/rehber/` ve
  `/tr/rss.xml` (yalnız Türkçe, ADR 0018); yazılar SEO testi kapsamındadır. Ürün kapalıyken derlenmez.
- Bekleme listesi ve alt alan modülleri bu üründe yoktur.

## Derleme değişkenleri (sır değildir)

Sitenin herkese açık değerleri derleme zamanında `.env.production` dosyasından (commit'lenir, gizli bilgi içermez) okunur:

| Ad                         | Ne için                                                                                   |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `PUBLIC_ILETISIM_FORMU`    | `acik` ise iletişim formu çizilir. Worker sırları verilmeden açılmaz.                       |
| `PUBLIC_TURNSTILE_SITEKEY` | Turnstile site anahtarı (herkese açık). Form açıkken anahtar yoksa ya da Cloudflare deneme anahtarıysa derleme kırılır (`npm run dev` deneme anahtarını kullanır). |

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
(GitHub > Settings > Secrets and variables > Actions > Variables). Deploy `kontrol`, üç `e2e` dilimi, `sir` ve
`site-denetim` yeşilse koşar.

Yayından önce, sırayla:

1. **Paket bağı:** `@asders/tarz` yayımlanmış etikete sabit olmalı (`package.json`, ADR 0010).
2. **Alan adı:** `asders.net` Cloudflare hesabında olmalı (`wrangler.jsonc` `routes`, `custom_domain`: DNS kaydını
   deploy kendisi açar). `www.asders.net` için panelden `https://asders.net` adresine 301 yönlendirme kuralı
   (ve o ada vekilli bir DNS kaydı) ekle.
3. **E-posta:** alan adında Email Routing'i aç (MX ve SPF kayıtları), sitedeki iletişim adresini (`site.config.json`
   `iletisim.eposta` + alan adı) bir kutuya yönlendir, hedef adresi doğrula. Gönderen `iletisim-formu@<alan adı>`
   aynı alan adındadır.
4. **Turnstile:** `.env.production` içindeki site anahtarının bileşeninde izinli alan adı `asders.net` olsun,
   `localhost` kalmasın.
5. **Sırlar** (değerler hiçbir dosyaya yazılmaz): `npx wrangler secret put CONTACT_TO` ve
   `npx wrangler secret put TURNSTILE_SECRET_KEY`.
6. Yasal bilgiler ve alan adı gerçek değerlerle dolu olmalı (`mimari_denetim` yeşil); `cizelgeAcik` ürünün o günkü
   hâliyle tutmalı (yukarıda).
7. GitHub'da `production` Environment'ı (onay kuralıyla); Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`;
   değişken `CF_ENABLED=true`. Deploy yalnız `main`'e push'ta ve kontrol, e2e, sır taraması, site denetimi yeşilse
   çalışır.
8. **Panel:** Always Use HTTPS açık; Bot Fight Mode ve otomatik Web Analytics kapalı ("çerez yok, sayım yok" sözü);
   Workers Logs süresi Gizlilik metniyle tutarlı mı; HSTS `includeSubDomains` yazar, her alt alanın sertifikası
   hazır olsun.
9. **Canlıda dene:** `/saglik`, `/` (302, tarayıcı diline), formdan bir gerçek gönderim ve kutuya düşen ileti; sonra Search
   Console'a `sitemap.xml`.
