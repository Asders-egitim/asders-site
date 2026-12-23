// Hız sınırı anahtarı (saf). IPv6'da bir aboneye en az /64 verilir: adres tek tek sayılırsa sınır işlemez,
// bu yüzden önek sayılır. IPv4 (IPv6'ya gömülü olanı da) tam adrestir.

const GOMULU_IPV4 = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i;

function agOneki(ip: string): string {
  if (!ip.includes(":")) return ip;
  const gomulu = GOMULU_IPV4.exec(ip)?.[1];
  if (gomulu) return gomulu;
  const [bas = "", son] = ip.split("::");
  const sol = bas === "" ? [] : bas.split(":");
  const sag = son ? son.split(":") : [];
  const bosluk = son === undefined ? 0 : Math.max(0, 8 - sol.length - sag.length);
  const ilkDort = [...sol, ...Array<string>(bosluk).fill("0"), ...sag].slice(0, 4);
  return `${ilkDort.map((g) => Number.parseInt(g, 16).toString(16)).join(":")}::/64`;
}

/** İstemci IP'si yoksa ortak kova. */
export const hizAnahtari = (ip: string | undefined): string =>
  `iletisim:${ip === undefined ? "bilinmeyen" : agOneki(ip)}`;
