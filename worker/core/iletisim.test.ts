import { describe, expect, it } from "vitest";
import { hizAnahtari } from "./hiz";
import {
  ayristir,
  dilSec,
  donusYolu,
  type EpostaMesaji,
  epostaMesaji,
  type FormGirdisi,
  type IletisimPortlari,
  iletisimIsle,
  turSec,
} from "./iletisim";

const gecerliHam = {
  ad: "Ayşe",
  adres: "ayse@example.com",
  mesaj: "Merhaba, bir sorum var.",
  konu: "takildim",
  nerede: "windows",
  ekran: "Lisans gerekli",
  "cf-turnstile-response": "jeton-1",
  dil: "tr",
  website: "",
};

const lisansHam = {
  tur: "lisans",
  ad: "Ayşe",
  kurum: "Örnek Kurs",
  eposta: "ayse@example.com",
  ogretmen: "18",
  sube: "2",
  bilgisayar: "3",
  "cf-turnstile-response": "jeton-1",
};

function sahtePortlar(ayar: { hiz?: boolean; turnstile?: boolean | "hata"; posta?: "hata" } = {}) {
  const gonderilen: EpostaMesaji[] = [];
  const sorular: string[] = [];
  const portlar: IletisimPortlari = {
    hizSiniri: {
      izinVer: async (anahtar) => {
        sorular.push(anahtar);
        return ayar.hiz ?? true;
      },
    },
    turnstile: {
      dogrula: async () => {
        if (ayar.turnstile === "hata") throw new Error("ağ yok");
        return ayar.turnstile ?? true;
      },
    },
    postaci: {
      gonder: async (m) => {
        if (ayar.posta === "hata") throw new Error("gönderilemedi");
        gonderilen.push(m);
      },
    },
  };
  return { portlar, gonderilen, sorular };
}

/** Ürün açık hâlde (konu zorunlu) ayrıştırılmış geçerli girdi. */
function girdi(ham: Record<string, unknown> = gecerliHam, urunAcik = true): FormGirdisi {
  const a = ayristir(ham, "tr", urunAcik);
  if (a.tur !== "tamam") throw new Error("geçerli ham girdi ayrıştırılamadı");
  return a.girdi;
}

const hatalar = (ham: Record<string, unknown>, urunAcik = true): string[] => {
  const a = ayristir(ham, "tr", urunAcik);
  return a.tur === "red" ? a.alanlar : [];
};

describe("dilSec, turSec ve dönüş yolu", () => {
  it("bilinmeyen dil ana dile, bilinmeyen tür iletişime düşer", () => {
    expect(dilSec("tr", "tr")).toBe("tr");
    expect(dilSec("fr", "tr")).toBe("tr");
    expect(dilSec(undefined, "tr")).toBe("tr");
    expect(turSec("lisans")).toBe("lisans");
    expect(turSec("x")).toBe("iletisim");
  });

  it("lisans formu ürün sayfasına, iletişim formu ASDers sayfasına döner", () => {
    expect(donusYolu({ tur: "iletisim", dil: "tr" })).toBe("/tr/iletisim/");
    expect(donusYolu({ tur: "lisans", dil: "tr" })).toBe("/tr/cizelge/lisans/");
    expect(donusYolu({ tur: "iletisim", dil: "de" })).toBe("/de/kontakt/");
    expect(donusYolu({ tur: "lisans", dil: "en" })).toBe("/en/cizelge/licence/");
    expect(donusYolu({ tur: "lisans", dil: "de" })).toBe("/de/cizelge/lizenz/");
  });
});

