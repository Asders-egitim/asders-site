# 0009: Canlı önizleme: uygulamanın gerçek ekranı, saf çekirdek, ince DOM kenarı

Tarih: 2026-12-24
Durum: Kabul edildi (beşinci sürüm: saat saat ızgara, bütün hafta görünümü, dürüst taşıma sözleri; önizleme = gerçek ekran kararı dördüncü sürümdendir)
Kapı: 2Y

Ürün deposundan taşındı (ADR 0011); "ana sayfa" ürün ana sayfasıdır (`/tr/cizelge/`).

## Bağlam

Ana sayfadaki canlı örnek, siteye özgü sadeleştirilmiş bir çizimdi: günler sütun, saatler satır, tek sınıf.
Uygulamanın dizme ekranı böyle değildir; ziyaretçi indirdiğinde başka bir şey görürdü. Tek sınıf, ürünün asıl
sözünü ("bir öğretmeni aynı saatte iki sınıfa koymaz") de sınatmıyordu. Sitenin CSP'si satır içi stil ve betiğe
izin vermez. Uygulamanın kaynağı özel, bu depo herkese açıktır.

## Karar

### Önizleme = gerçek ekran

- Ekran çerçevesinin içi yalnız ASDers Çizelge'nin **Program ekranıdır (Sınıf görünümü)**: satır = sınıf,
  sütun = gün × ders saati, iki saatlik ders tek kart (soyad ve ders kısaltması, öğretmenin rengi). Yazı boyları
  uygulamanın "Çok büyük" (%150) ayarıdır; `transform: scale` yoktur.
- **Ölçülen sürüm:** `surum/6.1` dalı, 2026-12-24, 2824. kayıt (7.0 olarak çıkacak). **7.0 çıkmadan önce yeniden
  karşılaştırılacak.** Kaynak alınmaz; görünüş ölçülerden ve ekran görüntülerinden yeniden yazılır.
- Beklenen gerçek tek dosyadadır: `e2e/cizelge/gercek.json` (ölçülen sürüm, uygulamanın söz kalıpları, iki temanın
  renkleri). `demo.test.ts` sözleri, `koyu.spec.ts` renkleri buna karşı sınar.
- Görünüşe ait değerler iki yerdedir: renk ve ölçek `src/demo/cz-belirtec.css` (`--cz-…`, açık ve koyu), sözler
  `src/i18n/tr/cizelge/demo.ts` (`uygulama` bölümü aynen uygulamadan; `site` ve `okuyucu` sitenindir).
- Çerçevenin dışı sitenin sesidir: davet, yönerge, "Baştan başla", üç kural, kısaltmalar, not. Çerçevede satış
  metni, dışarıda uygulama taklidi olmaz.
- Çalışmayan düğme çizilmez. Sekme sırası süstür (`aria-hidden`, imleçsiz); hepsi sığmıyorsa yerine pencere adı yazar.

**Bilerek atlananlar:** Dosya, Ayarlar, İleri al, deneme satırı, program adı, durum göstergesi (uygulamada yeniden
yazılıyor), Öğretmen görünümü, Kurallar, Daha fazla, yardım düğmesi, Hafta/Yarım hafta/Gün seçimi, havuzun
sıralaması ve sınıf başlıkları, "Boş saatleri azalt", havuza geri bırakma, sabitleme (iğne ve "sabitlendi" sözü), tek
saatlik ders, başka sınıftaki dersle yer değiştirme.
**Bilerek eklenen ya da değişen:**

- Ders eldeyken konacak yer görünen günlerde yoksa çubuk önce ne yapılacağını söyler ("Öbür günlere geçin: › Cum 3");
  gün okunun yanındaki düğme görünmeyen günlerin noktalı kutu sayısını yazar ("Uygun yer: Cum 3, Cmt 2"), basınca o güne
  geçer. Süs sekmeye basınca yalnız Program ekranının açık olduğu söylenir ve sekmeler
  biraz daha soluktur. Bu sözler `demo.ts`'in `eklenen` bölümündedir.
