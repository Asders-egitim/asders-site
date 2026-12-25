# 0024: "Sırada ne var?" bölümü, örnekte PDF indirme, odak halkası uygulamadan

Tarih: 2026-12-25
Durum: Kabul edildi (ADR 0020'nin Çizelge sayfası sınırına bir bölüm ekler; ADR 0022'nin "yazdırma ve indirme örnekte
kapalıdır" maddesini indirme için değiştirir)
Kapı: 2Y

## Bağlam

Sahibi iki şey istedi: sıradaki işlerin Çizelge sayfasında tarihsiz yazılması (dördü de) ve örnekteki kâğıdın gerçekten
indirilebilmesi. Ayrıca sitenin öbür tarayıcı motorlarıyla denenmesinde odak halkasının Safari'de hiç yanmadığı görüldü.

## Karar

- **Bölüm:** "Dahası da var" ile indirme yeri arasında "Sırada ne var?" durur: nöbet listesi, seçmeli ders ve gruplar,
  telefondan görme, birlikte çalışma. Sıra uygulamanın iş sırasıdır. Tarih ve sürüm numarası yazılmaz, cümleler gelecek zamandadır.
- **Nöbet** ürünle birlikte çıkar: "Yayına çıkınca" rozetini taşır ve indirilecek dosyalar yayımlanınca (`veri/surum.json`)
  listeden kendiliğinden düşer. Kapalı hâlde "Bizim kuruma uyar mı?" yanıtı da nöbetin yayına çıkınca geleceğini söyler.
- **"Birlikte çalışma"** programın bilgisayarlar arasında eşitlenmesidir; iki kişinin aynı anda düzenlemesi değildir, madde bunu söyler.
- **Sınır:** bölüm en çok 70 sözcük, 1366 px'te 480 px, 390 px'te 780 px. Sayfanın eski sınırı (460 sözcük, 9000 ve 11800 px)
  bu bölüm sayılmadan aynen ölçülür. Sınırlar ölçümden önce kondu; taşınca metin ve boşluk kısaltıldı.
- **PDF:** örneğin kâğıt sayfasında "PDF indir" seçili kişinin kâğıdını seçili renkle indirir. Dosyayı uygulamanın kendi
  PDF üreticisi yapar, basım anı yazılmaz. Yazdırma, gönderme ve toplu indirme kapalı kalır.
- **PDF'in yolu:** dosya çerçevede üretilir, baytları `gosterim-pdf` iletisiyle siteye gelir, indirmeyi site başlatır
  (`src/cihaz/pdf.ts`). Site iletiyi kökeni, gönderen pencere, türü, "%PDF-" başı, 2 MB sınırı ve temizlenmiş dosya adıyla
  denetler. Örnek tek başına açıkken kendisi indirir; kapalı kapılarından yalnız bu işaretli bağlantı geçer.
- **Odak halkası:** uygulama odağın penceresine geldiğini ve gittiğini bildirir (`gosterim-odak`, `gosterim-odaksiz`). Halka
  yalnız klavyeyle gezene yanar: sitedeki son girdi tuşsa ya da Tab uygulamanın içinde basıldıysa (`src/cihaz/odak.ts`).
- **Yayın sırası:** önce site, sonra örnek. Eski site yeni iletileri tanımaz: düğmeye basılır, dosya inmez.

## Değerlendirilen seçenekler

- **`frame-src`'ye `blob:` eklemek:** çerçevenin kendi indirmesini Safari ve Firefox bu kural yüzünden durdurur. Kuralı
  gevşetmek bütün sayfaları etkiler; ileti yalnız bir dosya türünü geçirir.
- **Sürüm numarası yazmak:** sitede numara ve tarih söz sayılır; testler de yasaklar. Rozet "Yayına çıkınca" der.
- **Yalnız nöbeti yazmak:** kodu biten tek madde odur; sahibi dördünün de yazılmasını seçti.
- **`:focus-within`'i bırakmak:** Safari çerçevenin içindeki odağı görmez, Chromium fareyle açınca da yakar.
- **"PDF indirildi" yazısı:** indirmeyi tarayıcı zaten gösterir.

## Sonuçlar

- \+ Ziyaretçi çıktının nasıl göründüğünü kendi dosyasında görür; ne geleceğini sorması gerekmez.
- \+ Odak halkası üç motorda aynı davranır.
- − Yazılan dört madde sözdür: sıra değişirse sayfa da değişir (`RISKS.md`).
- − Site ile örnek arasındaki iletiler iki yerde yazılıdır (`src/cihaz/adres.ts` ve örneğe giden kopya); biri değişince öbürü de değişir.
- − Sayfa bir bölüm uzadı.