describe("ayristir: iletişim", () => {
  it("geçerli girdiyi kırpılmış alanlarla döndürür", () => {
    expect(girdi({ ...gecerliHam, ad: "  Ayşe  ", kurum: " Deneme Dershanesi " })).toEqual({
      tur: "iletisim",
      konu: "takildim",
      ad: "Ayşe",
      kurum: "Deneme Dershanesi",
      adres: "ayse@example.com",
      nerede: "windows",
      ekran: "Lisans gerekli",
      mesaj: gecerliHam.mesaj,
      jeton: "jeton-1",
      dil: "tr",
    });
  });

  it("kurum isteğe bağlıdır; dönüş adresi telefon da olabilir", () => {
    const g = girdi({ ...gecerliHam, adres: "0 (532) 000 00 00" });
    expect(g.tur === "iletisim" && [g.adres, g.kurum]).toEqual(["0 (532) 000 00 00", ""]);
  });

  it("ürün açıkken konu seçilmek zorunda: boş ve bilinmeyen değer reddedilir", () => {
    expect(hatalar({ ...gecerliHam, konu: "" })).toEqual(["konu"]);
    expect(hatalar({ ...gecerliHam, konu: "zzz" })).toEqual(["konu"]);
  });

  it("ürün sayfalarından gelen ve markanın öbür ürünlerini soran konular tanınır ve e-posta konusuna yazılır", () => {
    for (const [konu, ad] of [
      ["uyar", "Kurumuma uyar mı?"],
      ["cizelge", "ASDers Çizelge hakkında"],
      ["tahta", "Akıllı tahta ya da soru üretim atölyesi"],
    ]) {
      const g = girdi({ ...gecerliHam, konu });
      expect(g.tur === "iletisim" && g.konu).toBe(konu);
      expect(epostaMesaji(g).konu).toBe(`İletişim formu (ASDers: ${ad})`);
    }
  });

  it("ürün kapalıyken konu istenmez; gelen konu ve ek sorular yok sayılır", () => {
    expect(hatalar({ ...gecerliHam, konu: "" }, false)).toEqual([]);
    const g = girdi(gecerliHam, false);
    expect(g.tur === "iletisim" && [g.konu, g.nerede, g.ekran]).toEqual(["", "", ""]);
  });

  it("ürün kapalıyken 'açılınca haber' konusu taşınır ve e-posta konusuna yazılır", () => {
    const g = girdi({ ...gecerliHam, konu: "haber" }, false);
    expect(g.tur === "iletisim" && g.konu).toBe("haber");
    expect(epostaMesaji(g).konu).toBe("Açılış haberi isteği (ASDers Çizelge)");
    expect(epostaMesaji(g).metin).toContain(gecerliHam.mesaj);
  });

  it("mesaj yalnız 'haber' konusunda boş olabilir; e-posta bunu yazar", () => {
    for (const mesaj of ["", "   ", undefined]) {
      const ham = { ...gecerliHam, konu: "haber", mesaj };
      expect(hatalar(ham, false)).toEqual([]);
      expect(epostaMesaji(girdi(ham, false)).metin).toContain(
        "Mesaj yazmadı; açılınca haber istiyor.",
      );
      expect(hatalar({ ...gecerliHam, mesaj }, false)).toEqual(["mesaj"]);
      for (const konu of ["lisans", "uyar", "takildim", "cizelge", "tahta", "baska"]) {
        expect(hatalar({ ...gecerliHam, konu, mesaj }), konu).toEqual(["mesaj"]);
        // Kapalı hâlde öbür konular tanınmaz: mesaj yine zorunludur.
        expect(hatalar({ ...gecerliHam, konu, mesaj }, false), konu).toEqual(["mesaj"]);
      }
    }
  });

  it("'haber' konusunda öbür kurallar aynıdır: ad, adres, uzunluk; konu satırına yazılan girmez", () => {
    const ham = { ...gecerliHam, konu: "haber", mesaj: "" };
    expect(hatalar({ ...ham, ad: "" }, false)).toEqual(["ad"]);
    expect(hatalar({ ...ham, adres: "" }, false)).toEqual(["iletisim-bos"]);
    expect(hatalar({ ...ham, mesaj: "m".repeat(5001) }, false)).toEqual(["uzun"]);
    const e = epostaMesaji(girdi({ ...ham, ad: "Ayşe\r\nBcc: x@example.com" }, false));
    expect(e.konu).toBe("Açılış haberi isteği (ASDers Çizelge)");
    expect(e.metin).toContain("Ad: Ayşe Bcc: x@example.com\n");
  });

  it("iki ek soru yalnız 'takıldım' konusunda taşınır; bilinmeyen yer boş sayılır", () => {
    const baska = girdi({ ...gecerliHam, konu: "baska" });
    expect(baska.tur === "iletisim" && [baska.nerede, baska.ekran]).toEqual(["", ""]);
    const yabanci = girdi({ ...gecerliHam, nerede: "uzay", ekran: "e".repeat(600) });
    expect(yabanci.tur === "iletisim" && yabanci.nerede).toBe("");
    expect(yabanci.tur === "iletisim" && yabanci.ekran).toHaveLength(500);
  });

  it("honeypot doluysa bot sayılır (dil ve tür korunur)", () => {
    expect(ayristir({ ...lisansHam, website: "http://spam.example" }, "tr", true)).toEqual({
      tur: "red",
      sonuc: "honeypot",
      alanlar: [],
      yer: { tur: "lisans", dil: "tr" },
    });
  });

  it("geçersiz alanları form sırasıyla, koduyla bildirir; boş ile yanlış adres ayrılır", () => {
    expect(hatalar({ ...gecerliHam, konu: "", ad: "", adres: "bozuk", mesaj: "" })).toEqual([
      "konu",
      "ad",
      "iletisim-yanlis",
      "mesaj",
    ]);
    expect(hatalar({ ...gecerliHam, adres: "" })).toEqual(["iletisim-bos"]);
  });

  it("telefon en az 7 rakam ister: yalnız işaretler ya da 6 rakam geçmez", () => {
    for (const adres of ["123", "-------", "((((()))))", "123 456", "+90 (5)"]) {
      expect(hatalar({ ...gecerliHam, adres }), adres).toEqual(["iletisim-yanlis"]);
    }
    expect(hatalar({ ...gecerliHam, adres: "123 45 67" })).toEqual([]);
  });

  it("telefon 40 karakterle sınırlıdır", () => {
    expect(hatalar({ ...gecerliHam, adres: `0${" 1".repeat(30)}` })).toEqual(["iletisim-yanlis"]);
  });

  it("e-posta alanına ikinci adres ya da görünen ad sığdırılamaz", () => {
    for (const adres of ['a,"x";b@kotu.example', "a@b.example,c@d.example", "a<b@c.example>"]) {
      expect(hatalar({ ...gecerliHam, adres }), adres).toEqual(["iletisim-yanlis"]);
    }
  });

  it("sınırları aşan alanlar geçersizdir; kurum kırpılır; sınırdaki değerler geçerlidir", () => {
    expect(hatalar({ ...gecerliHam, ad: "a".repeat(101), mesaj: "m".repeat(5001) })).toEqual([
      "ad",
      "uzun",
    ]);
    const sinir = girdi({
      ...gecerliHam,
      ad: "a".repeat(100),
      mesaj: "m".repeat(5000),
      kurum: "k".repeat(200),
    });
    expect(sinir.tur === "iletisim" && sinir.kurum.length).toBe(150);
    expect(hatalar({ ...gecerliHam, adres: `${"a".repeat(196)}@b.example` })).toEqual([
      "iletisim-yanlis",
    ]);
  });

  it("çok uzun adres düzenli ifadeye girmeden reddedilir", () => {
    const basla = performance.now();
    hatalar({ ...gecerliHam, adres: `a@${".".repeat(19_000)}@` });
    expect(performance.now() - basla).toBeLessThan(50);
  });

  it("metin olmayan değerler boş sayılır", () => {
    expect(hatalar({ ad: 5, mesaj: null, adres: {}, konu: 1, dil: 1 })).toEqual([
      "konu",
      "ad",
      "iletisim-bos",
      "mesaj",
    ]);
  });
});

