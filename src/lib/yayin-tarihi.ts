// Rehber yazısının yayın günü (saf). Yazılar ürün sayfalarıyla birlikte, sürümün çıktığı gün yayımlanır: sürüm
// tarihi yazılıysa ve yazıdan sonraysa okur ve arama motoru o günü görür.
import { surum } from "../veri/surum";

export function yayinTarihi(yazildigi: Date, surumGunu: string = surum.tarih): Date {
  const gun = surumGunu === "" ? undefined : new Date(surumGunu);
  return gun !== undefined && gun > yazildigi ? gun : yazildigi;
}
