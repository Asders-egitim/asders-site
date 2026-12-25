# 0009: Canlı önizleme: uygulamanın gerçek ekranı, saf çekirdek, ince DOM kenarı

Tarih: 2026-12-24
Durum: ADR 0020 ile değişti (canlı uygulama; eskisi: sekizinci sürüm: önizleme cihaz sahnesine sadeleşti, ADR 0014; önizleme = gerçek ekran kararı dördüncü sürümdendir)
Kapı: 2Y

Ürün deposundan taşındı (ADR 0011). Önizleme yalnız ASDers ana sayfasındadır (`/tr/`); ürün ana sayfası
uygulamanın ekran görüntüsünü gösterir (ADR 0014).

## Bağlam

Ana sayfadaki canlı örnek, siteye özgü sadeleştirilmiş bir çizimdi: günler sütun, saatler satır, tek sınıf.
Uygulamanın dizme ekranı böyle değildir; ziyaretçi indirdiğinde başka bir şey görürdü. Tek sınıf, ürünün asıl
sözünü ("bir öğretmeni aynı saatte iki sınıfa koymaz") de sınatmıyordu. Sitenin CSP'si satır içi stil ve betiğe
izin vermez. Uygulamanın kaynağı özel, bu depo herkese açıktır.

## Karar

### Önizleme = gerçek ekran

- Öndeki cihazın içi ASDers Çizelge'nin **Program ekranından (Sınıf görünümü) bir parçadır**: satır = sınıf,
  sütun = gün × ders saati, iki saatlik ders tek kart (soyad ve ders kısaltması, öğretmenin rengi). `transform: scale`
  yoktur; en küçük yazı 16 pikseldir.
- **Ölçülen sürüm:** `surum/6.1` dalı, uç `6637deda`, 24 Aralık 2026 13:09 (7.0 olarak çıkacak). **7.0 günü yeniden
  karşılaştırılacak.** Kaynak alınmaz; görünüş ölçülerden ve ekran görüntülerinden yeniden yazılır.
- Beklenen gerçek tek dosyadadır: `e2e/cizelge/gercek.json` (ölçülen sürüm, uygulamanın söz kalıpları, iki temanın
  renkleri). `demo.test.ts` sözleri, `koyu.spec.ts` renkleri buna karşı sınar.
- Görünüşe ait değerler iki yerdedir: renk ve ölçek `src/demo/cz-belirtec.css` (`--cz-…`, açık ve koyu), sözler
  `src/i18n/tr/cizelge/demo-uygulama.ts` (aynen uygulamadan) ve `demo.ts` (`site` ve `okuyucu` sitenindir).
- Çerçevenin dışı sitenin sesidir: tek satır söz, ders eldeyken işaretlerin anlamı. Çerçevede satış metni, dışarıda
  uygulama taklidi olmaz.
- Uygulamanın üst satırı (program adı, sekmeler) yalnız görünüştür: düğme değildir, `aria-hidden` taşır.

**Sekizinci sürüm (24 Aralık 2026):** sahibi "tamamı olmasın, uygulamanın bir kısmı sadece" dedi. Kalanlar: üst satır, tek
şerit (durum sözü, gün okları, "Programı diz", "Geri al"; ders eldeyken "Vazgeç") ve ızgara; telefonda altında öğretmenin
haftası. Çizilmeyen her düğmenin sözü `gercek.json`'dan düştü.
**Bilinçli sapmalar** (`gercek.json`, `sapmalar`):

- **"Programı diz" hep basılabilir ve sormaz.** Uygulama dizili programı "Baştan diz…" ile, sorarak yeniden dizer. Sahnede
  kaybedilecek bir şey yoktur; düğme dizmenin kendisini gösterir ve haftayı başa döndürür.
- **Dizme izlenir ve sonucu söylenir.** Dersler 1,4 saniyede tek tek oturur, şeritte "Diziliyor…" yazar. Elle taşınan ders
  eski yerine döndüyse uygulamanın sözü "Hafta baştan dizildi." durum yerinde 8 saniye durur ve "Geri al" belirginleşir.
