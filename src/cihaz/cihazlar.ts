// Cihaz sahnesinin betiği (components/cihaz/Cihazlar.astro, ADR 0020): hangi cihazın önde durduğu ve öndekinin içinde
// uygulamanın ne zaman açılacağı. Uygulama ayrı adrestedir (gosterim.asders.net); çizildiğinde bir ileti gönderir, o
// zamana dek görüntüsü durur. Sahne ekrandan çıkınca perde geri gelir: kaydıran parmak uygulamaya takılmaz.
import { cerceveAdresi, GOSTERIM, HAZIR } from "./adres";

/** Uygulama bu sürede çizilmezse görüntü kalır, düğme yeniden denemeyi söyler. */
const SABIR = 12_000;
/** Ürün şeridi bu olayla kaymayı bırakır (components/ana/serit.ts). */
const ACILDI = "cihaz:acildi";
const YERLER = ["sol", "orta", "sag"] as const;

type Yer = (typeof YERLER)[number];

const ogeler = (kap: HTMLElement, secici: string) => [...kap.querySelectorAll<HTMLElement>(secici)];

const koyuMu = () => document.documentElement.dataset.tema === "koyu";

/** Bir cihaz: çerçevesi, perdesi ve uygulamanın durumu. */
class Cihaz {
  readonly ad: string;
  readonly #perde: HTMLButtonElement | null;
  readonly #davet: HTMLElement | null;
  readonly #cam: HTMLElement | null;
  #cerceve: HTMLIFrameElement | undefined;
  #hazir = false;
  #istendi = false;
  #sayac = 0;

