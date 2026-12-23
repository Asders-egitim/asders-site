# 0009: Canlı dizme: saf çekirdek, ince DOM kenarı, kendiliğinden oynamaz

Tarih: 2026-12-23
Durum: Kabul edildi (aynı gün ikinci sürüm: 23 denetçi raporu; üçüncü sürüm: tur 2, 28 denetçi)
Kapı: 2Y

Ürün deposundan taşındı (ADR 0011); "ana sayfa" ürün ana sayfasıdır (`/tr/cizelge/`).

## Bağlam

Ana sayfa ürünü küçültülmüş ekran görüntüsüyle değil, bir grubun haftasını gerçekten dizerek anlatır.
Kurallar yanlış gösterilirse site ürün hakkında yanlış söz vermiş olur. Sitenin CSP'si satır içi stil ve
betiğe izin vermez. İlk sürümde dolu göze bırakma hep reddediliyor, telefonda altı günün yarısı görünüyor,
taşıma yalnız sürükleme ve klavyeyle yapılıyordu.

## Karar

### Yapı

- `src/demo/cekirdek/` saf TypeScript'tir (veri, yerleştirici, kurallar, bırakma sonucu, geri alma); DOM ve
  `src/` içe aktarmaz (dependency-cruiser `demo-cekirdek-saf`), kapsama ve mutasyon ayarı bu dizini de
  kapsar. DOM kenarı `src/demo/*.ts`, düzen ve işaretler `src/demo/*.css`, sözler `src/i18n/tr/cizelge/demo.ts`.
- CSP: stil ve betik ayrı dosyadadır; renk `data-renk`, işaretler `data-*`, sürüklenen kutunun konumu yalnız
  CSSOM (`style.setProperty`), hareketler WAAPI ile verilir. `innerHTML`, `style=""`, `define:vars` yok.
- Sunucu dizilmiş haftayı çizer (betiksiz hâl); betik dersleri gizli depoya alıp ders kümelerine sayar.

### Veri

- Grup "Mezun Sayısal A" (hafta içi gündüz kursta olabilen grup mezunlardır). Salı-Pazar, günde 7 saat,
  36 ders saati. Üç kural: Ayşe Hoca salı gelmiyor; Murat Hoca cumartesi ve pazar başka kursta; aynı
  dersten günde en çok 2 saat.
- `dizimSaati` yerleştiriciye her günün kaç saatini dolduracağını söyler (boş 6 göz gün sonlarına dağılır).
  Kural değildir: elle daha alta taşınabilir.
- Ders renkleri, paketin 12 kimlik renginden kırmızı-yeşil renk körlüğünde en ayrık 9'udur (CIEDE2000,
  Machado benzetimi). Ad her zaman yazılıdır.

### Davranış

- Kendiliğinden oynamaz: okur "Programı diz"e (uygulamadaki sihirbazın düğme adı) basar. Kutular kümelerden
  gözlere grup grup uçar (yaklaşık 2,2 sn); o dersin öğretmeninin giremediği günler kısa süre taranır.
- Dolu göze bırakınca iki ders yer değiştirir (uygulamadaki gibi). Ret yalnız gerçek bir kural içindir.
- Üç eşdeğer yol: sürükleme (fare 12 px ve gözden çıkınca; parmak 350 ms basılı tutuş,
  kutu parmağın 56 px üstünde), tıkla-seç hedefe tıkla-bırak (WCAG 2.5.7), klavye. Izgara dizildikten sonra `grid` olur: tek Tab durağı,
  odak gözlerdedir; gözün adı ders, öğretmen, gün ve saattir.
- Tutulurken: olur = tam renk, çerçeve ve ✓; konamayan dolu kutu yalnız solar; tutulan dersin kural
  yüzünden giremediği **boş** göz ince gri taralıdır. Dolu kutunun üstüne tarama çizilmez (yazıyı bozar,
  ekranı alarma boğar); neden, göze gelince ve bırakınca durum satırında yazar, ilgili kural satırı da
  kalın kenar ve zeminle vurgulanır. Zorlanmış renklerde solukluk yerine `GrayText` kullanılır.
