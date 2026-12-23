import { describe, expect, it } from "vitest";
import {
  ayristir,
  dilSec,
  type EpostaMesaji,
  epostaMesaji,
  hizAnahtari,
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

  it("geçersiz alanları adıyla bildirir; dönüş adresi boş bırakılamaz", () => {
    const a = ayristir({ ...gecerliHam, ad: "", adres: "bozuk", mesaj: "kısa" }, "tr");
    expect(a).toEqual({ tur: "gecersiz", dil: "tr", alanlar: ["ad", "adres", "mesaj"] });
    const bos = ayristir({ ...gecerliHam, adres: "" }, "tr");
    expect(bos.tur === "gecersiz" && bos.alanlar).toEqual(["adres"]);
  });

  it("sınırları aşan alanlar geçersizdir; kurum kırpılır; sınırdaki değerler geçerlidir", () => {
    const uzun = ayristir({ ...gecerliHam, ad: "a".repeat(101), mesaj: "m".repeat(5001) }, "tr");
    expect(uzun.tur === "gecersiz" && uzun.alanlar).toEqual(["ad", "mesaj"]);
    const sinir = ayristir(
      { ...gecerliHam, ad: "a".repeat(100), mesaj: "m".repeat(10), kurum: "k".repeat(200) },
      "tr",
    );
    expect(sinir.tur === "tamam" && sinir.girdi.kurum?.length).toBe(150);
    const uzunAdres = ayristir({ ...gecerliHam, adres: `${"a".repeat(196)}@b.example` }, "tr");
    expect(uzunAdres.tur).toBe("gecersiz");
  });

  it("metin olmayan değerler boş sayılır", () => {
    const a = ayristir({ ad: 5, mesaj: null, adres: {}, dil: 1 }, "tr");
    expect(a).toEqual({ tur: "gecersiz", dil: "tr", alanlar: ["ad", "adres", "mesaj"] });
  });
});

describe("epostaMesaji", () => {
  it("alanları gövdeye koyar ve yanıt adresini taşır", () => {
    const m = epostaMesaji({ ...girdi(), kurum: "Deneme Dershanesi" });
    expect(m.konu).toBe("İletişim formu: Ayşe");
    expect(m.metin).toContain("Kurum: Deneme Dershanesi");
    expect(m.metin).toContain("Dönüş adresi: ayse@example.com");
    expect(m.metin).toContain(gecerliHam.mesaj);
    expect(m.yanitAdresi).toBe("ayse@example.com");
  });

  it("başlık enjeksiyonu: satır sonları konuda ve gövde başında boşluğa çevrilir", () => {
    const m = epostaMesaji({ ...girdi(), ad: "A\r\nBcc: x", adres: "a@b.example\nBcc: y" });
    expect(m.konu).not.toMatch(/[\r\n]/);
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Dönüş adresi: a@b.example Bcc: y");
  });

  it("telefon yanıt adresi olmaz, gövdede durur", () => {
    const m = epostaMesaji({ ...girdi(), adres: "0532 000 00 00" });
    expect(m.yanitAdresi).toBeUndefined();
    expect(m.metin).toContain("Dönüş adresi: 0532 000 00 00");
    expect(m.metin).not.toContain("Kurum:");
  });

  it("konu 150 karakterle sınırlıdır", () => {
    expect(epostaMesaji({ ...girdi(), ad: "x".repeat(100) }).konu.length).toBeLessThanOrEqual(150);
  });
});

describe("hizAnahtari", () => {
  it("IP'yi anahtara koyar, yoksa ortak kova kullanır", () => {
    expect(hizAnahtari("1.2.3.4")).toBe("iletisim:1.2.3.4");
    expect(hizAnahtari(undefined)).toBe("iletisim:bilinmeyen");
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
