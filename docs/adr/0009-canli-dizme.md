# 0009: Canlı önizleme: uygulamanın gerçek ekranı, saf çekirdek, ince DOM kenarı

Tarih: 2026-12-24
Durum: Kabul edildi (yedinci sürüm: uygulamanın kesinleşen Program ekranı, son sözleriyle; önizleme = gerçek ekran kararı dördüncü sürümdendir)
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
- **Ölçülen sürüm:** `surum/6.1` dalı, uç `6637deda`, 24 Aralık 2026 13:09 (7.0 olarak çıkacak). **7.0 günü yeniden
  karşılaştırılacak.** Kaynak alınmaz; görünüş ölçülerden ve ekran görüntülerinden yeniden yazılır.
- Beklenen gerçek tek dosyadadır: `e2e/cizelge/gercek.json` (ölçülen sürüm, uygulamanın söz kalıpları, iki temanın
  renkleri). `demo.test.ts` sözleri, `koyu.spec.ts` renkleri buna karşı sınar.
- Görünüşe ait değerler iki yerdedir: renk ve ölçek `src/demo/cz-belirtec.css` (`--cz-…`, açık ve koyu), sözler
  `src/i18n/tr/cizelge/demo-uygulama.ts` (aynen uygulamadan) ve `demo.ts` (`site` ve `okuyucu` sitenindir).
- Çerçevenin dışı sitenin sesidir: davet, yönerge, "Baştan başla", üç kural, kısaltmalar, not. Çerçevede satış
  metni, dışarıda uygulama taklidi olmaz.
- Uygulamada olup burada çalışmayan düğme soluktur, `aria-hidden` ve imleçsizdir (`data-sus`); basana tek satır söz çıkar.
  Bu söz, çerçevenin içinde uygulamada olmayan tek sözdür (`demo.ts`, `eklenen`). 880 px'ten dar çerçevede bir bölümü çizilmez.

**Soluk duranlar:** Dosya, Ayarlar ve yardım, öbür beş sekme, Öğretmen görünümü, Baştan diz…, Kurallar, Daha fazla,
Haftadan çıkar, Dersi düzenle.
**Hiç çizilmeyenler:** deneme düğmesi, "Kaydedildi" yazısı (örnek hiçbir şey kaydetmez), durumun ayrıntı penceresi (›), gün
adının menüsü (▾), Kalanı diz, "Kaydır ve koy" sorusu, dizilmeyen dersleri elle alma, Sırala ve Branş seçimi, tek saatlik ders, dizerken yazan sözler
(bu küçük örnekte uygulama da saniyenin onda ikisinde bitirir).
**Bilinçli sapmalar** (`gercek.json`, `sapmalar`):

- **Haftadan çıkma yok.** Uygulama yer değiştiremeyen dersin yerini "Çıkar ve buraya koy" ile verir (sarı); önizleme o saati
  kırmızı gösterir ve nedenini yazar: tek düğmeyle dizilen örnekte yarım hafta kalmaz. Şeritteki "HK, MÜ: yer değişir, sorar"
  sözü de bu yüzden yalnız gerçekten yer değiştirecek dersleri sayar.
- **Bildirim durum yerinde** çıkar. Uygulamada pencerenin sağ altındaki boş yerdedir; önizlemede orada dersler durur.
- **Hiçbir söz kesilmez, hiçbir düğme ezilmez.** Uygulama uzun nedeni "…" ile keser, 577-742 px pencerede eldeki dersin şeridi
  ezilir; önizleme sözü küçültür, 1280 px'ten dar kapta uzun nedende çalışmayan iki düğmeyi çeker.
- **Dar çerçevenin üst çubuğunda** (< 46rem) yalnız açık sekme, Geri al ve İleri al durur (uygulama beş-altı satıra sarar);
  satır başı 72-120 px'tir (uygulamada 186).