- **Adlar tektir** (yedinci tur): satır başında sınıfın tam adı yazar (uygulama "Mezun A" diye kısaltır), iletiler dersi
  kartındaki soyadla anar: "Kaya (Türkçe, Salı 3–4. saat)" (uygulama "HK Türkçe" yazar); havuz kartı ve sürüklenen kart da öyle.
- Saat başlığında dersin başladığı saat, iki saatlik kutunun üstünde bir kez ve dakikasıyla yazar ("10:00"); uygulamadaki
  gibi her saate yazılsa "10, 10" diye yinelenirdi.
- **Konamayan saat yalnız soluk taralıdır.** Uygulamanın kırmızısı üstünde durulan ya da basılan saatte ve retten sonra
  8 sn görünür. Reddin nedeni yalnız çubukta yazar (uygulama bildirimde de yazar).
- **Boş saat komşu dersi oynatmaz:** iki saat sığmıyorsa uygulama yandaki dersle yer değiştirir, önizleme nedenini söyler.
  "!" yalnız dolu, yer değiştirecek saattedir.
- Telefonda bildirim çıkmaz: olan biten çubukta, "Geri al" ile yazar. Ders eldeyken üstteki "Geri al" yalnız dersi bırakır.
- Yer değiştiremeyen iki derste uygulama oradaki dersi havuza kaldırabilir; önizleme reddeder ("Takas olmaz, …"):
  havuza geri bırakma burada yoktur.
- Sürüklemenin reddinde uygulamanın "Yeşil bir kutu seçin." cümlesi yazılmaz: ders eldeyken değildir, yeşil kutu görünmez.
- Telefondaki kadar dar çerçevede çubuk uygulamanın cümlesinin yalnız iş söyleyen yarısını yazar (uygulama "…" ile keser).
- Satır boş haftada 64 (tek gün), 84 (yarım hafta) ve 104 px'tir (hafta); alçak bilgisayar penceresinde 76 (≤ 912 px) ve
  64 (≤ 768 px). Dizilince havuz kalkar, yeri üç satıra geçer (27'şer px; uygulamada satır 120). Çerçevenin boyu değişmez. Havuz tek kart sırasıdır, sığmayanlar "+N" diye sayılır.
- Bildirim şeridin sağında durur; çubuğu, gün oklarını ve ızgarayı örtmez. Neden çubuğu
  akıştadır: yeri baştan ayrılır, sığmayan söz (büyük metin aralığı) onu uzatır, hiçbir şeyin üstüne binmez, sayfaya yapışmaz.
- Öbür sınıfların satırları uygulamadakinden az solar (yazı okunur kalır).
- Bekleyen haftada PDF'te uygulamanın "Bu programda dersiniz yok." sözü yerine ne olacağı yazar (bozuk sanılıyordu).

### Uygulama değişince

**7.0 çıkmadan önce ve sonraki her sürümde**, elle (CI uygulamayı okuyamaz, özel depodur):

1. `node .arac/gercek-denetim.mjs` (depoda değil, sahibin çalışma klasöründe): `gercek.json`'daki her söz kalıbını ve rengi
   uygulamanın tek dosyalık derlemesinde arar, bulamadığını yazar.
2. Uygulamanın yeni derlemesi ile önizleme aynı genişliklerde (1415, 892, 738, 356; açık ve koyu; boş, dizili, ders elde,
   ret, yer değiştirme) yan yana çekilir. Durağan ekran görüntüleri de aynı gün yenilenir.
3. Farklar önce `gercek.json`'a, sonra `--cz-…` belirteçlerine ve `demo.ts`'e işlenir; testler kalan yeri gösterir.
4. "Ölçülen sürüm" satırı ve `gercek.json`'daki kayıt numarası güncellenir.

### Yapı

- `src/demo/cekirdek/` saf TypeScript'tir (veri, yerleştirici, kurallar, bırakma sonucu, geri alma, öğretmenin
  haftası); DOM ve `src/` içe aktarmaz (dependency-cruiser `demo-cekirdek-saf`), kapsama ve mutasyon ayarı bu
  dizini de kapsar. DOM kenarı `src/demo/*.ts`, görünüş `src/demo/cz-*.css`.
