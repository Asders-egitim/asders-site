import { describe, expect, it } from "vitest";
import { epostaAdresi, type IletisimAyari, kanallar } from "./kanallar";

const bos: IletisimAyari = { telefon: "", whatsapp: "", eposta: "", yanitSuresi: "" };
const alan = "ornek.example.com";

describe("kanallar", () => {
  it("boş yapılandırma hiç kanal üretmez", () => {
    expect(kanallar(bos, alan)).toEqual([]);
    expect(epostaAdresi(bos, alan)).toBeUndefined();
  });

  it("e-posta yerel parçadan alan adıyla kurulur", () => {
    const [kanal] = kanallar({ ...bos, eposta: "bilgi" }, alan);
    expect(kanal?.deger).toBe(`bilgi@${alan}`);
    expect(kanal?.href).toBe(`mailto:bilgi@${alan}`);
  });

  it("aynı numara tek satır olur", () => {
    const no = "0532 000 00 00";
    expect(kanallar({ ...bos, telefon: no, whatsapp: no }, alan)).toEqual([
      { tur: "telefonVeWhatsapp", deger: no, href: "tel:05320000000" },
    ]);
  });

  it("farklı numaralar ayrı satırdır; WhatsApp adresi ülke kodlu", () => {
    const liste = kanallar(
      { ...bos, telefon: "+90 212 000 00 00", whatsapp: "0532 000 00 00" },
      alan,
    );
    expect(liste.map((k) => k.href)).toEqual(["tel:+902120000000", "https://wa.me/905320000000"]);
  });
});
