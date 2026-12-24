# 0018: Ürün sayfaları üç dilde

Tarih: 2026-12-24
Durum: Kabul edildi (ADR 0017'nin "ürün sayfaları yalnız Türkçe" ve ADR 0008'in ürün yolu maddesini tamamlar)
Kapı: 1Y

## Bağlam

Sahibi: "ingilizce ve almanca da ekle". Marka sayfaları üç dildeydi (ADR 0017); ürün ana sayfası, Özellikler, İndir, Lisans,
Yardım, Yenilikler ve lisans formu yalnız Türkçeydi. Uygulama beş dilde çalışır, EN ve DE arayüz sözleri vardır. Ürün canlıda
hâlâ kapalıdır: bu sayfalar yalnız açık derlemede (önizleme) görünür.

## Karar

- **Adresler:** `cizelgeDilleri` `["tr", "en", "de"]`. Ürünün adı her dilde aynı (`/en/cizelge/`), alt sayfalar çevrili
  (`features`, `funktionen` …); hepsi `src/lib/adres.ts` tablosundadır. Rotalar dil başına eklenir (`src/urun/yollar.ts`
  `urunRotalari`), sayfa dilini adresten okur. Tabloda olmayan yol hata verir.
- **Rehber yalnız Türkçe kalır.** İngilizce ve Almanca sayfalar rehbere ve RSS'e hiç bağlanmaz ("(Turkish)" notu yerine: daha
  sade). O dilde yeri olan soru sitenin kendi bölümüne gider (ör. "günü değişti" → Özellikler `#gun-degisti`).
- **Çapalar** (`#yedek`, `#kayip-program`) üç dilde aynıdır: verilmiş bağlantı dil değişince de çalışır.
- **Söz:** `src/i18n/{en,de}/cizelge/` Türkçe dosyaların eşidir, tip kaynağı Türkçesidir (`UrunSozleri`). Çeviri değil o dilde
  yazımdır; sınırlar aynıdır (cümle 25, Yardım yanıtı 60 sözcük, sayfa bütçeleri). Olgular `src/i18n/urun-dilleri.test.ts`'te
  sayı sayı karşılaştırılır.
- **Arayüz adları:** tırnak içindeki her ad uygulamanın o dildeki sözüdür; site CI'ı uygulama deposunu görmediği için anlık
  görüntü `tests/veri/arayuz-adlari.json`'dadır. Uygulama değişince görüntü yenilenir, test eski kalan adı gösterir. Yedek
  klasörünün adı ("Ders Programı") uygulamada çevrilmez, sitede de öyle yazılır.
- **Türkiye'ye özgü olanlar** açıkça öyle anlatılır: hazır tatil listesi yalnız Türkçe kullanımda ve Türkiye için, hazır ders
  saatleri Türkiye'deki okulların düzeninde, e-Okul "Türkiye'nin sistemi". Başka ülkenin okuluna uygunluk iddiası yoktur.
- **Yardım araması:** boş sözler, gündelik eş sözler, ekler ve küçük harf kuralı dile göredir (`suz-dil.ts`).
- **Ekran görüntüleri** şimdilik Türkçe arayüzdendir: görüntülü her sayfada bir kez yazılır; alt metinler görüneni o dilde
  anlatır, ekranda olmayan İngilizce/Almanca düğme adını tırnak içinde vermez.
- **Form:** lisans isteği üç dilde kabul edilir; e-posta Türkçe kalır, konunun sonunda `[EN]` / `[DE]`. Denetimler değişmedi.

## Değerlendirilen seçenekler

- **Rehbere "(Turkish)" notuyla bağlanmak:** okuyamayacağı sayfaya götürür, alt bilgiyi uzatır.
- **Önce EN/DE ekran görüntüsü çekmek:** çekim betikleri dil almıyor ve uygulamanın bazı ekranları değişiyor; metni bekletirdi.
- **Almancaya ayrı (geniş) sözcük bütçesi:** sayfayı uzatırdı; metin kısaltıldı.
- **Yalnız ürün ana sayfasını çevirmek:** her bağlantı Türkçeye düşerdi (yarım çeviri).

## Sonuçlar

- \+ Açılış günü üç dilde aynı anda; "henüz yayında değil" sözü hiçbir dilde takılı kalmaz.
- \+ Sızan Türkçe söz, uydurma arayüz adı, sapan sayı, eksik anahtar ve tek yönlü hreflang testte kırılır.
- − Her ürün cümlesi üç kez yazılır; anadili olan bir insan okumadı (`RISKS.md`).
- − Uygulamanın arayüz sözleri değişince üç dil birlikte düzeltilir.

## Çıkış planı

Bir dil `cizelgeDilleri`nden çıkarılırsa ürün sayfaları o dilde derlenmez, marka sayfaları "henüz yayında değil" hâline döner.
