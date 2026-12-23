// "Programı diz" ve "Baştan": kutular kümelerden gözlere uçar, ders grupları sırayla yerleşir;
// kuralı olan öğretmenin giremediği günler o sırada taralı görünür.
import { demoTr } from "../i18n/tr/cizelge/demo";
import { anlik, ucur } from "./canlandir";
import type { Dizim } from "./cekirdek/diz";
import { gecmisKur } from "./cekirdek/gecmis";
import { bosalt, dersBul, kapaliGunler } from "./cekirdek/kurallar";
import { gorunumeAl } from "./gorunum";
import { kuralVurgula, type Sahne, sayilariYaz, soyle, tutulurYap, yerineKoy } from "./sahne";

/** Aynı dersin iki saati arası ve iki ders grubu arasındaki ek soluk; toplam yaklaşık 2,2 sn. */
const ARALIK_MS = 26;
const SOLUK_MS = 120;
const TARALI_MS = 700;

/** Düğmeyi haftanın hâline göre yazar. Altındaki çağrının birincilliğini sayfa `data-dizildi` ile verir. */
function basligiYaz(sahne: Sahne, dizildi: boolean): void {
  sahne.dugme.textContent = dizildi ? demoTr.dugme.bastan : demoTr.dugme.diz;
  sahne.dugme.classList.toggle("as-dugme--birincil", !dizildi);
}

/** `klavyeyle`: düğmeye klavyeyle basıldıysa odak ızgaraya geçer; ikinci Enter haftayı silmesin. */
function bitir(sahne: Sahne, klavyeyle: boolean): void {
  sahne.kok.removeAttribute("data-diziliyor");
  sahne.dugme.removeAttribute("aria-disabled");
  basligiYaz(sahne, true);
  tutulurYap(sahne, true);
  soyle(sahne, demoTr.durum.dizildi, "olur");
  if (klavyeyle && document.activeElement === sahne.dugme) {
    sahne.gozler[0]?.focus({ preventScroll: true });
  }
}

function yerlestir(sahne: Sahne, id: string): void {
  const kutu = sahne.kutular.get(id);
  const ad = kutu?.dataset.ad;
  const kaynak = sahne.kok.querySelector(`.demo-kume[data-ad="${ad}"]`);
  if (!kutu || !kaynak) {
    return;
  }
  ucur(kutu, () => yerineKoy(sahne, id), {
    sure: "--demo-sure-ucus",
    kaynak: kaynak.getBoundingClientRect(),
  });
  sayilariYaz(sahne);
}

function kapaliyiGoster(sahne: Sahne, ogretmen: string): void {
  const gunler = kapaliGunler(sahne.gecmis.simdi, ogretmen).map(String);
  for (const goz of sahne.gozler) {
    if (gunler.includes(goz.dataset.gun ?? "")) {
      anlik(goz, "data-kapali", TARALI_MS);
    }
  }
}

export function oynat(sahne: Sahne, { durum, sira }: Dizim, klavyeyle: boolean): void {
  sahne.gecmis = gecmisKur(durum);
  gorunumeAl(sahne);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const id of sira) {
      yerineKoy(sahne, id);
    }
    sayilariYaz(sahne);
    bitir(sahne, klavyeyle);
    return;
  }
  sahne.kok.setAttribute("data-diziliyor", "");
  sahne.dugme.setAttribute("aria-disabled", "true");
  soyle(sahne, demoTr.durum.diziliyor);
  let an = 0;
  let onceki = "";
  for (const id of sira) {
    const { ad, ogretmen } = dersBul(durum, id);
    if (ad !== onceki) {
      an += onceki ? SOLUK_MS : 0;
      onceki = ad;
      window.setTimeout(() => kapaliyiGoster(sahne, ogretmen), an);
    }
    window.setTimeout(() => yerlestir(sahne, id), an);
    an += ARALIK_MS;
  }
  // Son kutu da yerine insin.
  window.setTimeout(() => bitir(sahne, klavyeyle), an + 280);
}

export function bastan(sahne: Sahne): void {
  sahne.gecmis = gecmisKur(bosalt(sahne.gecmis.simdi));
  tutulurYap(sahne, false);
  for (const goz of sahne.gozler) {
    goz.removeAttribute("data-ret");
  }
  for (const id of sahne.kutular.keys()) {
    yerineKoy(sahne, id);
  }
  sayilariYaz(sahne);
  basligiYaz(sahne, false);
  kuralVurgula(sahne, null);
  soyle(sahne, demoTr.durum.once);
}