describe("ayristir: lisans isteği", () => {
  it("ürün kapalıyken reddedilir (bot alanı ya da eksik alan olsa da)", () => {
    for (const ham of [lisansHam, { tur: "lisans", website: "x" }, { tur: "lisans" }]) {
      expect(ayristir(ham, "tr", false)).toMatchObject({ tur: "red", sonuc: "kapali" });
    }
  });

  it("kurum, ad ve e-posta zorunlu; telefon e-posta yerine geçmez", () => {
    expect(hatalar({ tur: "lisans" })).toEqual(["kurum", "ad", "iletisim-bos"]);
    expect(hatalar({ ...lisansHam, eposta: "0532 000 00 00" })).toEqual(["iletisim-yanlis"]);
    const uzun = { ...lisansHam, kurum: "k".repeat(151), mesaj: "m".repeat(5001) };
    expect(hatalar(uzun)).toEqual(["kurum", "uzun"]);
  });

  it("telefon isteğe bağlıdır; yazıldıysa en az 7 rakam ister", () => {
    expect(hatalar({ ...lisansHam, telefon: "" })).toEqual([]);
    expect(hatalar({ ...lisansHam, telefon: "0532 000 00 00" })).toEqual([]);
    for (const telefon of ["12345", "-------", "beni arayın", `0${" 1".repeat(30)}`]) {
      expect(hatalar({ ...lisansHam, telefon }), telefon).toEqual(["telefon"]);
    }
  });

  it("öğretmen, şube ve bilgisayar sayısı isteğe bağlıdır; yazıldıysa 1-9999 arası rakam olmalı", () => {
    for (const alan of ["ogretmen", "sube", "bilgisayar"]) {
      for (const deger of ["", "1", "18", "9999"]) {
        expect(hatalar({ ...lisansHam, [alan]: deger }), `${alan} ${deger}`).toEqual([]);
      }
      for (const deger of ["0", "-3", "on iki", "100000", "2.5"]) {
        expect(hatalar({ ...lisansHam, [alan]: deger }), `${alan} ${deger}`).toEqual([alan]);
      }
    }
  });
});

