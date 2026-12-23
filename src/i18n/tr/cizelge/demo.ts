// Canlı dizmenin bütün sözleri. Sunucu (Demo.astro) ve tarayıcı (src/demo/) aynı tabloyu okur.
// Durum kutusu iki satırlıktır: ilk satır ne olduğunu, ikinci satır sıradaki işi (ya da nedeni) söyler.
import type { Birakma } from "../../../demo/cekirdek/birak";
import type { Ders, Engel, Yer } from "../../../demo/cekirdek/tipler";

/** Okurun derse dokunma yolu: ikinci satır buna göre yazılır. */
export type Kip = "fare" | "dokunma" | "klavye";

export interface Ileti {
  readonly ilk: string;
  /** Tek söz ya da dokunma yoluna göre ayrı sözler. */
  readonly sonra?: string | Readonly<Record<Kip, string>>;
}

type Ret = Extract<Birakma, { tur: "engel" }>;

const gunler = ["Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
/** "... geçer": yönelme ekli gün adları. */
const gunlere = ["salıya", "çarşambaya", "perşembeye", "cumaya", "cumartesiye", "pazara"];

const kisaltmalar: Readonly<Record<string, string>> = {
  Matematik: "Mat",
  Türkçe: "Tür",
  Fizik: "Fiz",
  Geometri: "Geo",
  Kimya: "Kim",
  Biyoloji: "Biy",
  Tarih: "Tar",
  Coğrafya: "Coğ",
  Felsefe: "Fel",
};

/** Sayı ile "saat" satır sonunda ayrılmasın diye aradaki boşluk bölünmezdir. */
const yerAdi = ({ gun, saat }: Yer): string => `${gunler[gun]} ${saat + 1}.\u00a0saat`;
const kucukGun = (gun: number): string => gunler[gun]?.toLocaleLowerCase("tr") ?? "";

/** `gunAdi`: günlük sınırda hangi günden söz edildiği ("o gün", "salı günü"). */
function engelMetni(neden: Engel, gunAdi = "o gün"): string {
  switch (neden.tur) {
    case "gelmiyor":
      return `${neden.ogretmen} ${kucukGun(neden.gun)} gelmiyor`;
    case "baskaKurs":
      return `${neden.ogretmen} ${kucukGun(neden.gun)} başka kursta`;
    case "gunluk":
      return `${gunAdi} zaten ${neden.sinir}\u00a0saat ${neden.ad} var`;
  }
}

/** Yer değiştirmede engel öbür dersteyse, o dersin gideceği günün adıyla yazılır. */
const oburEngeli = (neden: Engel, gun: number): string =>
  engelMetni(neden, `${kucukGun(gun)} günü`);

/** Söz uygulamadaki tuşu (T) söyler; örnek Enter'ı da kabul eder. Bırakma tuşu yalnız burada söylenir. */
const yonerge = "Klavyeyle: oklarla gezin, T ile tutun, Enter ile bırakın, Esc ile vazgeçin.";

/** Ders elimize geçince: kaç saatin uygun olduğu ve sıradaki iş. */
function tutunca(uygun: number): Record<Kip, string> {
  if (uygun === 0) {
    const yok = "Bu ders için uygun saat yok.";
    return { fare: yok, dokunma: yok, klavye: `${yok} Esc ile vazgeçin.` };
  }
  const sayi = `${uygun}\u00a0saat uygun.`;
  const sec = `${sayi} Şimdi ✓ işaretli bir saat seçin.`;
  return {
    fare: sec,
    dokunma: sec,
    klavye: `${sayi} Oklarla ✓ işaretli bir saate gidin, Enter ile bırakın.`,
  };
}

/**
 * Bırakılamayan hamleden sonra ders elde kalır. `once`: yer değiştirme reddinde geçemeyen dersin sözü; o
 * zaman sıradaki iş yazılmaz (telefonda kutu taşmasın; ✓ işaretleri zaten durur). `uygun` 0 ise ✓ yoktur.
 */
function halaSecili(uygun: number, once = ""): Record<Kip, string> {
  const git = uygun === 0 || once ? "." : ": ✓ işaretli bir saat seçin.";
  const soz = `${once} Ders hâlâ seçili${git}`.trim();
  return { fare: soz, dokunma: soz, klavye: `${soz} Esc vazgeçer.` };
}

/** Taşımadan sonraki ikinci satır: boş kalan saat; klavyeyle çalışana geri alma tuşu. */
function tasimaSonrasi(bos: string): Record<Kip, string> {
  return { fare: bos, dokunma: bos, klavye: `${bos} Geri almak için Ctrl+Z.`.trim() };
}

/** Üstünde durulan gözde ne olacağı. */
function hedefSozu(yer: Yer, sonuc: Birakma, ders: Ders): Ileti {
  const basi = `${yerAdi(yer)}:`;
  switch (sonuc.tur) {
    case "tasindi":
      return { ilk: `${basi} boş, buraya konabilir.` };
    case "takas":
      return { ilk: `${basi} ${sonuc.obur.ad} ile yer değişir.` };
    case "kendisi":
      return { ilk: `${basi} dersin şimdiki yeri.` };
    case "ayniDers":
      return { ilk: `${basi} burada da ${ders.ad} var.` };
    case "engel":
      if (!sonuc.obur) {
        return { ilk: `${basi} ${engelMetni(sonuc.neden)}.` };
      }
      return {
        ilk: `${basi} yer değiştiremez.`,
        sonra: `${sonuc.obur.ders.ad} ${gunlere[sonuc.obur.gun]} geçer, ${engelMetni(sonuc.neden)}.`,
      };
  }
}

export const demoTr = {
  gunler,
  gunlerKisa: ["Salı", "Çar", "Per", "Cum", "Cmt", "Paz"],
  kisaltma: (ad: string): string => kisaltmalar[ad] ?? ad,
  saatBasligi: "Saat",
  baslik: "Mezun Sayısal A, haftalık program",
  cumle: "36 ders saati, altı gün, üç kural. Düğmeye basın, hafta kendiliğinden dizilsin.",
  dizildiCumle:
    "Bir dersi dolu bir saate taşırsanız ve kurallar izin verirse iki ders yer değiştirir.",
  durukCumle: "Dizilmiş hafta: altı gün, 36 ders saati, üç kurala uyuyor.",
  dugme: { diz: "Programı diz", bastan: "Baştan başla", geriAl: "Geri al" },
  bekleyenAdi: "Bekleyen dersler",
  kisaltmaAdi: "Kısaltmalar",
  kurallarBaslik: "Uyulacak üç kural",
  /**
   * `tur`, kuralın ürettiği engelin adıdır: ret olunca ilgili satır vurgulanır. `ders`, dar ekranda
   * kuralın başına kutularda görünen kısaltmayı koymak içindir.
   */
  kurallar: [
    { tur: "gelmiyor", ders: "Matematik", metin: "Ayşe Hoca salı gelmiyor" },
    { tur: "baskaKurs", ders: "Fizik", metin: "Murat Hoca hafta sonu başka kursta" },
    { tur: "gunluk", ders: null, metin: "Aynı dersten günde en çok 2 saat" },
  ],
  /** Ana sayfanın sahnesi: örneğin üstündeki çağrı. */
  davet: "Dokunup deneyin, kayıt gerekmez.",
  /** Monitör çerçevesinin ekran okuyucuya adı. */
  ekranAdi: "Bilgisayar ekranı",
  /** Örneğin yanındaki telefon: bir öğretmenin PDF’inin önizlemesi (eşitleme değil). */
  telefon: {
    baslik: "Öğretmene göndereceğiniz PDF",
    cerceveAdi: "PDF önizlemesi",
    ogretmen: "Ayşe Hoca, haftalık ders programı",
    brans: "Matematik. Örnek hafta.",
    bos: "Programı dizince burada görünür.",
    sinif: "Mezun Sayısal A",
    saatler: (bas: number, son: number): string =>
      bas === son ? `${bas + 1}.\u00a0saat` : `${bas + 1}.–${son + 1}.\u00a0saat`,
    toplam: (saat: number): string => `Haftada ${saat}\u00a0saat.`,
    soz: "ASDers Çizelge PDF’i hazırlar; WhatsApp ya da e-postayla siz gönderirsiniz.",
  },
  gunNotu: "Bu kursta pazartesi tatil. Günleri ve saatleri siz seçersiniz.",
  adNotu: "Örnek sınıf. Adlar uydurmadır.",
  renkNotu:
    "Renkleri ayırmakta zorlanıyorsanız adlara ve işaretlere bakın: her kutuda dersin adı yazar, dersin konabileceği yerde ✓ çıkar.",
  tabloAdi: "Mezun Sayısal A grubunun haftalık programı",
  durum: {
    once: { ilk: "36 ders saati yerleşmeyi bekliyor.", sonra: "“Programı diz” düğmesine basın." },
    onceUyari: { ilk: "Önce “Programı diz” düğmesine basın." },
    diziliyor: { ilk: "Dersler yerleşiyor." },
    dizildi: {
      ilk: "36 ders saatinin hepsi yerleşti, üç kurala da uyuldu.",
      sonra: {
        fare: "Dersi sürükleyin ya da önce derse, sonra yeni saatine tıklayın.",
        dokunma: "Bir derse dokunun, sonra gideceği saate dokunun.",
        klavye: yonerge,
      },
    },
    vazgecildi: { ilk: "Vazgeçildi, ders yerinde." },
  },
  /** `uygun`: dersin konabileceği (✓ işaretli) saat sayısı. */
  tutuldu: ({ ad, ogretmen }: Ders, uygun: number): Ileti => ({
    ilk: `${ogretmen}’nın ${ad} dersi seçildi.`,
    sonra: tutunca(uygun),
  }),
  /** Üstünde durulan göz: "Cuma 3. saat: Kimya ile yer değişir." */
  hedef: hedefSozu,
  /** `bos`: taşınan dersin arkasında günün ortasında boş kalan saat. */
  tasindi(yer: Yer, ders: Ders, obur?: { ders: Ders; yer: Yer }, bos?: Yer): Ileti {
    const ilkSoz = `${ders.ad} ${yerAdi(yer)}e`;
    if (obur) {
      return {
        ilk: `${ilkSoz}, ${obur.ders.ad} ${yerAdi(obur.yer)}e geçti.`,
        sonra: tasimaSonrasi(""),
      };
    }
    return {
      ilk: `${ilkSoz} geçti.`,
      sonra: tasimaSonrasi(bos ? `${yerAdi(bos)} boş kaldı.` : ""),
    };
  },
  /** `donen`: geri alınca eski saatine dönen dersler. */
  geriAlindi([ilk, ikinci]: readonly Ders[]): Ileti {
    if (ilk && ikinci) {
      return { ilk: `Geri alındı: ${ilk.ad} ve ${ikinci.ad} eski saatlerine döndü.` };
    }
    return { ilk: ilk?.yer ? `Geri alındı: ${ilk.ad} ${yerAdi(ilk.yer)}e döndü.` : "Geri alındı." };
  },
  ret({ neden, obur }: Ret, uygun: number): Ileti {
    if (!obur) {
      return { ilk: `Olmadı: ${engelMetni(neden)}.`, sonra: halaSecili(uygun) };
    }
    return {
      ilk: `Yer değiştiremez: ${oburEngeli(neden, obur.gun)}.`,
      sonra: halaSecili(uygun, `${obur.ders.ad} ${gunlere[obur.gun]} geçecekti.`),
    };
  },
  ayniDers: (ad: string, uygun: number): Ileti => ({
    ilk: `Burada da ${ad} var, ders yerinde.`,
    sonra: halaSecili(uygun),
  }),
  /** Gözün erişilebilir adı. */
  gozAdi(yer: Yer, ders?: Ders, konabilir = false): string {
    const ad = ders ? `${ders.ad}, ${ders.ogretmen}, ${yerAdi(yer)}` : `Boş, ${yerAdi(yer)}`;
    return konabilir ? `${ad}, konabilir` : ad;
  },
};