- **"Yeşil, noktalı saate basın. ⇄ işaretli dersle yer değişir."** (renk tek başına tarif etmez, WCAG 1.3.3) Uygulama saatleri sayar ve sarı işaretleri öğretmenin baş
  harfleriyle açıklar ("EA, KA: yer değişir"); kartlarda soyad yazdığı için ziyaretçi eşleyemedi. Boş sarı saatte de harf
  yerine ⇄ durur. Ekran okuyucu ayrıca uygun saatleri tam adlarıyla duyar.
- **Konamayan dolu kart ✕ taşır:** uygulamada yalnız kenar rengiyle ayrılır.
- **"Geri al" gün oklarından öncedir:** telefonda durum sözünün yanına sığar, ızgaradan geriye giden odak ilk "Vazgeç"i bulur.
- **Sabitleme yok.** Uygulama elle konan dersi sabitler ve bildirir. Sahnede aynı ders hemen yeniden taşınabilir; çekirdeğin
  sabitleme kuralı durur, DOM kenarı kaldırır. Taşımanın bildirimi de yoktur: "Geri al" şerittedir.
- **Haftadan çıkma yok.** Uygulama yer değiştiremeyen dersin yerini "Çıkar ve buraya koy" ile verir (sarı); sahne o saati
  kırmızı gösterir ve nedenini yazar.
- **Hiçbir söz kesilmez.** Uygulama uzun nedeni "…" ile keser; sahne kısa nedeni bütünüyle yazar.
- **Öbür sınıfların satırları** ders eldeyken uygulamadakinden az solar: yazı okunur kalır.
- Uygulama öğretmenin başka sınıftaki dersini de yer değiştirmeyi dener; sahne öğretmenin o sınıfta olduğunu yazar.
- **Izgaranın altındaki soluk satırlar ve sağındaki öbür günün ucu süstür** (`cekirdek/devam.ts`, `cz-devam.css`):
  uygulamada sınıf listesi ve hafta böyle sürer. Öğretmenleri örnekteki on öğretmenden değildir; taşınan dersle çakışmaz.
- **Öğretmenin haftası** uygulamanın kişi sayfasındaki tablodan sadeleştirildi: gün başına renkli dersler, kapalı gün taralı.
- Başlıkta saat yalnız derslerin başladığı sütunlarda (1, 3, 5) ve yanındaki çizgiye değmeden sığdığı ende yazar: 16
  pikselden küçülmez.

### Uygulama değişince

**7.0 çıkmadan önce ve sonraki her sürümde**, elle (CI uygulamayı okuyamaz, özel depodur):

1. `node .arac/gercek-denetim.mjs` (depoda değil, sahibin çalışma klasöründe): `gercek.json`'daki her söz kalıbını ve rengi
   uygulamanın tek dosyalık derlemesinde arar, bulamadığını yazar.
2. Uygulamanın yeni derlemesi ile önizleme aynı genişliklerde (918, 734, 340; açık ve koyu; dizili, ders elde, ret,
   soru) yan yana çekilir. Durağan ekran görüntüleri de aynı gün yenilenir.
3. Farklar önce `gercek.json`'a, sonra `--cz-…` belirteçlerine ve `demo.ts`'e işlenir; testler kalan yeri gösterir.
4. Dizili örnek hafta uygulamaya girilir, her dersin bütün saatlerdeki işareti ve sözü önizlemeyle karşılaştırılır.
5. "Ölçülen sürüm" satırı ve `gercek.json`'daki uç güncellenir.

### Yapı

- `src/demo/cekirdek/` saf TypeScript'tir (veri, yerleştirici, kurallar, bırakma sonucu, uygun saatler, geri ve
  ileri alma, öğretmenin haftası); DOM ve `src/` içe aktarmaz (dependency-cruiser `demo-cekirdek-saf`), kapsama ve mutasyon ayarı bu
  dizini de kapsar. DOM kenarı `src/demo/*.ts`, görünüş `src/demo/cz-*.css`.
