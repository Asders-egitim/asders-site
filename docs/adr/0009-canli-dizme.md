# 0009: Canlı önizleme: uygulamanın gerçek ekranı, saf çekirdek, ince DOM kenarı

Tarih: 2026-12-24
Durum: Kabul edildi (dördüncü sürüm: önizleme = gerçek ekran; önceki sürümler 2026-12-23)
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
- **Ölçülen sürüm:** `surum/6.1` dalı, 2026-12-24 (7.0 olarak çıkacak). **7.0 çıkmadan önce yeniden
  karşılaştırılacak.** Kaynak alınmaz; görünüş ölçülerden ve ekran görüntülerinden yeniden yazılır.
- Görünüşe ait değerler iki yerdedir: renk ve ölçek `src/demo/cz-belirtec.css` (`--cz-…`, açık ve koyu), sözler
  `src/i18n/tr/cizelge/demo.ts` (`uygulama` bölümü aynen uygulamadan; `site` ve `okuyucu` sitenindir).
- Çerçevenin dışı sitenin sesidir: davet, yönerge, "Baştan başla", üç kural, kısaltmalar, not. Çerçevede satış
  metni, dışarıda uygulama taklidi olmaz.
- Çalışmayan düğme çizilmez. Sekme sırası süstür (`aria-hidden`, imleçsiz); hepsi sığmıyorsa yerine pencere adı yazar.

**Bilerek atlananlar:** Dosya, Ayarlar, İleri al, deneme satırı, program adı, durum göstergesi (uygulamada yeniden
yazılıyor), Öğretmen görünümü, Kurallar, Daha fazla, yardım düğmesi, Hafta/Yarım hafta/Gün seçimi, havuzun
sıralaması ve sınıf başlıkları, "Boş saatleri azalt", havuza geri bırakma, sabitleme (iğne), tek saatlik ders,
başka sınıftaki dersle yer değiştirme.
**Bilerek eklenen ya da değişen:** gün seçicinin yanında görünmeyen günlerin ders sayısı; satır 64 px tek gün
görünümünde, 84 px yarım haftada, 96 px en geniş çerçevede (uygulama üç satırı 126 px'e gerer); havuz tek kart sırası
boyundadır (dizmeden önce ve sonra aynı), sığmayanlar "+N" diye sayılır (uygulamada kart yarım görünür); bildirim
havuzun üstünden aşağı açılır, ızgarayı örtmez; şeritteki "Hepsi
yerleşti" sonuç çubuğuyla birlikte de durur; neden çubuğu uzun cümleyi kesmez, aşağı uzar; dar çerçevede satır başı
iki satıra sarar; öbür sınıfların satırları uygulamadakinden az solar
(yazı okunur kalır).

### Uygulama değişince

1. Uygulamanın yeni derlemesi ile önizleme aynı genişliklerde (968, 720, 560, 340; açık ve koyu; boş, dizili, ret,
   yer değiştirme) yan yana çekilir.
2. Farklar `--cz-…` belirteçlerine ve `demo.ts`'in `uygulama` bölümüne işlenir; `e2e/cizelge/koyu.spec.ts`
   tablosu yenilenir.
3. Bu kaydın "Ölçülen sürüm" satırı güncellenir. CI uygulamayı okuyamaz (özel depo): adım elle yapılır.

### Yapı

- `src/demo/cekirdek/` saf TypeScript'tir (veri, yerleştirici, kurallar, bırakma sonucu, geri alma, öğretmenin
  haftası); DOM ve `src/` içe aktarmaz (dependency-cruiser `demo-cekirdek-saf`), kapsama ve mutasyon ayarı bu
  dizini de kapsar. DOM kenarı `src/demo/*.ts`, görünüş `src/demo/cz-*.css`.
