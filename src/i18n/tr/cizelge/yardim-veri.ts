// Yardım: "Bilgilerim ve yedek" soruları.
import type { YardimBolumu } from "./yardim-tip";

export const veriVeYedek: YardimBolumu = {
  kimlik: "veri-ve-yedek",
  baslik: "Bilgilerim ve yedek",
  sorular: [
    {
      kimlik: "verim-nerede",
      soru: "Bilgilerim nerede duruyor?",
      yanit: [
        "Kendi bilgisayarınızda. Ders programınız, öğretmen adları ve telefon numaraları, siz bulut yedeğini kurmadıkça bize gelmez; kurarsanız şifreli gelir, içini okuyamayız. ASDers Çizelge’yi tarayıcıda kullanıyorsanız o tarayıcının içinde, bilgisayara kurduysanız o bilgisayarda durur. Tarayıcının site verilerini silerseniz programınız da silinir; yedek alın.",
        "Çizelge’de parola yoktur; bilgisayarınızı kullanan kişi programı görebilir.",
      ],
      baglanti: { ad: "Programınız nerede durur, yedeği nerede?", yol: "cizelge/indir/#yedek" },
    },
    {
      kimlik: "yedek",
      soru: "Programımı nasıl yedeklerim?",
      ara: "bilgisayar bozulursa bozuldu çöktü çalınırsa yedekleme",
      yanit: ["Yedek almanın yolu budur:"],
      maddeler: [
        "“Dosya” menüsünde “Yedek al…” düğmesine basın.",
        "Birden çok programınız varsa “Bütün programlarımı koy” kutusunu işaretleyin.",
        "“Dosyayı hazırla” düğmesine basın.",
        "Dosyayı USB belleğe kopyalayın ya da kendinize e-postayla gönderin.",
      ],
      son: "Dosyada öğretmenlerin adları ve telefon numaraları da vardır; kime gönderdiğinize dikkat edin. Süre bitince bu dosya yalnız bakmak için açılır.",
      baglanti: { ad: "Kendiliğinden yazılan yedek", yol: "cizelge/indir/#yedek" },
    },
    {
      kimlik: "kayip-program",
      ara: "sildim silindi silmek ders programını silmek yanlışlıkla bozuldu geri al kurtarma",
      soru: "Programım kayboldu, geri gelir mi?",
      yanit: ["Yedeği ya da eski hâli duruyorsa gelir."],
      maddeler: [
        "Her zamanki bilgisayarı ve tarayıcıyı açın; program başka tarayıcıda görünmez.",
        "“Dosya” menüsünde “Programlarım…”ı açın. Silinen program 30 gün “Silinenler”de durur.",
        "İçi bozulduysa “Eski hâllerine bak…” deyip “Bu hâline dön” düğmesine basın.",
        "Site verileri silindiyse “Dosyadan aç…” ile yedeğinizi seçin.",
      ],
      son: "Bulana kadar tarayıcı geçmişini silmeyin. Süreniz bittiyse geri almak için lisans gerekir.",
    },
    {
      kimlik: "internet",
      soru: "İnternet olmadan çalışır mı?",
      yanit: [
        "Evet. Tarayıcıda yalnız ilk açılışta internet gerekir, sonra internetsiz de açılır. WhatsApp, e-posta ve yeni sürüm için internet gerekir.",
      ],
      ara: "internet yoksa internetsiz bağlantı kesilirse çevrimdışı",
    },
    {
      kimlik: "baska-bilgisayar",
      soru: "Başka bilgisayara nasıl geçerim?",
      yanit: [
        "Eski bilgisayarda “Dosya” menüsünden “Yedek al…” ile programınızı dosyaya kaydedin. Dosyayı yeni bilgisayara taşıyın, orada “Dosyadan aç…” deyip seçin. Açılan dosya ayrı bir program olur, oradaki programların yerine geçmez. Lisans dosyanızı yeni bilgisayara da yükleyin.",
      ],
    },
    {
      kimlik: "iki-kisi",
      soru: "İki kişi aynı programı nasıl kullanır?",
      yanit: [
        "Sırayla. Aynı anda ortak çalışma yoktur ve iki kopyadaki değişiklikler birleşmez. Biri işini bitirince programı dosyaya kaydedip öbürüne verir, öbürü “Dosyadan aç…” der. Hangi kopyanın son olduğunu karıştırmamak için aynı anda yalnız bir kişi değiştirsin.",
      ],
      baglanti: { ad: "Birden çok şubeniz mi var?", yol: "cizelge/lisans/#subeler" },
    },
    {
      kimlik: "tek-dosya",
      soru: "“ASDers-Cizelge.html” dosyasını başka bilgisayarda açtım, programım yok.",
      yanit: [
        "Programınız .html dosyasının içinde değil, daha önce açtığınız bilgisayarın tarayıcısındadır. Eski bilgisayarda “Yedek al…” ile dosyaya kaydedin, yenisinde “Dosyadan aç…” deyin.",
      ],
    },
    {
      kimlik: "kaydettigim-dosya",
      soru: "Kaydettiğim dosyayı bulamıyorum.",
      yanit: [
        `Dosyayı hazırlarken açılan pencerede seçtiğiniz klasöre bakın. ASDers Çizelge’yi tarayıcıda kullanıyorsanız ve pencere açılmadıysa dosya bilgisayarınızdaki “İndirilenler” klasöründedir. Adı .json ile biter ve içinde programın adı ve tarih geçer. Bilgisayara kurulu Çizelge’nin yedekleri “Belgeler” klasöründeki “Ders Programı” klasöründedir. Yedek klasörü seçtiyseniz dosyanın adı “ders-programi-tumu.json”dur.`,
      ],
    },
    {
      kimlik: "yeni-donem",
      soru: "Yeni döneme geçerken listeleri baştan mı yazacağım?",
      yanit: [
        "Hayır. Yeni dönem açtığınızda öğretmenler, sınıflar, dersler ve kurallar kalır; haftayı yeniden dizersiniz. Eski programınız olduğu gibi durur.",
      ],
      baglanti: { ad: "Eski hâli ve yeni dönem", yol: "cizelge/ozellikler/#programlarim" },
      ara: "yeni dönem açmak programı kopyalamak yenilemek ikinci dönem yaz dönemi",
    },
    {
      kimlik: "guncelleme",
      soru: "Yeni sürüme geçerken programım silinir mi?",
      yanit: [
        "Güncelleme, programlarınızın durduğu yeri değiştirmez. Yine de önce dosyaya kaydedin. Yeni sürümde kaydettiğiniz dosya, eski sürümde açılmayabilir; bütün bilgisayarlarınızı birlikte güncelleyin.",
      ],
      baglanti: { ad: "Yeni sürüm nasıl gelir?", yol: "cizelge/indir/#guncelleme" },
      ek: { ad: "Son sürümde ne değişti?", yol: "cizelge/yenilikler/" },
      ara: "yenilik yenilikler değişiklik",
    },
  ],
};