- **Öbür sınıfların satırları** ders eldeyken uygulamadakinden az solar: yazı okunur kalır.
- Uygulama öğretmenin başka sınıftaki dersini de yer değiştirmeyi dener; önizleme öğretmenin o sınıfta olduğunu yazar.
- Satır boş haftada 64 (alçak pencere, telefon), 76, 84 ya da 88 px'tir; dizilince dizilmeyen derslerin yeri üç satıra geçer
  (37-45'er px; uygulamada satır 125). Çerçevenin boyu değişmez.

**Telefonda durum yeri** eldeki dersin iki düğmesi ve beş satırlık bildirim için 100 px ayırır. Boşta kalan üst yarısında,
uygulamadaki sırayla, soluk "Kurallar" ve "Daha fazla" durur; boş satır kalmaz.

**Sabitleme eklendi.** Uygulamada elle konan ders sabitlenir ve bildirim bunu söyler; sözü yazıp davranışı eklememek yanlış
olurdu. Telefonda tuzak değildir: sabitlenmiş derse basınca aynı yerde nedeni ve "Sabitlemeyi kaldır" durur, çerçevenin altındaki
yönerge de anlatır.

### Uygulama değişince

**7.0 çıkmadan önce ve sonraki her sürümde**, elle (CI uygulamayı okuyamaz, özel depodur):

1. `node .arac/gercek-denetim.mjs` (depoda değil, sahibin çalışma klasöründe): `gercek.json`'daki her söz kalıbını ve rengi
   uygulamanın tek dosyalık derlemesinde arar, bulamadığını yazar.
2. Uygulamanın yeni derlemesi ile önizleme aynı genişliklerde (1427, 1060, 968, 904, 742, 577, 356; açık ve koyu; boş, dizili, ders elde,
   ret, soru, bildirim) yan yana çekilir. Durağan ekran görüntüleri de aynı gün yenilenir.
3. Farklar önce `gercek.json`'a, sonra `--cz-…` belirteçlerine ve `demo.ts`'e işlenir; testler kalan yeri gösterir.
4. Dizili örnek hafta uygulamaya girilir, her dersin bütün saatlerdeki işareti ve sözü önizlemeyle karşılaştırılır.
5. "Ölçülen sürüm" satırı ve `gercek.json`'daki uç güncellenir.

### Yapı

- `src/demo/cekirdek/` saf TypeScript'tir (veri, yerleştirici, kurallar, bırakma sonucu, uygun saatler, geri ve
  ileri alma, öğretmenin haftası); DOM ve `src/` içe aktarmaz (dependency-cruiser `demo-cekirdek-saf`), kapsama ve mutasyon ayarı bu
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
  tıkla-bırak (WCAG 2.5.7), klavye (T/Enter/Boşluk, Esc, Ctrl+Z; ← → saat, ↑ ↓ sınıf, ders eldeyken ↑ ↓ gün ve Ctrl+← → uygun saat, PageUp/PageDown gün). P sabitler.
  Yer değiştirmeden önce soru çerçevenin içinde açılır (`role="alertdialog"`, odak "Vazgeç"te, çerçevenin gerisi `inert`).
  Görünmeyen güne: ok son günü geçince ya da ders gün okunda bekleyince sayfa döner.
- Reddedilen bırakışta ders elde kalır, sürüklenmiş olsa da; başka sınıfın satırına sürüklenen yerine döner ve söz
  şeritte 8 sn durur (uygulamadaki gibi).
  Neden şeritte yazar, ilgili kural çerçevenin altında vurgulanır. Bildirim 10 sn'de kapanır ve durum yerinde durur: hiçbir
  şeyi örtmez.
- Dokunarak sürüklerken hedef parmağın altındaki gözdür; kart parmağın üstünde süzülür.
- Ekran okuyucuya tek `role="status"` konuşur: fareyle gezerken susar, klavyede reddin nedenini, sonunda
  sonucu söyler. Aynı cümle yeniden söylenecekse yeniden yazılır. Durum yeri ve bildirim canlı bölge değildir.
- Çerçevenin boyu dizmeden, dizilince ve taşırken aynıdır: durum yeri baştan ayrılır, dizilmeyen derslerinki satırlara geçer.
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
