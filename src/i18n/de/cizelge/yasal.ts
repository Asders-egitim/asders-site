// Almanca gizlilik sayfasının ürün sayfaları açıkken gösterilen hâli (tr/cizelge/yasal.ts).
import { cizelge } from "../../../lib/site";
import { siradakiSurum } from "../../../veri/surum";
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import { gorunumSecimi, kime, mesajNereye, sayfalar, silme } from "../sayfalar";

const ortak = sayfalar.gizlilik;

const formBolumu = {
  baslik: "Wenn Sie ein Formular senden",
  metin:
    "Uns erreicht, was Sie ins Formular schreiben. Wir verwenden es, um Ihnen zu antworten und auf Wunsch Ihre Lizenz vorzubereiten. Wir verkaufen es nicht und nutzen es nicht für Werbung.",
  maddeler: [
    "Im Kontaktformular: Thema, Ihr Name, Ihre E-Mail-Adresse oder Telefonnummer und Ihre Nachricht. Falls angegeben, Ihre Einrichtung.",
    "Wählen Sie „Ich komme mit ASDers Çizelge nicht weiter“, außerdem: wo Sie Çizelge öffnen und was auf dem Bildschirm stand.",
    "Im Lizenzformular: Name Ihrer Einrichtung, Ihr Name und Ihre E-Mail-Adresse. Falls angegeben, Telefonnummer, Zahl der Lehrkräfte, Standorte und Computer sowie Ihre Nachricht.",
  ],
};

const programBolumu = {
  baslik: "ASDers Çizelge",
  metin:
    "Ihr Stundenplan, die Namen von Lehrkräften und Klassen und die Telefonnummern liegen auf Ihrem eigenen Computer. Wir können sie nicht sehen. Konten gibt es nicht.",
  maddeler: [
    "In der Sicherung stehen auch Namen und Telefonnummern der Lehrkräfte. Denken Sie daran, wenn Sie die Datei per E-Mail senden oder teilen.",
    `Çizelge sendet Ihren Stundenplan nicht an uns. Die Browserversion (${new URL(cizelge.uygulama).host}) nutzt das Netz nur für zwei Dinge: um die eigene Seite zu öffnen und nach neuen Versionen zu sehen.`,
    `Das installierte Çizelge${surumeGore("", ` (ab Version ${siradakiSurum})`)} nutzt das Netz nur für Aktualisierungen: wenn Sie auf „Nach Aktualisierungen suchen“ klicken und die neue Version herunterladen. Fehlt unter Windows Microsoft WebView2, lädt die Installation es von Microsoft.`,
  ],
};

export const gizlilik: UrunSozleri["gizlilik"] = {
  seoBaslik: ortak.seoBaslik,
  seoAciklama:
    "Ihr Stundenplan erreicht uns nicht; diese Website setzt keine Cookies. Was per Formular und E-Mail ankommt und wofür ASDers Çizelge das Netz nutzt.",
  baslik: ortak.baslik,
  ozet: `Ihr Stundenplan erreicht uns nie. Wir zählen Ihre Besuche auf dieser Website nicht und legen keine Cookies (kleine Dateien) auf Ihrem Computer ab. ${gorunumSecimi}`,
  bolumler: [
    formBolumu,
    {
      baslik: "Wenn Sie eine E-Mail oder Rückmeldung senden",
      metin:
        "Bei einer E-Mail erreichen uns Ihre Adresse, Ihr Text und Ihre Anhänge. Auch die Rückmeldung in Çizelge ist eine E-Mail oder Datei, die Sie selbst senden. Ihr Stundenplan und die Namen der Lehrkräfte werden ihr nicht beigefügt, Fehlerprotokolle möglicherweise schon.",
    },
    mesajNereye,
    {
      baslik: "Bot-Prüfung",
      metin:
        "Damit keine Bots die Formulare ausfüllen, verwenden wir Cloudflare Turnstile. Die Prüfung beginnt, wenn Sie auf den Seiten Lizenz oder Kontakt das Formular berühren, anklicken oder in ein Feld wechseln. Anhand Ihrer Internetadresse und Ihrer Browserdaten versucht sie zu erkennen, ob Sie ein Bot sind. Außerdem wird Ihre Internetadresse kurz geprüft, damit niemand viele Nachrichten hintereinander senden kann.",
    },
    silme,
    programBolumu,
    kime,
  ],
  tarih: ortak.tarih,
};
