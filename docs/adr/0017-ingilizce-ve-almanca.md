# 0017: İngilizce ve Almanca: marka sayfaları, yol tablosu ve kök adres

Tarih: 2026-12-24
Durum: Kabul edildi (ADR 0008'in "yalnız Türkçe" ve kökte 301, ADR 0003'ün "x-default = ana dil" kararını değiştirir; ürün sayfalarının dilleri ADR 0018)
Kapı: 1Y

## Bağlam

Sahibi: "ingilizce ve almanca da ekle"; "kaliteli düzgün tek tarz … kafa karıştırmayan", "çok yazı olmasın". Ürün
sayfalarının sözleri hâlâ değişiyor; marka sayfaları ve sahne oturdu. Uygulamanın kendisi iki dili de konuşur.

## Karar

### Sayfalar ve adresler

- Üç dilde: ana sayfa (canlı sahnesiyle), İletişim, Künye, Gizlilik, 404. Tarz ve rehber yalnız Türkçedir. Ürün
  sayfaları dil başına açılır: `site.config.json` `cizelgeDilleri` (bugün `["tr"]`); test, listeyi sözleri yazılmış
  dillerle (`urunCevirileri`) eşit tutar. Çevrilmeyen sayfa üretilmez, ona bağlantı verilmez, Türkçesine düşülmez.
- Adlar çevrilir (`/en/contact/`, `/de/impressum/`). Tek yol tablosu `src/lib/adres.ts`: sayfanın kimliği Türkçe yoludur;
  bağlantılar, dil değiştirici, canonical, hreflang ve harita ondan okur. Kaynak tektir (`src/sayfalar/<ad>.astro`), her
  dilin adresini `src/urun/butunlesme.ts` ekler. Worker `src/` içe aktarmaz; formun dönüş adresini test karşılaştırır.
- 404: `/en/404.html` ve `/de/404.html` (Cloudflare en yakınını verir). Dili belli olmayan adres Türkçe 404 görür.
- Dil değiştirici: üstte "TR EN DE", altta tam adlar; aynı sayfanın karşılığına gider; tek dildeki sayfada çizilmez.

### Kök adres

`Accept-Language`'da herhangi bir sırada (q=0 hariç) `tr` varsa ya da başlık yoksa `/tr/`; yoksa `de` varsa `/de/`; kalan
herkes `/en/`. 302, `Vary: Accept-Language`, `no-store`; çerez yok, seçim saklanmaz (`worker/core/dil.ts`).
`x-default`: ana sayfada kök, öbür sayfalarda İngilizcesi.

### Söz

- Çeviri değil, o dilde yazım: İngiliz yazımı, tırnak “ ”; Almancada "Sie", tırnak „ “, "Lehrkraft". Ürünün adı
  "ASDers Çizelge", yanında ne olduğu ("Weekly timetable", "Wochenstundenplan"). Fiyat, süre, uygunluk, kanun adı ve
  hangi dilde yanıt verileceği yazılmaz (`src/i18n/diller.test.ts`).
- Kurs ve dershane tek sözde toplandı: "tutoring centres", "Nachhilfeinstitute" (uygulama "Nachhilfeschule" der; "Schulen und Nachhilfeschulen" yinelenirdi). İki okur da "course
  centre / Kursanbieter" ayrımını tanımaz, tanıtım iki satırda kalır.
- "Impressum" yalnız Türkçe künyedeki bilgileri taşır; adres ya da şirket bilgisi uydurulmaz (`RISKS.md`).

### Sahne

Uygulama bu dillerde pazartesi–cuma açılır: örnek hafta da öyledir (`src/demo/cekirdek/okul.ts`; 12-A, 12-B, 12-C, sınıf
başına 12 ders). Çerçevenin içi uygulamanın sözleridir (`e2e/cizelge/gercek.{en,de}.json`). Beş günün ikinci sayfası
çarşambadan başlar: üç sütun hep dolu. Betik dili `<html lang>`'dan okur; üç dilin sözleri aynı pakettedir.

### Form ve e-posta

Etiket, hata, başarı ve Turnstile sayfanın dilindedir. Bize gelen e-posta Türkçe kalır; konunun sonuna `[EN]` / `[DE]`,
gövdeye "Sayfanın dili" eklenir (ikisi sabit listeden, ADR 0004). Lisans isteği yalnız ürünün açık olduğu dilde kabul edilir.

## Değerlendirilen seçenekler

- **Astro `i18n` yönlendirmesi:** adres adlarını çevirmez.
- **Seçilen dili saklamak:** çerez ya da depolama ister; "çerez yok" sözü bozulur.
- **Tarayıcının yalnız ilk diline bakmak:** İngilizce tarayıcılı Türkçe okuru her gelişte İngilizceye giderdi.
- **Sahnede Türk kurs haftası:** salı–pazar haftası o okura yabancıdır, uygulama da öyle açılmaz.

## Sonuçlar

- \+ Eksik anahtar tipte, sızan Türkçe söz ve tek yönlü hreflang derlenmiş sayfada kırmızıdır.
- − Her marka cümlesi üç kez yazılır; Almancayı anadili olan biri okumadı.
- − Ürün Türkçede açılıp öbür dillerde açılmazsa İngilizce ve Almanca sayfa "henüz yayında değil" demeyi sürdürür:
  açılıştan önce ürün sayfaları çevrilir ya da bu söz değiştirilir (`RISKS.md`).

## Çıkış planı

Bir dil bırakılırsa `diller`den ve yol tablosundan çıkar; Worker eski adresleri `/tr/` karşılığına 301 ile gönderir.