- Kartlar taşınmaz: her gözün kartı kalıcıdır, `ciz.ts` haftaya göre yazısını değiştirir. Odak düşmez, düzen oynamaz.
- CSP: renk `data-renk`, işaretler `data-*`, sürüklenen hayaletin konumu yalnız CSSOM (`style.setProperty`).
- Sunucu dizilmiş haftayı çizer (betiksiz hâl: iki yarım hafta alt alta); betik haftayı boşaltır.
- Kaç gün görüneceğini CSS söyler (`--cz-gun`, `@container cz`), betik okur: geniş çerçevede yarım hafta, darda ve
  dar dokunmatikte tek gün.

### Veri

- Üç sınıf (Mezun Sayısal A, B, Mezun Eşit Ağırlık), on öğretmen, 90 ders saati. Bütün dersler iki saatliktir ve 1.,
  3. ya da 5. saatte başlar; 7. saat boş kalır. Adlar uydurmadır.
- Kurallar: Ayşe Uçar salı kapalı; Murat Ünal cumartesi ve pazar kapalı; bir sınıf aynı dersten günde en çok 2 saat.
  Bir öğretmen aynı saatte iki sınıfta olamaz.
- Yerleştirici açgözlüdür, geri dönmez, rastgelelik kullanmaz. Ders sırası sabittir, sonuç testle birebir sabitlenir;
  sınıfın günü 1. saatten başlar ve arada boş yer kalmaz.

### Davranış

- Kendiliğinden oynamaz; dizme anlıktır (uygulamada da uçuş hareketi yoktur). Dizmenin kendisi de geri alınır.
- Üç eşdeğer yol: sürükleme (fare 12 px ve gözden çıkınca; parmak 350 ms basılı tutuş), tıkla-seç hedefe
  tıkla-bırak (WCAG 2.5.7), klavye (T/Enter/Boşluk, Esc, Ctrl+Z; ← → saat, ↑ ↓ sınıf, PageUp/PageDown gün). Dokunmada
  yer değiştirmeyi ilk dokunuş sorar, ikincisi yapar. Görünmeyen güne: ok son günü geçince ya da ders gün okunda
  bekleyince sayfa döner.
- Reddedilen bırakışta ders elde kalır; neden çubukta ve bildirimde uygulamanın sözüyle yazar, ilgili kural
  çerçevenin altında vurgulanır.
- Ekran okuyucuya tek `role="status"` konuşur: fareyle gezerken susar, klavyede yalnız reddin nedenini, sonunda
  sonucu söyler. Neden çubuğu ve bildirim canlı bölge değildir.
- Çerçevenin boyu hiçbir hâlde değişmez: çubuğun ve havuzun yeri baştan ayrılır.

### Sahne

- Sahne sayfanın kabındadır (üst bilgi ve öbür bölümlerle tek sol kenar; kap 1320 px'te 82,5rem, 1536 px'ten
  itibaren pencereyle büyür). 1320 px ve üstünde telefon ekranın yanında, sabit genişlikte ve onunla aynı boydadır;
  darda hemen altındadır. 40rem'den dar ekranda PDF, kısaltmalar ve notlar düğmeyle açılır (`ana/DarAc.astro`).
- Telefon, uygulamanın öğretmenin telefonu için hazırladığı PDF'in düzenidir (Hasan Kaya: üç sınıf, altı gün). Çıktı
  kendi renginde kalır: koyu görünümde de beyazdır. Eşitleme olmadığı için PDF'i kullanıcının gönderdiği yazılır.
- Koyu görünüm yalnız `:root[data-tema="koyu"]` ile gelir; sistem tercihi izlenmez (uygulamadaki gibi). Renkler
  yalnız `cz-belirtec.css`'tedir (`src/lib/sabit-renk.test.ts`). Ders kartlarının dar yazısını paketin
  `yazi-condensed.css`'i yalnız bu sayfada yükler.

## Sonuçlar

- \+ Ziyaretçi indireceği ekranı görür ve kurallarını sınar; kurallar tarayıcısız test edilir; yeni bağımlılık yok.
- − Uygulama değiştikçe önizleme eskir; karşılaştırma elle yapılır.
- − Yerleştirici ürünün motoru değildir; yalnız bu küçük örnek için yeterlidir.
- − Aynı anda haftanın yarısı (darda bir günü) görünür; öğretmenin PDF'i bütün haftayı gösterir.
