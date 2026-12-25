# 0022: Cihazlardaki örnekte uygulamanın bütünü değil, üç sayfası

Tarih: 2026-12-25
Durum: Kabul edildi (ADR 0020'nin "yalnız Program ekranı" maddesini değiştirir; "indirme kapalı" maddesi ADR 0024 ile değişti)
Kapı: 2Y

## Bağlam

Sahibi örneğin tamamen kullanılan bir uygulama olmamasını, orada bazı önemli sayfaların görünmesini istedi. O güne kadar yalnız
Program ekranı vardı, ama içinde "Baştan diz", "Kurallar" ve "Daha fazla" ile neredeyse bütün komutlar açıktı.

## Karar

- Örnekte üç sayfa vardır ve uygulamanın kendi sekmeleriyle gezilir: **Program**, **Bugün** (bir öğretmen gelmemiş, derslerine
  girenler belli) ve **kâğıt** (öğretmenin haftalık programı). Öbür sekmeler çizilmez, kısayolla da açılmaz.
- Komutlar kalkar: dizme, kurallar, menüler, gönderme, yazdırma. Kalan: gezmek, bir dersi taşımak, gelmeyeni işaretlemek, geri almak.
- Kâğıt sayfasında tek kâğıt durur: üstte kişi (oklar ya da liste) ve renk seçilir; telefonda kâğıt dik durur, boş günler
  çizilmez. 25 kâğıtlık kaydırma ve işaret kutuları telefonda okunmuyordu. Yazdırma ve indirme örnekte kapalıdır.
- Bilgisayar ve telefon Program'la, tablet kâğıtla açılır (`data-sayfa`, `sayfa=kagit`); sayfalar yan yana görünür.
- Bugün sıradaki okul gününü gösterir: ders saati geçmiş bir gün boş ya da "geçti" görünmesin.
- Sınır uygulamanın deposunda değil, gösterime giden kopyada konur; uygulamanın kendisi değişmez.

## Değerlendirilen seçenekler

- **Yalnız ekran görüntüsü:** sahibi gerçek uygulamanın görünmesini istedi.
- **Öğretmenler listesi de:** yalnız bir veri tablosudur, küçük çerçevede bir şey anlatmaz.

## Sonuçlar

- \+ Ziyaretçi ne işe yaradığını üç bakışta görür; örnek ürünün yerine geçmez.
- − Uygulama yenilenince kopyadaki değişiklikler yeniden uygulanır; yeri değişen kod betiği durdurur (`RISKS.md`).