- Kartlar taşınmaz: her gözün kartı kalıcıdır, `ciz.ts` haftaya göre yazısını değiştirir. Odak düşmez, düzen oynamaz.
- CSP: renk `data-renk`, işaretler `data-*`, sürüklenen hayaletin konumu yalnız CSSOM (`style.setProperty`).
- Sunucu dizilmiş haftayı çizer (betiksiz hâl: bütün hafta, darsa yana kayar); betik haftayı boşaltır.
- **Betik inmez ya da hata verirse** sahne betiksiz hâline döner (`[data-duragan]`): dizilmiş hafta, durağan cümle,
  ölü düğme yok. Ayrı küçük dış betik (`src/demo/bekci.js`) "load" anında `data-hazir` yoksa bunu işaretler (modül
  betikleri o andan önce koşar; CSP satır içi betiğe izin vermez); kurulum yarıda kalırsa `kenar.ts` sunucunun
  çizdiği haftayı geri koyar. Testli: `e2e/cizelge/butun.spec.ts`.
- Kaç gün görüneceğini CSS söyler (`--cz-gun`, `@container cz`), betik okur: 80rem ve üstünde bütün hafta (gün okları
  kalkar; 1920 px pencerede kap 1415 px'tir), 43rem'den itibaren yarım hafta, darda ve dar dokunmatikte tek gün.
- Izgara altı günün tek tablosudur, her ders saati bir gözdür. İki saatlik ders ilk saatinin gözünde iki sütun kaplar,
  ikinci saatinin gözü `data-ortulu` ile kalkar.

### Veri

- Üç sınıf (Mezun Sayısal A, B, Mezun Eşit Ağırlık), on öğretmen, 90 ders saati, sınıf başına bir derslik
  (101–103; öğretmenin PDF'inde yazar). Bütün dersler iki saatliktir; dizme 1., 3. ve 5. saatten başlatır, 7. saat boş
  kalır. Elle taşınan ders her saate konur (6–7 dahil); yalnız uzun teneffüsü bölemez. Adlar uydurmadır.
- Kurallar: Ayşe Uçar salı kapalı; Murat Ünal cumartesi ve pazar kapalı; bir sınıf aynı dersten günde en çok 2 saat.
  Bir öğretmen aynı saatte iki sınıfta olamaz.
- Yerleştirici açgözlüdür, geri dönmez, rastgelelik kullanmaz. Ders sırası sabittir, sonuç testle birebir sabitlenir;
  sınıfın günü 1. saatten başlar ve arada boş yer kalmaz.
- Sıra aranarak seçildi ve günün üçüncü dersi salıya en son konur: dizilmiş haftada her dersin göründüğü yarım haftada
  (salı dersinin salı günü) en az bir boş uygun yeri vardır (testli). Bedeli: ilk sayfada 25 yerine 22 ders görünür.

### Davranış

- Kendiliğinden oynamaz; dizme anlıktır (uygulamada da uçuş hareketi yoktur). Dizmenin kendisi de geri alınır.
- Üç eşdeğer yol: sürükleme (fare 12 px ve gözden çıkınca; parmak 350 ms basılı tutuş), tıkla-seç hedefe
  tıkla-bırak (WCAG 2.5.7), klavye (T/Enter/Boşluk, Esc, Ctrl+Z; ← → saat, ↑ ↓ sınıf, ders eldeyken ↑ ↓ gün ve Ctrl+← → uygun saat, PageUp/PageDown gün). Dokunmada
  yer değiştirmeyi ilk dokunuş sorar, ikincisi yapar. Görünmeyen güne: ok son günü geçince ya da ders gün okunda
  bekleyince sayfa döner.
- Tıklayarak, dokunarak ya da klavyeyle reddedilen bırakışta ders elde kalır, sürüklenen ders yerine döner; söz hangisiyse
  onu söyler (uygulamadaki gibi). Neden çubukta yazar, ilgili kural çerçevenin altında vurgulanır.
  Bildirim 10 sn'de, reddin nedeni 8 sn'de kapanır (klavyede durur); yeni hedef, Vazgeç ve Esc hemen kapatır.
- Dokunarak sürüklerken hedef parmağın altındaki gözdür; kart parmağın üstünde süzülür.
- Ekran okuyucuya tek `role="status"` konuşur: fareyle gezerken susar, klavyede reddin nedenini, dokunmada yer
  değiştirme sorusunu, sonunda sonucu söyler. Aynı cümle yeniden söylenecekse yeniden yazılır. Neden çubuğu ve bildirim canlı bölge değildir.
- Çerçevenin boyu dizmeden, dizilince ve taşırken aynıdır: çubuğun yeri baştan ayrılır, havuzunki satırlara geçer.
- Örnek hiçbir şeyi saklamaz ve göndermez (davetteki "hiçbir şey kaydedilmez" buna dayanır).

### Sahne

- Sahne sayfanın kabındadır (üst bilgi ve öbür bölümlerle tek sol kenar; kap 1320 px'te 82,5rem, 1536 px'ten
  itibaren pencereyle büyür). 1320 px ve üstünde telefon ekranın yanında, sabit genişliktedir ve iki kasanın üstü ve
  altı aynı hizadadır (PDF bu düzende küçük yazılır ki yedi gün ekranın boyuna sığsın); işaretlerin açıklaması ve
  yönerge ekranın hemen altında, telefonun sözü onların yanındadır. Darda telefon ekranın altındadır. İlk ekranın sözü ve düğmesi sahnenin
  iki sütunundadır. Çerçevenin altında yönerge, üç kural, işaretler ve "Baştan başla" durur; kısaltmalar ve notlar her
  genişlikte "Bu önizleme hakkında" bölümünde, 40rem'den dar ekranda PDF de paketin `Acilir` parçasıyla kapalı gelir
  (`hidden="until-found"`: sayfa içi arama ve çapa açar; yazdırmada açık basılır).
- Telefon, uygulamanın öğretmenin telefonu için hazırladığı PDF'in düzenidir (Hasan Kaya: üç sınıf, beş gün; yazısı PDF'e gömülen IBM Plex Sans). Çıktı
  kendi düzeninde kalır; koyu görünümde zemini kâğıt tonudur (`#e7eaf0`; saf beyaz göz alır). Eşitleme olmadığı için PDF'i kullanıcının gönderdiği yazılır.
- Koyu görünüm yalnız `:root[data-tema="koyu"]` ile gelir; sistem tercihi izlenmez (uygulamadaki gibi). Renkler
  yalnız `cz-belirtec.css`'tedir (`src/lib/sabit-renk.test.ts`). Ders kartlarının dar yazısını paketin
  `yazi-condensed.css`'i yalnız bu sayfada yükler.

## Sonuçlar

- \+ Ziyaretçi indireceği ekranı görür ve kurallarını sınar; kurallar tarayıcısız test edilir; yeni bağımlılık yok.
- − Uygulama değiştikçe önizleme eskir; karşılaştırma elle yapılır.
- − Yerleştirici ürünün motoru değildir; yalnız bu küçük örnek için yeterlidir.
- − 1740 px'ten dar pencerede aynı anda haftanın yarısı (telefonda bir günü) görünür; öğretmenin PDF'i bütün haftayı
  gösterir.
