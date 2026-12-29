# 0024: "Sırada ne var?" bölümü, örnekte PDF indirme, odak halkası uygulamadan

Tarih: 2026-12-25
Durum: Kabul edildi (bölümün sırası, nöbet maddesi ve sınırı ADR 0026 ile değişti; ADR 0020'nin Çizelge sayfası sınırına bir bölüm ekler; ADR 0022'nin "yazdırma ve indirme örnekte
kapalıdır" maddesini indirme için değiştirir)
Kapı: 2Y

## Bağlam

Sahibi iki şey istedi: sıradaki işlerin Çizelge sayfasında tarihsiz yazılması (dördü de) ve örnekteki kâğıdın gerçekten
indirilebilmesi. Ayrıca sitenin öbür tarayıcı motorlarıyla denenmesinde odak halkasının Safari'de hiç yanmadığı görüldü.

## Karar

- **Bölüm:** "Dahası da var" ile indirme yeri arasında "Sırada ne var?" durur: nöbet listesi, sınıfı gruplara bölme ve
  seçmeli ders, öğretmenin telefonunda program, programı eşitleme. Sıra uygulamanın iş sırasıdır. Tarih ve
  sürüm numarası yazılmaz, cümleler gelecek zamandadır.
- **Nöbet** ürünle birlikte çıkar: "Çizelge'yle birlikte" rozetini taşır ve indirilecek dosyalar yayımlanınca
  (`veri/surum.json`) listeden kendiliğinden düşer. Kapalı hâlde "Bizim kuruma uyar mı?" yanıtı da nöbetin ürünle çıkacağını
  söyler; o yanıt okulun kapsam cümlesini (`yapmaz.ts`) kullanmaz, çünkü cümle bugünkü uygulamayı anlatır.
- **Başlıklar işin kendisini söyler:** uygulamanın iş listesindeki "birlikte çalışma" sitede "Programı eşitleme"dir
  (bilgisayarlar arasında; iki kişi aynı anda düzenleyemez), "telefondan görme" "Öğretmenin telefonunda"dır (öğretmen görür,
  düzenlemez). Okur başlıktan fazlasını anlamasın.
- **Sınır:** bölüm en çok 70 sözcük, 1366 px'te 480 px, 390 px'te 780 px. Sayfanın eski sınırı (460 sözcük, 9000 ve 11800 px)
  bu bölüm sayılmadan aynen ölçülür. Sınırlar ölçümden önce kondu; taşınca metin ve boşluk kısaltıldı.
- **PDF:** örneğin kâğıt sayfasında "PDF indir" seçili kişinin kâğıdını seçili renkle indirir. Dosyayı uygulamanın kendi
  PDF üreticisi yapar; kâğıda basım anı yazılmaz, dosyanın adı indirme anını taşır. Yazdırma, gönderme ve toplu indirme
  kapalı kalır.
- **PDF'in yolu:** dosya çerçevede üretilir, baytları `gosterim-pdf` iletisiyle siteye gelir, indirmeyi site başlatır
  (`src/cihaz/pdf.ts`). Site iletiyi kökeni, gönderen pencere, türü, "%PDF-" başı, 2 MB sınırı ve temizlenmiş dosya adıyla
  denetler. Dosya yalnız öndeki canlı cihazdan, ziyaretçinin basışının ardından ve saniyede en çok bir kez iner
  (`src/cihaz/ileti.ts`): örnek bozulsa da dokunulmadan dosya indiremez. Tarayıcı bir basışı yaklaşık 5 sn sayar; bozuk bir
  örnek o sürede saniyede bir, en çok beş dosya indirebilir (üç motorda ölçüldü). Örnek tek başına açıkken kendisi indirir;
  kapalı kapılarından yalnız bu işaretli bağlantı geçer.
- **Odak halkası:** uygulama odağın penceresine geldiğini ve gittiğini bildirir (`gosterim-odak`, `gosterim-odaksiz`),
  kendi girdisini de ekler (`girdi`: Tab "klavye", basış "fare"). Halka yalnız klavyeyle gezene yanar: son girdi, sitede ya da
  uygulamada, tuşsa (`src/cihaz/odak.ts`).
- **Örnek açılırken odak:** örnek kendiliğinden açılınca "Canlı deneyin" düğmesi kaybolur. Odak o düğmedeyse uygulamaya
  geçer; başka yerdeyse yerinde kalır. Düğmeye basıp başka yere geçenin odağı da geri alınmaz.
- **İletinin kaynağı** iki ölçüyle aranır: örneğin adresi ve cihazın kendi çerçevesi (`src/cihaz/ileti.ts`).
- **Yayın sırası:** önce site, sonra örnek. Eski site yeni iletileri tanımaz: düğmeye basılır, dosya inmez. Yeni site eski
  örnekle kırılmaz: düğme yoktur, halka örnek yenilenene dek yanmaz (örnek tarayıcıda bir saat saklanır).
- Örneğe giden kopyanın betikleri bu depoda değildir; iletilerin adları sitede `src/cihaz/adres.ts` dosyasındadır.

## Değerlendirilen seçenekler

- **`frame-src`'ye `blob:` eklemek:** çerçevenin kendi indirmesini Safari ve Firefox bu kural yüzünden durdurur. Kuralı
  gevşetmek bütün sayfaları etkiler; ileti yalnız bir dosya türünü geçirir.
- **Sürüm numarası yazmak:** sitede numara ve tarih söz sayılır; testler de yasaklar. Rozet "Çizelge’yle birlikte" der.
- **Yalnız nöbeti yazmak:** kodu biten tek madde odur; sahibi dördünün de yazılmasını seçti.
- **`:focus-within`'i bırakmak:** Safari çerçevenin içindeki odağı görmez, Chromium fareyle açınca da yakar.
- **"PDF indirildi" yazısı:** site dosyanın kaydedildiğini bilemez (telefonda tarayıcı önce sorar); bilmediğini yazmaz.
- **Nöbet sözlerini tek değere bağlamak** (bölüm, Yardım, kapsam cümlesi birlikte değişsin): Yardım'ın yeni metni
  ürünün o günkü hâlini ister; yayın günü işidir (`README.md`, `RISKS.md`).

## Sonuçlar

- \+ Ziyaretçi çıktının nasıl göründüğünü kendi dosyasında görür; ne geleceğini sorması gerekmez.
- \+ Odak halkası üç motorda aynı davranır. Gerçek örnekle Chromium, WebKit ve Firefox'ta denendi (25 Aralık 2026):
  fare, dokunuş ve Enter ile basış çerçeveden siteye geçer ve dosya iner; basışsız ileti indirmez. Birim ve tarayıcı
  testleri basışı elle verir, çünkü test aracının her komutu basış sayılır.
- − Yazılan dört madde sözdür: sıra değişirse sayfa da değişir (`RISKS.md`).
- − Yayın günü nöbet bu bölümden kendiliğinden düşer ama Yardım ve kapsam cümlesi "nöbet listesi hazırlamaz" demeyi
  sürdürür; onlar elle değişir. Nöbet o sürümde çıkmazsa madde elle geri konur.
- − Site ile örnek arasındaki iletiler iki yerde yazılıdır (`src/cihaz/adres.ts` ve örneğe giden kopya); biri değişince öbürü de değişir.
- − Sayfa bir bölüm uzadı.