describe("epostaMesaji", () => {
  it("iletişim: konu seçimi ve programın yeri konuda; gövdede uyarı ve bütün alanlar", () => {
    const m = epostaMesaji(girdi());
    expect(m.konu).toBe(
      "İletişim formu (ASDers: Kullanırken takıldım, Bilgisayara kurulu Çizelge'de)",
    );
    expect(m.metin).toMatch(/^Siteden gelen yabancı ileti\./);
    for (const satir of [
      "Konu: Kullanırken takıldım",
      "Ad: Ayşe",
      "Dönüş adresi: ayse@example.com",
      "Nerede açıyor: Bilgisayara kurulu Çizelge'de",
      "Ekranda yazan: Lisans gerekli",
      "Merhaba, bir sorum var.",
    ]) {
      expect(m.metin).toContain(satir);
    }
    expect(m.metin).not.toContain("Kurum:");
    expect(m.yanitAdresi).toBe("ayse@example.com");
  });

  it("iletişim: ek sorular boşsa belli olur; başka konuda hiç yazılmaz", () => {
    const bos = epostaMesaji(girdi({ ...gecerliHam, nerede: "", ekran: "" }));
    expect(bos.konu).toBe("İletişim formu (ASDers: Kullanırken takıldım)");
    expect(bos.metin).toContain("Nerede açıyor: seçilmedi");
    expect(bos.metin).toContain("Ekranda yazan: yazılmadı");
    const lisans = epostaMesaji(girdi({ ...gecerliHam, konu: "lisans" }));
    expect(lisans.konu).toBe("İletişim formu (ASDers: Lisans ve fiyat)");
    expect(lisans.metin).not.toContain("Nerede açıyor");
  });

  it("ürün kapalıyken konu satırı ve gövde konusuz ASDers iletisidir", () => {
    const m = epostaMesaji(girdi({ ...gecerliHam, kurum: "Deneme Dershanesi" }, false));
    expect(m.konu).toBe("İletişim formu (ASDers)");
    expect(m.metin).toContain("Ad: Ayşe\n");
    expect(m.metin).toContain("Kurum: Deneme Dershanesi");
    expect(m.metin).not.toMatch(/^Konu:/m);
  });

  it("konu satırı kullanıcının yazdığını taşımaz: ne ad ne kurum ne bağlantı", () => {
    const ad = "Kampanya https://kotu.example/x";
    const m = epostaMesaji(girdi({ ...gecerliHam, ad, kurum: "www.kotu.example" }, false));
    expect(m.konu).toBe("İletişim formu (ASDers)");
    expect(m.metin).toContain(`Ad: ${ad}`);
  });

  it("başlık enjeksiyonu: satır sonları gövde başında boşluğa çevrilir", () => {
    const temel = girdi();
    if (temel.tur !== "iletisim") throw new Error("iletişim girdisi bekleniyor");
    const m = epostaMesaji({ ...temel, ad: "A\r\nBcc: x", adres: "a@b.example\nBcc: y" });
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Ad: A Bcc: x\n");
    expect(m.metin).toContain("Dönüş adresi: a@b.example Bcc: y");
  });

  it("yön değiştiren ve denetim karakterleri silinir; gövdede satır sonu kalır", () => {
    const m = epostaMesaji(
      girdi({
        ...gecerliHam,
        ad: "A\u202Egpj\u2028exe\u0007\u200B",
        kurum: "Ku\u202Erum",
        mesaj: "bir\r\niki\u0007\u202E",
      }),
    );
    expect(m.metin).toContain("Ad: Agpj exe\n");
    expect(m.metin).toContain("Kurum: Kurum\n");
    expect(m.metin).toContain("bir\niki\n");
    for (const k of ["\u202E", "\u200B", "\u0007", "\r"]) expect(m.metin).not.toContain(k);
  });

  it("telefon yanıt adresi olmaz, gövdede durur", () => {
    const m = epostaMesaji(girdi({ ...gecerliHam, adres: "0532 000 00 00" }));
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Dönüş adresi: 0532 000 00 00");
  });

  it("lisans: konu sabit, yalnız öğretmen sayısı; kurum ve öbür alanlar gövdede", () => {
    const m = epostaMesaji(
      girdi({ ...lisansHam, telefon: "0532 000 00 00", mesaj: "İki şubemiz var." }),
    );
    expect(m.konu).toBe("Lisans isteği (ASDers Çizelge, 18 öğretmen)");
    expect(m.metin).toContain("Kurum: Örnek Kurs");
    expect(m.metin).toContain("Telefon: 0532 000 00 00");
    expect(m.metin).toContain("Öğretmen sayısı: 18");
    expect(m.metin).toContain("Şube sayısı: 2");
    expect(m.metin).toContain("Bilgisayar sayısı: 3");
    expect(m.metin).toContain("İki şubemiz var.");
    expect(m.yanitAdresi).toBe("ayse@example.com");
    const sade = epostaMesaji(girdi({ ...lisansHam, ogretmen: "", sube: "", bilgisayar: "" }));
    expect(sade.konu).toBe("Lisans isteği (ASDers Çizelge)");
    expect(sade.metin).toContain("Telefon: yazılmadı");
    expect(sade.metin).toContain("Öğretmen sayısı: yazılmadı");
    expect(sade.metin).toContain("Şube sayısı: yazılmadı");
    expect(sade.metin).toContain("Bilgisayar sayısı: yazılmadı");
  });

  it("lisans: kurum adındaki satır sonu, yön karakteri ve bağlantı konuya girmez", () => {
    const kurum = "A\r\nBcc: x\u202Egpj https://kotu.example/giris";
    const m = epostaMesaji(girdi({ ...lisansHam, kurum, ogretmen: "" }));
    expect(m.konu).toBe("Lisans isteği (ASDers Çizelge)");
    expect(m.metin).toContain("Kurum: A Bcc: xgpj https://kotu.example/giris");
  });
});