- Kartlar taşınmaz: her gözün kartı kalıcıdır, `ciz.ts` haftaya göre yazısını değiştirir. Odak düşmez, düzen oynamaz.
- CSP: renk `data-renk`, işaretler `data-*`, sürüklenen hayaletin konumu yalnız CSSOM (`style.setProperty`).
- Sunucu dizilmiş haftayı çizer; betik aynı sabitten (`baslangicHaftasi`) başlar, hiçbir şeyi silmez. **Betik inmez ya da
  hata verirse** sayfa olduğu gibi kalır: `data-hazir` gelene kadar düğmeler görünmez, küçük cihazlar basılmaz, sahnenin sözü "Örnek
  bir haftalık program." olur.
- Kaç gün görüneceğini CSS söyler (`--cz-gun`, `@container cz`), betik okur: ekranda ve tablette yarım hafta, telefonda
  tek gün.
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

- Kendiliğinden oynamaz. Ziyaretçinin yaptığı iş görünür geçişle olur: dersler 1,4 saniyede sırayla oturur, taşınan ders
  yeni yerine kayar, öbür cihazlarda bir kez parlar. "Hareketi azalt"ta hepsi anlıktır.
- Üç eşdeğer yol: sürükleme (fare 12 px ve gözden çıkınca; parmak 350 ms basılı tutuş), tıkla-seç hedefe
  tıkla-bırak (WCAG 2.5.7), klavye (T/Enter/Boşluk, Esc, Ctrl+Z; ← → saat, ↑ ↓ sınıf, ders eldeyken ↑ ↓ gün ve Ctrl+← → uygun saat, PageUp/PageDown gün).
  Yer değiştirmeden önce soru çerçevenin içinde açılır (`role="alertdialog"`, odak "Vazgeç"te, çerçevenin gerisi `inert`).
  Ders eldeyken odak sahnenin dışına çıkarsa ders bırakılır; şerit ve yan cihazlar sahnenin içidir.
  Görünmeyen güne: ok son günü geçince ya da ders gün okunda bekleyince sayfa döner.
- Reddedilen bırakışta ders elde kalır, sürüklenmiş olsa da; başka sınıfın satırına sürüklenen yerine döner ve söz
  şeritte 8 sn durur (uygulamadaki gibi).
  Neden şeritte yazar.
- Dokunarak sürüklerken hedef parmağın altındaki gözdür; kart parmağın üstünde süzülür.
- Ekran okuyucuya tek `role="status"` konuşur: gezerken susar (klavyede nedeni odaklanan gözün adı taşır), ders
  alınınca uygun saatleri, sonunda sonucu söyler. Aynı cümle yeniden söylenecekse yeniden yazılır. Durum yeri canlı bölge değildir.
- Şeridin yeri baştan ayrılıdır: ders ele alınınca ya da neden yazınca düzen oynamaz.
- Örnek hiçbir şeyi saklamaz ve göndermez (davetteki "hiçbir şey kaydedilmez" buna dayanır).

### Sahne

- Cihazların yeri, öne alma ve küçük görünüşler: ADR 0014.
- Koyu görünüm yalnız `:root[data-tema="koyu"]` ile gelir; sistem tercihi izlenmez (uygulamadaki gibi). Renkler
  yalnız `cz-belirtec.css`'tedir (`src/lib/sabit-renk.test.ts`). Ders kartlarının dar yazısını paketin
  `yazi-condensed.css`'i yalnız sahnesi olan sayfa yükler.

## Sonuçlar

- \+ Ziyaretçi indireceği ekranı görür ve kurallarını sınar; kurallar tarayıcısız test edilir; yeni bağımlılık yok.
- − Uygulama değiştikçe önizleme eskir; karşılaştırma elle yapılır.
- − Yerleştirici ürünün motoru değildir; yalnız bu küçük örnek için yeterlidir.
- − Ekranda aynı anda haftanın yarısı, telefonda bir günü görünür.
