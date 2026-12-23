# 0001: Ürün seviyesi: urun

Tarih: üretim anı (`.copier-answers.yml` ve git geçmişi)
Durum: Kabul edildi
Kapı: 2Y

## Bağlam

Her üründe aynı kapılar ilk günden açık olursa deneme amaçlı küçük işler yavaşlar; hiç açılmazsa ürün
çürür. Şablon iki seviye sunar ve seçim üretimde bir kez yapılır. Kural metinleri ve eşikler (dosya ≤
300 satır, fonksiyon ≤ 50 satır, parametre ≤ 4, bilişsel karmaşıklık ≤ 15) iki seviyede de aynıdır; seviye yalnız pahalı kapıları açar ya da kapatır.

## Karar

Bu ürün **urun** seviyesinde üretildi.

| Kapı                                   | prototip | urun |
| -------------------------------------- | -------- | ---- |
| biome (biçim, lint)                    | açık     | açık |
| fonksiyon ≤ 50 satır (`noExcessiveLinesPerFunction`) | açık     | açık |
| parametre ≤ 4 (`useMaxParams`)                      | açık     | açık |
| bilişsel karmaşıklık ≤ 15 (`noExcessiveCognitiveComplexity`) | açık     | açık |
| iç içe blok ≤ 3 (`nursery/noExcessiveNestedBlocks`)   | açık     | açık |
| dosya ≤ 300 satır (`noExcessiveLinesPerFile`)             | açık     | açık |
| kopya kod (jscpd, `kopya`; en az 6 satır/60 token, eşik %0) | açık     | açık |
| astro check + tsc (strict)             | açık     | açık |
| dosya uzunluğu ≤ 300                  | açık     | açık |
| sınır (depcruise; 0 modül = kırmızı)   | açık     | açık |
| gitleaks (kanca ve CI)                 | açık     | açık |
| yasal bilgi ve kimlik denetimi (`mimari_denetim`: yer tutucu, gerçek e-posta, wrangler kimliği) | açık     | açık |
| derleme (`astro build`) ve SEO testi (`dist/`) | açık     | açık |
| Worker birim ve kenar testleri         | açık     | açık |
| ölü kod (knip, `olu-kod`)              | kapalı   | açık |
| çekirdek kapsama eşiği ≥ %80        | kapalı   | açık |
| mutasyon (Stryker, break 60, haftalık) | kapalı   | açık |
| e2e (Playwright: JS kapalı, axe, CSP) CI'da | kapalı   | açık |
| Lighthouse CI bütçesi ve lychee kırık link (`site-denetim`) | kapalı   | açık |
| haftalık bağımlılık denetimi (npm audit) | kapalı   | açık |
| Cloudflare deploy (`CF_ENABLED` değişkeni) | kapalı   | hazır, değişkenle açılır |

Notlar (2026-11-19):

- Biome kuralları ürün tabanında (`biome.taban.json`, kaynak `ortak/biome.taban.json.jinja`) `error`
  düzeyindedir; sayılar `ortak/esikler.toml`'dan gelir. `noExcessiveNestedBlocks` **nursery** kuralıdır:
  adı, seçenekleri ya da davranışı sürümler arasında değişebilir; bu yüzden `@biomejs/biome` `package.json`'da
  ve kilitte **tam sürüme sabittir** (2.6.8, `^` yok). Biome güncellemesi bilinçli bir işlemdir: önce kuralların
  hâlâ çalıştığı (kıran senaryolar dahil) denenir. `.astro` dosyaları için Biome'un deneysel HTML desteği
  açıktır (`html.experimentalFullSupportEnabled`): şablon kısmı da bilinir, yalnız frontmatter değil.
- Kopya kod `jscpd` ile deterministik modda (`--semantic` yok) denetlenir; `src` ve `worker` taranır, eşikler
  `.jscpd.json` içinde `ortak/esikler.toml`'dan gelir. Test dosyaları taranmaz.
- Dosya uzunluğu iki yerde denetlenir (Biome `noExcessiveLinesPerFile` ve `npm run uzunluk`); ikisi de
  aynı eşiği `esikler.toml`'dan alır.
- Lighthouse CI bütçesi ve lychee yalnız `urun` seviyesinde üretilir: prototipte `lighthouserc.json` ve
  `lychee.toml` dosyası bile yoktur.

"Kapalı" betik yok demek değildir: `npm run olu-kod`, `npm run mutasyon` ve `npm run e2e` prototipte de
vardır ve elle çalıştırılabilir; yalnız `npm run kontrol` ve `ci.yml` onları zorunlu tutmaz.


## Değerlendirilen seçenekler

- **Tek seviye (hep tam kapı):** küçük denemelerde sürtünme yaratır.
- **Kapıları elle seçmek:** her ürün farklı bir kapı kümesine sahip olur; şablon güncellemesi zorlaşır.
- **İki seviye:** seçildi.

## Sonuçlar

- \+ Prototip hızlı kalır; urun ilk günden tam kapıyla başlar.
- − Prototipte kapsama, mutasyon ve Lighthouse bilgisi yoktur; geçişte test borcu çıkabilir.

## Çıkış planı

Seviye değişimi kapı eklemekten ibarettir (yukarıdaki tablo); veri ya da kod biçimi değişmez.