describe("hizAnahtari", () => {
  it("IPv4'ü olduğu gibi alır, yoksa ortak kova kullanır", () => {
    expect(hizAnahtari("1.2.3.4")).toBe("iletisim:1.2.3.4");
    expect(hizAnahtari(undefined)).toBe("iletisim:bilinmeyen");
    expect(hizAnahtari("::ffff:203.0.113.7")).toBe("iletisim:203.0.113.7");
  });

  it("IPv6'yı /64'e indirir: aynı ağdaki adresler aynı kovaya düşer", () => {
    const kova = "iletisim:2001:db8:1:2::/64";
    expect(hizAnahtari("2001:db8:1:2::1")).toBe(kova);
    expect(hizAnahtari("2001:0DB8:0001:0002:ffff:eeee:dddd:cccc")).toBe(kova);
    expect(hizAnahtari("2001:db8:1:3::1")).not.toBe(kova);
    expect(hizAnahtari("2001:db8::5")).toBe("iletisim:2001:db8:0:0::/64");
    expect(hizAnahtari("::1")).toBe("iletisim:0:0:0:0::/64");
  });
});

describe("iletisimIsle", () => {
  it("geçerli gönderim: hız sınırı sorulur, e-posta gider, durum gonderildi", async () => {
    const { portlar, gonderilen, sorular } = sahtePortlar();
    expect(await iletisimIsle(girdi(), "9.9.9.9", portlar)).toEqual({ durum: "gonderildi" });
    expect(sorular).toEqual(["iletisim:9.9.9.9"]);
    expect(gonderilen).toHaveLength(1);
  });

  it("hız sınırı aşıldıysa Turnstile'a gidilmez ve e-posta gönderilmez", async () => {
    const { portlar, gonderilen } = sahtePortlar({ hiz: false });
    expect(await iletisimIsle(girdi(), "9.9.9.9", portlar)).toEqual({ durum: "cok-fazla" });
    expect(gonderilen).toHaveLength(0);
  });

  it("Turnstile geçersizse e-posta gönderilmez", async () => {
    const { portlar, gonderilen } = sahtePortlar({ turnstile: false });
    expect(await iletisimIsle(girdi(), undefined, portlar)).toEqual({ durum: "dogrulama-hatasi" });
    expect(gonderilen).toHaveLength(0);
  });

  it("belirteç yoksa Turnstile'a sorulmadan doğrulama hatası döner", async () => {
    const { portlar } = sahtePortlar();
    expect(await iletisimIsle({ ...girdi(), jeton: "" }, undefined, portlar)).toEqual({
      durum: "dogrulama-hatasi",
    });
  });

  it("Turnstile'a ulaşılamazsa geçici hata döner (kullanıcı suçlanmaz)", async () => {
    const { portlar } = sahtePortlar({ turnstile: "hata" });
    expect(await iletisimIsle(girdi(), undefined, portlar)).toEqual({ durum: "hata" });
  });

  it("e-posta gönderimi başarısızsa hata döner", async () => {
    const { portlar } = sahtePortlar({ posta: "hata" });
    expect(await iletisimIsle(girdi(), undefined, portlar)).toEqual({ durum: "hata" });
  });
});
