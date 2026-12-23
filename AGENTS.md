# AGENTS.md

asders-site: Astro + Cloudflare Worker çok dilli site (seviye: urun). Yanıtlar ve belgeler Türkçe. `CLAUDE.md` bu dosyayı aynen alır.

## Komutlar

- `npm run kontrol` (= `npm run kontrol`): kapı uyumu (`npm run kapi`, ilk adım), biome (karmaşıklık, parametre, fonksiyon/dosya uzunluğu, iç içe blok), `astro check` (tip), dosya uzunluğu, kopya kod (jscpd), sınır (dependency-cruiser; 0 modül kırmızı), ölü kod (knip), `astro build`, vitest (birim, kenar, SEO) + kapsama. Commit/PR öncesi yeşil olmalı. CI aynısını çalıştırır.
- `npm run lint:duzelt`: biçim ve güvenli lint düzeltmeleri.
- `npm run kapi`: `scripts/check_gates.py`; kapıyı gevşeten ya da bastırma tabanını (`.kapi-taban.json`) aşan değişiklik kırmızı olur. `kontrol` içinde `scripts/mimari_denetim.py` de koşar (MIMARI.md, ADR biçimi, AGENTS/CLAUDE eşliği, `ci.yml` etiketi, `site.config.json` yer tutucusu, wrangler kimliği, gerçek e-posta); pre-push'ta da koşar, CI yoksa `CI_YOK=1` yalnız `ci.yml` etiketini atlar. Kural gevşetilmez; kod düzeltilir.
- İz [K37]: `npm run kontrol` her kapıyı `.iz/kosular/<koşu>.jsonl` adım günlüğüne yazar (`scripts/kontrol.ts`), sonda kayıtsız kapı kırmızıdır; `npm run iz` karar defterinin (`iz/defter.jsonl`) hash zincirini doğrular. Karar ve istisna deftere (`iz/defter.ts` `ekle`), makine sonuçları günlüğe; `iz/` şablondan gelir, elle değiştirilmez.
- `npm run dev`: Astro geliştirme sunucusu. `npm run preview`: derlenmiş site + Worker (`wrangler dev --local`).
- `npm run e2e`: derler, Playwright testlerini koşar (JS kapalı gezinti, axe, CSP; CI'da da çalışır).
- `npm run mutasyon`: StrykerJS, `worker/core` (haftalık CI; puan < %60 ise kırılır).
- CI'da ayrıca `site-denetim`: Lighthouse CI bütçesi (`lighthouserc.json`) ve lychee kırık link (`lychee.toml`).
- Yeni ürün alanı: `docs/MIMARI.md` Adım 0; kararlar `docs/adr/`.

Bu dosyadaki kurallar ve eşikler şablondaki `ortak/` kaynağından gelir; elle düzenlenmez, `copier update` ile güncellenir.

## 11 kural (özet; tam metin `temiz-mimari.md`)

1. Çekirdek (core) dışarıyı bilmez: framework, veritabanı, dosya sistemi, ağ ve tarayıcı yok.
2. Bağımlılık içe doğru akar: adaptörler ve kenarlar çekirdeği import eder, tersi olmaz.
3. Port'u kullanan tanımlar (arayüz) çekirdekte durur; adaptör uygular.
4. G/Ç (SQL, fetch, dosya, depolama) yalnız adaptör dosyalarında.
5. Girdi kenarda şemayla ayrıştırılır; değişmezleri çekirdek korur.
6. Sınırdan düz veri geçer; satır, istek ya da framework nesnesi geçmez.
7. İşlem başına bir kullanım durumu: düz fonksiyon, test birimi odur.
8. Bağlama (kompozisyon) tek yerde yapılır.
9. Özellikler birbirini import etmez; ortak kod `shared/` altına çıkar.
10. İş mantığı DB, HTTP ve arayüz olmadan test edilir; kenarlar gerçek bağımlılıkla (DB mock'lanmaz).
11. Sınır kuralları CI'da derlemeyi kırar; kural gevşetilmez.

## Araçla denetim

Kurallar yazılı kalmaz: CI ve `npm run kontrol` aracı koşar, ihlal derlemeyi kırar ve iletide düzeltme yönü yazar
(depcruise `comment`, import-linter `broken_contract_guidance`). Kural 5 ve 8 de araçla denetlenir.

| Kural | Python (import-linter) | TypeScript (dependency-cruiser) |
|---|---|---|
| 1, 2, 4 çekirdek ve bağımlılık yönü | `layers`, `forbidden` sözleşmeleri | çekirdek saflığı kuralları (`forbidden`) |
| 5 kenarda şema | pyright strict (tip kaçışı yok); ayrı bir yapı kuralı yok | hono-workers: `required` kuralı `routes-zod-ister`, her `features/*/routes.ts` zod'a bağlı olmalı |
| 8 tek bağlama noktası | `protected` sözleşmesi: adaptörler yalnız `cli` bağlama noktasından | adaptör ve depo dosyalarını yalnız bağlama noktası import eder (hono-workers, astro-site, vite-react) |
| 9 özellikler birbirini import etmez | `independence`, `acyclic_siblings`, `private_modules` | özellikler arası import yasağı; `circular` (modül ve `scope: folder`) |
| Sessiz yeşil yok | boş sözleşme kırılır | `couldNotResolve` ve `no-orphans` (test ve yapılandırma dışlanır) |

## Eşikler (ilk günden açık)

| Ölçü | Eşik |
|---|---|
| Dosya uzunluğu | ≤ 300 satır (test hariç) |
| Fonksiyon uzunluğu | ≤ 50 satır |
| Bilişsel karmaşıklık | ≤ 15 (TS: biome, Python: complexipy) |
| Parametre sayısı | ≤ 4 |
| İç içe blok | ≤ 3 (erken dönüş; TS: biome nursery, Python: ruff PLR1702) |
| Kopya kod | jscpd, kopya blok yüzdesi ≤ %0 (en az 6 satır ve 60 token) |
| Tip kaçışı | `any`/`Any`, `@ts-ignore`/`# type: ignore` yok |
| Döngüsel bağımlılık | 0 |
| Sınır denetimi | taranan modül sayısı 0 ise kapı kırılır (sessiz yeşil yok) |
| Core satır kapsaması | ≥ %80 |
| Core mutasyon puanı | ≥ %60 (haftalık CI) |
| Birim test süresi | < 60 sn |

## Kapıyı asla gevşetme

Kapı kırılırsa kod düzeltilir. Eşik, biome/ruff/complexipy/jscpd/depcruise/import-linter/knip/vulture/tsconfig kuralı ve
kapsama eşiği değiştirilmez; `biome-ignore`, `@ts-ignore`, `noqa`, `type: ignore` ya da sınır muafiyeti
eklenmez. Eşik gerçekten yanlışsa ADR yazılır ve şablonun sahibine sorulur; tek üründe sessizce
gevşetmek yasaktır.

## Bu yığına özgü

- `src/` Astro sitesi (statik çıktı `dist/`), `worker/` Cloudflare Worker: `worker/index.ts` tek bağlama noktası, `worker/core/` saf mantık (framework, ağ, dosya sistemi ve `src/` import etmez); `src/` ile `worker/` birbirini import etmez.
- Yasal bilgiler (Impressum/Datenschutz sorumlusu, adres) yalnız `site.config.json` içindedir; `‹...›` yer tutucusu doldurulana kadar `mimari_denetim` kırmızıdır. Şablonda ve testlerde gerçek kişisel bilgi yoktur.
- Sır repoya girmez; yalnız `.dev.vars.example` (ad listesi). Canlı sırlar `wrangler secret put` ile verilir (README "Sırlar ve değişkenler").
- Satır içi script ve stil yoktur (CSP `unsafe-inline` içermez); Astro `inlineStylesheets: "never"`, `assetsInlineLimit: 0`.
- Sitemap `lastmod` git geçmişinden gelir: derleme tam klon (`fetch-depth: 0`) ister; sığ klonda `CI=true` iken derleme açık mesajla kırılır.
- Yeni terim `GLOSSARY.md`'ye; bilinçli kestirme `RISKS.md`'ye tarihli yazılır.
