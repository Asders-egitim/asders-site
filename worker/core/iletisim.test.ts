import { describe, expect, it } from "vitest";
import { hizAnahtari } from "./hiz";
import {
  ayristir,
  dilSec,
  type EpostaMesaji,
  epostaMesaji,
  type IletisimGirdisi,
  type IletisimPortlari,
  iletisimIsle,
} from "./iletisim";

const gecerliHam = {
  ad: "Ayşe",
  adres: "ayse@example.com",
  mesaj: "Merhaba, bir sorum var.",
  "cf-turnstile-response": "jeton-1",
  dil: "tr",
  website: "",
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

const girdi = (): IletisimGirdisi => {
  const a = ayristir(gecerliHam, "tr");
  if (a.tur !== "tamam") throw new Error("geçerli ham girdi ayrıştırılamadı");
  return a.girdi;
};

describe("dilSec", () => {
  it("bilinen dili korur, bilinmeyeni ana dile düşürür", () => {
    expect(dilSec("tr", "tr")).toBe("tr");
    expect(dilSec("fr", "tr")).toBe("tr");
    expect(dilSec(undefined, "tr")).toBe("tr");
  });
});

describe("ayristir", () => {
  it("geçerli girdiyi kırpılmış alanlarla döndürür", () => {
    const a = ayristir({ ...gecerliHam, ad: "  Ayşe  ", kurum: " Deneme Dershanesi " }, "tr");
    expect(a).toEqual({
      tur: "tamam",
      girdi: {
        ad: "Ayşe",
        kurum: "Deneme Dershanesi",
        adres: "ayse@example.com",
        mesaj: gecerliHam.mesaj,
        jeton: "jeton-1",
        dil: "tr",
      },
    });
  });

  it("kurum isteğe bağlıdır; dönüş adresi telefon da olabilir", () => {
    const a = ayristir({ ...gecerliHam, adres: "0 (532) 000 00 00" }, "tr");
    expect(a.tur === "tamam" && a.girdi.adres).toBe("0 (532) 000 00 00");
    expect(a.tur === "tamam" && a.girdi.kurum).toBeUndefined();
  });

  it("honeypot doluysa bot sayılır", () => {
    expect(ayristir({ ...gecerliHam, website: "http://spam.example" }, "tr")).toEqual({
      tur: "honeypot",
      dil: "tr",
    });
  });

  it("geçersiz alanları hata koduyla bildirir; dönüş adresinde boş ile yanlış ayrılır", () => {
    const a = ayristir({ ...gecerliHam, ad: "", adres: "bozuk", mesaj: "" }, "tr");
    expect(a).toEqual({ tur: "gecersiz", dil: "tr", alanlar: ["ad", "iletisim-yanlis", "mesaj"] });
    const bos = ayristir({ ...gecerliHam, adres: "" }, "tr");
    expect(bos.tur === "gecersiz" && bos.alanlar).toEqual(["iletisim-bos"]);
  });

  it("telefon en az 7 rakam ister: yalnız işaretler ya da 6 rakam geçmez", () => {
    for (const adres of ["-------", "((((()))))", "123 456", "+90 (5)"]) {
      expect(ayristir({ ...gecerliHam, adres }, "tr").tur, adres).toBe("gecersiz");
    }
    expect(ayristir({ ...gecerliHam, adres: "123 45 67" }, "tr").tur).toBe("tamam");
  });

  it("e-posta alanına ikinci adres ya da görünen ad sığdırılamaz", () => {
    for (const adres of ['a,"x";b@kotu.example', "a@b.example,c@d.example", "a<b@c.example>"]) {
      const a = ayristir({ ...gecerliHam, adres }, "tr");
      expect(a.tur === "gecersiz" && a.alanlar, adres).toEqual(["iletisim-yanlis"]);
    }
  });

  it("telefon 40 karakterle sınırlıdır", () => {
    expect(ayristir({ ...gecerliHam, adres: `0${" 1".repeat(30)}` }, "tr").tur).toBe("gecersiz");
  });

  it("sınırları aşan alanlar geçersizdir; kurum kırpılır; sınırdaki değerler geçerlidir", () => {
    const uzun = ayristir({ ...gecerliHam, ad: "a".repeat(101), mesaj: "m".repeat(5001) }, "tr");
    expect(uzun.tur === "gecersiz" && uzun.alanlar).toEqual(["ad", "uzun"]);
    const sinir = ayristir(
      { ...gecerliHam, ad: "a".repeat(100), mesaj: "m".repeat(5000), kurum: "k".repeat(200) },
      "tr",
    );
    expect(sinir.tur === "tamam" && sinir.girdi.kurum?.length).toBe(150);
    const uzunAdres = ayristir({ ...gecerliHam, adres: `${"a".repeat(196)}@b.example` }, "tr");
    expect(uzunAdres.tur === "gecersiz" && uzunAdres.alanlar).toEqual(["iletisim-yanlis"]);
  });

  it("çok uzun adres düzenli ifadeye girmeden reddedilir", () => {
    const basla = performance.now();
    ayristir({ ...gecerliHam, adres: `a@${".".repeat(19_000)}@` }, "tr");
    expect(performance.now() - basla).toBeLessThan(50);
  });

  it("metin olmayan değerler boş sayılır", () => {
    const a = ayristir({ ad: 5, mesaj: null, adres: {}, dil: 1 }, "tr");
    expect(a).toEqual({ tur: "gecersiz", dil: "tr", alanlar: ["ad", "iletisim-bos", "mesaj"] });
  });
});

describe("epostaMesaji", () => {
  it("alanları gövdeye koyar, uyarıyla başlar ve yanıt adresini taşır", () => {
    const m = epostaMesaji({ ...girdi(), kurum: "Deneme Dershanesi" });
    expect(m.konu).toBe("İletişim formu (ASDers)");
    expect(m.metin).toMatch(/^Siteden gelen yabancı ileti\./);
    expect(m.metin).toContain("Ad: Ayşe\n");
    expect(m.metin).toContain("Kurum: Deneme Dershanesi");
    expect(m.metin).toContain("Dönüş adresi: ayse@example.com");
    expect(m.metin).toContain(gecerliHam.mesaj);
    expect(m.yanitAdresi).toBe("ayse@example.com");
  });

  it("konu satırı kullanıcının yazdığını taşımaz: ne ad ne kurum ne bağlantı", () => {
    const ad = "Kampanya https://kotu.example/x";
    const m = epostaMesaji({ ...girdi(), ad, kurum: "www.kotu.example" });
    expect(m.konu).toBe("İletişim formu (ASDers)");
    expect(m.metin).toContain(`Ad: ${ad}`);
  });

  it("başlık enjeksiyonu: satır sonları gövde başında boşluğa çevrilir", () => {
    const m = epostaMesaji({ ...girdi(), ad: "A\r\nBcc: x", adres: "a@b.example\nBcc: y" });
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Ad: A Bcc: x\n");
    expect(m.metin).toContain("Dönüş adresi: a@b.example Bcc: y");
  });

  it("yön değiştiren ve denetim karakterleri ad, kurum ve mesajdan silinir; satır sonu kalır", () => {
    const m = epostaMesaji({
      ...girdi(),
      ad: "A\u202Egpj\u2028exe\u0007\u200B",
      kurum: "Ku\u202Erum",
      mesaj: "bir\r\niki\u0007\u202E",
    });
    expect(m.metin).toContain("Ad: Agpj exe\n");
    expect(m.metin).toContain("Kurum: Kurum\n");
    expect(m.metin).toContain("bir\niki\n");
    for (const k of ["\u202E", "\u200B", "\u0007", "\r"]) expect(m.metin).not.toContain(k);
  });

  it("telefon yanıt adresi olmaz, gövdede durur", () => {
    const m = epostaMesaji({ ...girdi(), adres: "0532 000 00 00" });
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Dönüş adresi: 0532 000 00 00");
    expect(m.metin).not.toContain("Kurum:");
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
