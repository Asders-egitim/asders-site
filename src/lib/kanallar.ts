// İletişim kanalları (saf): yapılandırmadaki boş alan hiç kanal üretmez. E-posta yalnız yerel parça olarak
// tutulur ("bilgi"); adres alan adıyla derlemede birleşir, repoda düz adres durmaz.

export interface IletisimAyari {
  telefon: string;
  whatsapp: string;
  /** E-posta adresinin @ öncesi. */
  eposta: string;
  /** "Bir iş günü" gibi; boşsa dönüş süresi yazılmaz. */
  yanitSuresi: string;
}

type KanalTuru = "eposta" | "telefon" | "whatsapp" | "telefonVeWhatsapp";

export interface Kanal {
  tur: KanalTuru;
  /** Ekranda görünen değer. */
  deger: string;
  href: string;
}

export function epostaAdresi(ayar: IletisimAyari, alanAdi: string): string | undefined {
  return ayar.eposta === "" ? undefined : `${ayar.eposta}@${alanAdi}`;
}

const rakamlar = (no: string): string => no.replace(/\D/g, "");

/** wa.me ülke kodlu numara ister; 0 ile başlayan yazım Türkiye numarası sayılır. */
function whatsappAdresi(no: string): string {
  const r = rakamlar(no);
  return `https://wa.me/${r.startsWith("0") ? `9${r}` : r}`;
}

const telefonAdresi = (no: string): string =>
  `tel:${no.trim().startsWith("+") ? "+" : ""}${rakamlar(no)}`;

function numaraKanallari({ telefon, whatsapp }: IletisimAyari): Kanal[] {
  if (telefon !== "" && telefon === whatsapp) {
    return [{ tur: "telefonVeWhatsapp", deger: telefon, href: telefonAdresi(telefon) }];
  }
  const kanallar: Kanal[] = [];
  if (telefon !== "") {
    kanallar.push({ tur: "telefon", deger: telefon, href: telefonAdresi(telefon) });
  }
  if (whatsapp !== "") {
    kanallar.push({ tur: "whatsapp", deger: whatsapp, href: whatsappAdresi(whatsapp) });
  }
  return kanallar;
}

export function kanallar(ayar: IletisimAyari, alanAdi: string): Kanal[] {
  const adres = epostaAdresi(ayar, alanAdi);
  const eposta: Kanal[] =
    adres === undefined ? [] : [{ tur: "eposta", deger: adres, href: `mailto:${adres}` }];
  return [...eposta, ...numaraKanallari(ayar)];
}