- Tek durum kutusu (`role="status"`) her genişlikte ızgaranın hemen üstünde, akıştadır: ilk satır ne
  olduğunu, ikinci satır sıradaki işi (ya da nedeni) söyler. Bekleyen derslerle aynı yeri paylaşır; yer
  baştan ayrıldığı için ızgara dizerken de taşırken de oynamaz. Ekranın altına yapışan şerit yoktur
  (telefonda ızgarayı örtüyordu); ızgaranın üst kenarı ekrandan çıkınca ilk satır üstte yapışır, 30rem'den
  alçak pencerede yapışmaz. Gün adları da ızgaradan çıkılana dek üstte kalır.
- İkinci satır dokunma yoluna göredir: dokunmatik cihazda "dokunun", farede "tutup götürün ya da
  tıklayın", klavyeyle ızgaradayken tuşlar.
- "Programı diz"e basınca sayfa gerektiği kadar kayar: kutu (sığıyorsa üstündeki kurallar) ekrandan
  çıkmadan ızgara, o da sığıyorsa altındaki çağrı görünür. Düğmeye klavyeyle basıldıysa dizme bitince
  odak ızgaraya geçer; ikinci Enter haftayı silmez.
- "Geri al" yalnız başarılı bir taşımanın ya da geri almanın ardından görünür; reddedilen bırakışta ve
  ders tutulurken gizlidir. Her basış son taşımayı geri alır ve neyin döndüğünü söyler; Ctrl+Z aynısıdır.
- Yer değiştirmede kurala takılan öbür dersse ileti bunu söyler (hangi ders hangi güne geçecekti).
- Titreyen el: fare sürüklemesi ancak imleç 12 px'ten çok kayıp dersin gözünden çıkınca başlar; küçük
  kayma komşu göze taşsa da basılan gözün tıklamasıdır.
- Hepsi yerleşince bekleyen dersler görünmez olur ("Baştan" ile döner), yerleri kalır. Başlığın altındaki
  iki cümle aynı yerde durur, haftanın hâline göre biri görünür.
- Yazdırmada örnek basılmaz.
- Düzen pencereye değil örneğin kutusuna bakar (`@container demo`): örnek aygıt çerçevesinin içinde
  durur. Kutu 40rem'den darsa (ya da pencere 30rem'den alçaksa) altı gün birden sığar, kutuda ders
  kısaltması yazar, açıklaması kartta aşağıdadır, kuralların başında aynı kısaltma durur. Izgara hiçbir genişlikte yana
  kaymaz; bu yüzden kaydırma kabı yoktur.
- Hareketi azalt ayarında süre belirteçleri 0'dır: anında yerleşir, söz ve renk aynı kalır.

### Sahne

- İlk ekranda örnek, paketin monitör çerçevesinde ve ölçeklenmeden durur; yanında (1320 px ve üstü) ya da
  altında telefon, bir öğretmene (Ayşe Hoca) gönderilecek PDF'in önizlemesini gösterir.
- Telefon örneğin haftasını salt okunur alır: kenar (`kenar.ts`) görünen hafta değiştikçe bir dinleyiciye
  düz veri verir; programı çekirdekteki saf işlev (`cekirdek/program.ts`) çıkarır. Telefonda canlı bölge ve
  odaklanılacak öge yoktur. Uygulamada eşitleme olmadığı için PDF'i kullanıcının gönderdiği yazılır.

## Sonuçlar

- \+ Kurallar tarayıcısız sınanır; yeni bağımlılık yok.
- − Yerleştirici ürünün motoru değildir; yalnız bu küçük örnek için yeterlidir.
- − Ürünün elle konan dersi sabitlemesi ve "İleri al" örnekte yoktur.
