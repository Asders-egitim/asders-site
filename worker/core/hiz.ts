// Hız sınırı anahtarı (saf). IPv6'da tek bir abone genellikle bütün bir /64'e sahiptir; tam adres
// sayılırsa her istekte yeni adresle sınır aşılır. Bu yüzden IPv6 ilk dört öbeğe indirilir.

/** `::` kısaltmasını açıp ilk 64 biti verir. */
function ipv6Onek(ip: string): string {
  const [sol = "", sag] = ip.toLowerCase().split("::");
  const once = sol === "" ? [] : sol.split(":");
  const sonra = sag === undefined || sag === "" ? [] : sag.split(":");
  const sifirlar = Array<string>(Math.max(8 - once.length - sonra.length, 0)).fill("0");
  const obekler = [...once, ...(sag === undefined ? [] : sifirlar), ...sonra].slice(0, 4);
  return `${obekler.map((o) => o.replace(/^0+(?=.)/, "")).join(":")}::/64`;
}

function kova(ip: string): string {
  if (!ip.includes(":")) return ip;
  // IPv4 eşlemeli adres (::ffff:203.0.113.7) IPv4 sayılır.
  return ip.includes(".") ? ip.slice(ip.lastIndexOf(":") + 1) : ipv6Onek(ip);
}

/** İstemci IP'sine göre anahtar; IP yoksa ortak kova. */
export const hizAnahtari = (ip: string | undefined): string =>
  `iletisim:${ip === undefined ? "bilinmeyen" : kova(ip)}`;
