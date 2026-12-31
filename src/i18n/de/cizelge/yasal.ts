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
    "Ihr Stundenplan, die Namen von Lehrkräften und Klassen und die Telefonnummern liegen auf Ihrem eigenen Computer. Wir können sie nicht sehen. Konto, Cloud-Sicherung und Handy-Links für Lehrkräfte sind freiwillig; ohne sie erreicht uns Ihr Stundenplan nicht.",
  maddeler: [
    "In der Sicherung stehen auch Namen und Telefonnummern der Lehrkräfte. Denken Sie daran, wenn Sie die Datei per E-Mail senden oder teilen.",
    "Richten Sie die Cloud-Sicherung ein, werden Ihre Stundenpläne auf Ihrem Computer verschlüsselt und an unseren Server in der Europäischen Union gesendet. Nur Ihr Passwort oder Ihr Wiederherstellungsblatt öffnet sie. Für das Konto speichern wir auch Ihre E-Mail-Adresse; den Anmeldecode verschickt die Firma Brevo.",
    "Geben Sie einer Lehrkraft einen Handy-Link, wird auch deren Woche verschlüsselt gesendet. Wer den Link öffnet, sieht diese Woche; Sie können ihn jederzeit schließen.",
    `Ohne diese Funktionen nutzt die Browserversion (${new URL(cizelge.uygulama).host}) das Netz nur, um die eigene Seite zu öffnen, nach neuen Versionen zu sehen und Ihre Notiz zuzustellen.`,
    `Das installierte Çizelge${surumeGore("", ` (ab Version ${siradakiSurum})`)} nutzt das Netz sonst nur für Aktualisierungen: wenn Sie auf „Nach Aktualisierungen suchen“ klicken und die neue Version herunterladen. Fehlt unter Windows Microsoft WebView2, lädt die Installation es von Microsoft.`,
  ],
};

export const gizlilik: UrunSozleri["gizlilik"] = {
  seoBaslik: ortak.seoBaslik,
  seoAciklama:
    "Ihren Stundenplan können wir nicht lesen; diese Website setzt keine Cookies. Was per Formular und E-Mail ankommt und wofür ASDers Çizelge das Netz nutzt.",
  baslik: ortak.baslik,
  ozet: `Ihr Stundenplan liegt auf Ihrem eigenen Computer; richten Sie die Cloud-Sicherung ein, kommt er verschlüsselt zu uns und wir können ihn nicht lesen. Wir zählen Ihre Besuche auf dieser Website nicht und legen keine Cookies (kleine Dateien) auf Ihrem Computer ab. ${gorunumSecimi}`,
  bolumler: [
    formBolumu,
    {
      baslik: "Wenn Sie eine E-Mail oder Rückmeldung senden",
      metin:
        "Bei einer E-Mail erreichen uns Ihre Adresse, Ihr Text und Ihre Anhänge. Senden Sie uns aus Çizelge eine Notiz, erreichen Ihr Text und angegebene Kontaktdaten unseren Server. Ihr Stundenplan und die Namen der Lehrkräfte werden ihr nicht beigefügt, Fehlerprotokolle möglicherweise schon.",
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