  constructor(
    readonly kutu: HTMLElement,
    private readonly sahne: HTMLElement,
  ) {
    this.ad = kutu.dataset.cihaz ?? "";
    this.#perde = kutu.querySelector("[data-cihaz-ac]");
    this.#davet = kutu.querySelector("[data-soz]");
    this.#cam = kutu.querySelector(".cihaz__cam");
    if (this.#perde) this.#perde.hidden = false;
    window.addEventListener("message", (e) => this.#ileti(e));
  }

  get yer(): Yer {
    return (this.kutu.dataset.yer ?? "orta") as Yer;
  }

  /** Öndeki cihaz denenir; yandakinin bütünü "öne al" demektir ve klavyede seçici vardır. */
  yerles(yer: Yer): void {
    this.kutu.dataset.yer = yer;
    if (yer !== "orta") this.perdele();
    this.#perde?.toggleAttribute("inert", yer !== "orta");
  }

  /** Çerçeveyi hazırlar; fare yaklaşınca da çağrılır, tıklayınca bekleme kısalır. */
  yukle(): void {
    if (this.#cerceve) return;
    const cerceve = document.createElement("iframe");
    cerceve.src = cerceveAdresi(this.sahne.dataset.dil ?? "tr", koyuMu());
    cerceve.title = this.sahne.getAttribute("aria-label") ?? "";
    cerceve.width = this.kutu.dataset.en ?? "";
    cerceve.height = this.kutu.dataset.boy ?? "";
    cerceve.tabIndex = -1;
    this.#cerceve = cerceve;
    this.#cam?.insertBefore(cerceve, this.#cam.firstChild);
  }

  ac(): void {
    this.#istendi = true;
    if (this.#hazir) {
      this.#goster();
      return;
    }
    this.yukle();
    this.#yaz("bekle");
    window.clearTimeout(this.#sayac);
    this.#sayac = window.setTimeout(() => {
      this.birak();
      this.#yaz("olmadi");
    }, SABIR);
  }

  perdele(): void {
    this.#istendi = false;
    window.clearTimeout(this.#sayac);
    delete this.kutu.dataset.canli;
    if (this.#cerceve) this.#cerceve.tabIndex = -1;
    this.#yaz("soz");
  }

  /** Çerçeve atılır, görüntü kalır (görünüm değişince ya da uygulama açılmayınca). */
  birak(): void {
    this.perdele();
    this.#cerceve?.remove();
    this.#cerceve = undefined;
    this.#hazir = false;
  }

  #goster(): void {
    window.clearTimeout(this.#sayac);
    this.kutu.dataset.canli = "";
    this.#yaz("soz");
    if (this.#cerceve) {
      this.#cerceve.tabIndex = 0;
      this.#cerceve.focus({ preventScroll: true });
    }
    this.kutu.dispatchEvent(new CustomEvent(ACILDI, { bubbles: true }));
  }

  #ileti(e: MessageEvent): void {
    if (e.origin !== GOSTERIM || e.source !== this.#cerceve?.contentWindow) return;
    if ((e.data as { tur?: unknown } | null)?.tur !== HAZIR) return;
    this.#hazir = true;
    if (this.#istendi) this.#goster();
  }

  #yaz(durum: "soz" | "bekle" | "olmadi"): void {
    if (!this.#davet) return;
    const soz = this.#davet.dataset[durum] ?? "";
    this.#davet.textContent = soz;
    // Bekleme ve açılamama ekran okuyucuya da söylenir; düğmenin adı görünen sözle başlar.
    const duyuru = this.sahne.querySelector("[data-cihaz-durum]");
    if (duyuru) duyuru.textContent = durum === "soz" ? "" : soz;
    this.#perde?.setAttribute("aria-label", `${soz}: ${this.#perde.dataset.cihazAdi ?? ""}`);
  }
}

/** Öne alınan ortaya geçer, ortadaki onun yerine. */
function oneAl(cihazlar: readonly Cihaz[], secilen: Cihaz): void {
  const ortadaki = cihazlar.find((c) => c.yer === "orta");
  if (!ortadaki || ortadaki === secilen) return;
  const bosalan = secilen.yer;
  secilen.yerles("orta");
  ortadaki.yerles(bosalan);
}

/** Çerçeve kendi ölçüsünde çizilir, camın enine küçültülür. */
function olcekle(kutu: HTMLElement): void {
  const cam = kutu.querySelector<HTMLElement>(".cihaz__cam");
  const en = Number(kutu.dataset.en);
  if (cam && en > 0) kutu.style.setProperty("--cerceve", String(cam.clientWidth / en));
}

export function cihazlariKur(kap: HTMLElement): void {
  const cihazlar = ogeler(kap, "[data-cihaz]").map((k) => new Cihaz(k, kap));
  const dugmeler = ogeler(kap, "[data-cihaz-sec]");

  const sec = (ad: string | undefined) => {
    const secilen = cihazlar.find((c) => c.ad === ad);
    if (secilen) oneAl(cihazlar, secilen);
    for (const d of dugmeler) d.setAttribute("aria-pressed", String(d.dataset.cihazSec === ad));
  };

  for (const d of dugmeler) d.addEventListener("click", () => sec(d.dataset.cihazSec));
  for (const c of cihazlar) {
    c.yerles(c.yer);
    c.kutu.addEventListener("click", () => (c.yer === "orta" ? c.ac() : sec(c.ad)));
    c.kutu.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && c.yer === "orta") c.yukle();
    });
  }

  // Dar kapta (telefon) yalnız telefon çizilir: seçici de gizlenir, öndeki telefondur.
  const seciciKutu = kap.querySelector<HTMLElement>(".cihazlar__secici");
  if (seciciKutu) seciciKutu.hidden = false;
  let dar: boolean | undefined;
  new ResizeObserver(() => {
    const simdi = kap.clientWidth < 640;
    if (simdi !== dar) sec(simdi ? "telefon" : "ekran");
    dar = simdi;
    for (const c of cihazlar) olcekle(c.kutu);
  }).observe(kap);

  new IntersectionObserver(([g]) => {
    if (!g?.isIntersecting) for (const c of cihazlar) c.perdele();
  }).observe(kap);
  new MutationObserver(() => {
    for (const c of cihazlar) c.birak();
  }).observe(document.documentElement, { attributeFilter: ["data-tema"] });
}
