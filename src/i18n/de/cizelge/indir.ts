// Almanca İndir sayfası (tr/cizelge/indir.ts). Windows ve tarayıcı düğmeleri o sistemlerin Almanca sözleridir.
import { cizelge } from "../../../lib/site";
import { siradakiSurum, yayinda } from "../../../veri/surum";
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";

const uygulamaAlani = new URL(cizelge.uygulama).host;
/** Yedek klasörünün adı her dilde aynıdır (uygulama çevirmez). */
const KLASOR = "in den Ordner „Ders Programı“ unter „Dokumente“";

export const indir: UrunSozleri["indir"] = {
  seoBaslik: "Herunterladen",
  seoAciklama: yayinda()
    ? "ASDers Çizelge ohne Installation im Browser öffnen oder unter Windows und Linux installieren. Dazu: Windows-Warnung, Mac, Sicherung und Aktualisierung."
    : `ASDers Çizelge ohne Installation im Browser öffnen; die Dateien für Windows und Linux kommen mit Version ${siradakiSurum}. Dazu: Mac, Sicherung, Aktualisierung.`,
  baslik: "Herunterladen",
  giris: surumeGore(
    "Im Zweifel laden Sie nichts herunter, sondern öffnen Çizelge im Browser; installieren können Sie später noch.",
    "Öffnen Sie Çizelge im Browser; Sie müssen nichts installieren.",
  ),
  surum: "Version",
  bekliyor:
    "Die Version zum Installieren erscheint mit Version {surum}; öffnen Sie Çizelge bis dahin am Computer im Browser. Die Hinweise zur Installation auf dieser Seite gelten für diese Version.",
  son: { baslik: "Stecken Sie fest?", dugme: "Zur Hilfe" },
  cihaz: {
    mac: "Sie nutzen einen Mac: Auf dieser Seite gibt es keine Installationsdatei für Mac; öffnen Sie Çizelge im Browser.",
    telefon:
      "Sie nutzen ein Smartphone oder Tablet: Çizelge ist für den Computerbildschirm gemacht. Senden Sie sich den Link und öffnen Sie ihn am Computer.",
  },
  hangisi: {
    baslik: "Im Browser oder installiert?",
    giris: "Mit dem Browser besuchen Sie Websites; Beispiele sind Chrome und Edge.",
    sutunlar: ["Im Browser", "Installiert"],
    satirlar: [
      ["Installation", "Keine", "Sie laden eine Datei herunter und installieren sie"],
      ["Internet", "Nur beim ersten Öffnen nötig", "Beim Arbeiten nicht nötig"],
      ["Wo der Stundenplan liegt", "In diesem Browser", "Auf Ihrem Computer"],
      [
        "Sicherung",
        "Sie speichern in eine Datei. In Chrome und Edge können Sie auch einen Ordner wählen; fragt der Browser nach der Erlaubnis, klicken Sie auf „Erlauben“",
        `Wird von selbst ${KLASOR} geschrieben`,
      ],
      ["Vorschläge für Stunden, die nicht passen", "Ja", "Ja, mit schnellerer Suche"],
      [
        "Neue Version",
        "Wenn „Eine neue Version ist bereit“ erscheint, klicken Sie auf „Neu laden“",
        "Sie klicken auf „Nach Aktualisierungen suchen“, laden die neue Version herunter und installieren sie",
      ],
    ],
    not: "Çizelge im Browser und das installierte Çizelge sehen die Stundenpläne des anderen nicht. Zum Wechseln öffnen Sie das Menü „Datei“, klicken auf „Auf einen anderen Computer mitnehmen…“ (damit sichern Sie auch) und speichern eine Datei. Im anderen klicken Sie auf „Aus Datei öffnen…“. Das gilt auch auf demselben Computer.",
    kurulu: `Das installierte Çizelge öffnet sich ohne Internet und schreibt die Sicherung von selbst in einen Ordner.${surumeGore(" Wählen Sie es, wenn Sie das Sichern leicht vergessen.", "")}`,
    ilkKez: "Zum ersten Mal hier? Schritt für Schritt beginnen",
  },
  windows: {
    baslik: "Unter Windows installieren",
    once: "Bei der Installation kann Windows warnen, weil unsere Datei noch keine Signatur hat, die Windows kennt. Eine Signatur bestätigt, von wem eine Datei stammt. Erscheint die Warnung, klicken Sie auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.",
    anlatim:
      "Die Installation besteht aus einer Datei: „Mozaik-Kurulum.exe“. Sie verlangt kein Administratorpasswort; das Installationsfenster gibt es nur auf Türkisch.",
    adimlar: [
      "Klicken Sie auf „Für Windows herunterladen“. Die Datei kommt von unserem Konto bei GitHub, wo unsere Dateien liegen (github.com/AlparslanSemiz/Mozaik).",
      "Doppelklicken Sie auf die heruntergeladene Datei „Mozaik-Kurulum.exe“.",
      "Folgen Sie den Schritten auf dem Bildschirm.",
    ],
    eskiAd:
      "In den Dateinamen steht „Mozaik“, der frühere Name von Çizelge. Auch die Symbole auf dem Desktop und im Startmenü tragen ihn vorerst noch, und der Name der Lizenzdatei endet auf .mozaik-lisans.",
    zararliSoru: "Ist diese Datei schädlich?",
    zararliCevap:
      "Wir erstellen die Datei selbst; sie kommt von unserem GitHub-Konto (github.com/AlparslanSemiz/Mozaik). Haben Sie Bedenken, installieren Sie nichts und öffnen Sie Çizelge im Browser.",
    zararliDugme: "Laden Sie die Datei nur über den Link auf dieser Seite herunter.",
    ozet: "Sie können prüfen, ob die heruntergeladene Datei unverändert ist: Der SHA-256-Wert (Fingerabdruck) jeder Datei steht unter „Für die IT“.",
    ozetBekliyor:
      "Sobald die Version erscheint, steht der SHA-256-Wert jeder Datei unter „Für die IT“. Dieser Fingerabdruck zeigt, dass die Datei unverändert ist.",
    kurumPc:
      "Lässt der Computer Ihrer Einrichtung keine Installation zu, nutzen Sie Çizelge im Browser.",
  },
  mac: {
    baslik: "Wenn Sie einen Mac nutzen",
    metin:
      "Auf dieser Seite gibt es keine Installationsdatei für Mac; öffnen Sie Çizelge im Browser. Wir empfehlen Chrome oder Edge.",
    safari:
      "In Safari öffnet es sich, aber bei Tests mit der Technik von Safari funktionierte manches nicht. Öffnen Sie Çizelge 7 Tage lang nicht, kann Safari Ihren Stundenplan löschen; auch ein Sicherungsordner lässt sich dort nicht wählen. Wenn Sie trotzdem Safari nutzen, speichern Sie nach jeder Arbeit in eine Datei.",
  },
  telefon: {
    baslik: "Am Smartphone oder Tablet",
    metin:
      "Eine Handy-App haben wir nicht. Çizelge ist für den Computerbildschirm gemacht; senden Sie sich den Link und öffnen Sie ihn am Computer. Am Tablet lassen sich Stunden per Berührung verschieben, auf einem echten iPad haben wir das aber nicht getestet.",
  },
  baska: {
    baslik: "Linux und Dateien ohne Installation",
    giris: "Die meisten brauchen das nicht. Klappen Sie den Abschnitt nur bei Bedarf auf.",
  },
  kurmadan: {
    baslik: "Windows-Datei ohne Installation",
    metin:
      "„Mozaik.exe“ braucht keine Installation; ein Doppelklick öffnet ASDers Çizelge. Dieselbe Windows-Warnung kann erscheinen. Auch diese Datei schreibt die Sicherung in den Ordner „Ders Programı“ unter „Dokumente“. Vorschläge sucht sie langsamer als das installierte Çizelge. Öffnet sie sich nicht, nehmen Sie die Installationsdatei. „Mozaik.exe“ auf einen anderen Computer zu kopieren, nimmt Ihren Stundenplan nicht mit.",
    dugme: "Datei ohne Installation herunterladen",
  },
  tekDosya: {
    baslik: "Die Datei „Mozaik.html“",
    metin:
      "„Mozaik.html“ ist eine einzelne Datei auf Ihrem Computer; ein Doppelklick öffnet Çizelge im Browser. Zum Öffnen und Arbeiten brauchen Sie kein Internet.",
    uyari:
      "Ihr Stundenplan wird nicht in diese Datei geschrieben, sondern liegt in dem Browser, in dem Sie sie öffnen. Kopieren Sie die Datei auf einen USB-Stick und öffnen sie an einem anderen Computer, fehlt der Stundenplan dort. Zum Mitnehmen klicken Sie im Menü „Datei“ auf „Auf einen anderen Computer mitnehmen…“ und erstellen eine eigene Datei.",
    dugme: "Datei „Mozaik.html“ herunterladen",
  },
  linux: {
    baslik: "Wenn Sie Linux nutzen",
    metin: "Unter Linux läuft Çizelge ohne Installation aus einer einzigen Datei.",
    adim: "Laden Sie die Datei herunter, erlauben Sie in den Eigenschaften das Ausführen und doppelklicken Sie darauf.",
    ayrintiBaslik: "Technische Angaben",
    ayrinti:
      "Die Datei ist ein AppImage; nötig sind ein 64-Bit-Prozessor von Intel oder AMD und glibc 2.35 oder neuer. Ein .deb-Paket gibt es nicht. Öffnet ein Doppelklick sie nicht, fehlt vielleicht ein FUSE-Paket: libfuse2t64 unter Ubuntu 24.04, libfuse2 unter Ubuntu 22.04 und Debian, fuse-libs unter Fedora.",
  },
  gerekenler: {
    baslik: "Reicht mein Computer?",
    maddeler: [
      "Im Browser: ein aktuelles Chrome oder Edge. In Firefox öffnet es sich auch, dort lässt sich aber kein Sicherungsordner wählen.",
      "Installiert: Bei einer Windows-Skalierung von 100 % muss die Bildschirmauflösung (Zahl der Bildpunkte) mindestens 1024 × 640 betragen.",
      "Auf welchen älteren Windows-Versionen es läuft, können wir noch nicht sagen. Ist Ihr Computer alt, öffnen Sie Çizelge zuerst im Browser; läuft es dort, müssen Sie nichts installieren.",
    ],
  },
  yedek: {
    baslik: "Wo liegen Stundenplan und Sicherung?",
    sutunlar: ["Wo der Stundenplan liegt", "So sichern Sie"],
    satirlar: [
      [
        "Browser",
        "In diesem Browser auf diesem Computer",
        "Sie speichern mit „Auf einen anderen Computer mitnehmen…“ in eine Datei. In Chrome und Edge können Sie außerdem unter „Meine Stundenpläne…“ auf „Auch in einem Ordner speichern…“ und dann auf „Ordner wählen…“ klicken: Alle Stundenpläne werden dorthin geschrieben, mit den Sicherungen der letzten 10 Tage. Fragt der Browser erneut nach der Erlaubnis, klicken Sie auf „Erlauben“; sonst wird nichts in den Ordner geschrieben",
      ],
      [
        "Installiert",
        "In Ihrem Benutzerkonto auf dem Computer",
        `Wird von selbst ${KLASOR} geschrieben`,
      ],
      ["Datei „Mozaik.html“", "In dem Browser, in dem Sie die Datei öffnen", "Wie im Browser"],
    ],
    uyari:
      "Löschen Sie den Browserverlauf zusammen mit den Websitedaten (was Websites auf Ihrem Computer speichern), wird auch der Stundenplan darin gelöscht. Ein Stundenplan aus einem privaten Fenster ist weg, sobald Sie das Fenster schließen.",
    telefonUyarisi:
      "In der Sicherung stehen auch Namen und Telefonnummern der Lehrkräfte; denken Sie daran, wenn Sie die Datei per E-Mail senden oder teilen.",
    baglanti: "Mein Stundenplan ist weg: Kommt er zurück?",
  },
  guncelleme: {
    baslik: "Neue Version erhalten",
    maddeler: [
      "Klicken Sie im Browser auf „Neu laden“, wenn „Eine neue Version ist bereit“ erscheint; eine offene Seite lädt sich nicht von selbst neu.",
      "Im installierten Çizelge und in der Linux-Datei öffnen Sie unter „Einstellungen und Hilfe“ den Bereich „Über“ und klicken auf „Nach Aktualisierungen suchen“. Gibt es eine neue Version, klicken Sie auf „Neue Version herunterladen“, dann auf „Jetzt installieren“ oder „Jetzt neu starten“.",
    ],
    tekDosya:
      "Wenn Sie die Datei „Mozaik.html“ nutzen, laden Sie die neue auf dieser Seite herunter.",
    tekDosyaBekliyor: "Auch die neue Version der Datei „Mozaik.html“ erscheint auf dieser Seite.",
    uyari:
      "Speichern Sie Ihren Stundenplan zuerst in eine Datei. Eine mit der neuen Version gespeicherte Datei öffnet sich nicht in der alten; aktualisieren Sie alle Computer gemeinsam.",
    degisen: "Was hat sich in der letzten Version geändert?",
  },
  bt: {
    baslik: "Für die IT",
    giris:
      "Technische Angaben, nach denen vor der Installation gefragt wird. Installieren Sie auf Ihrem eigenen Computer, brauchen Sie sie nicht zu lesen.",
    imza: "Signatur: Die Windows-Dateien sind nicht signiert, SmartScreen warnt deshalb.",
    ozet: "{ad}, SHA-256: {sha256}. Vergleichen können Sie ihn mit `Get-FileHash` in PowerShell.",
    maddeler: [
      "Installation: nur für das aktuelle Windows-Benutzerkonto, ohne Administratorrechte.",
      "Daten: Der Arbeitsstand liegt unter `%LOCALAPPDATA%\\com.dersprogrami.arac`, die Sicherung im Ordner „Ders Programı“ unter „Dokumente“. Die Sicherung ist eine .json-Datei und kann Namen und Telefonnummern von Lehrkräften enthalten; bedenken Sie das bei freigegebenen Ordnern.",
      "Deinstallation: Arbeitsstand und Sicherungen bleiben erhalten. Zum Entfernen löschen Sie diese zwei Ordner selbst.",
      "Netzwerk, installiertes Çizelge (Windows): Verbindung zu github.com nur nach Klick auf „Nach Aktualisierungen suchen“; der Download wird zu githubusercontent.com umgeleitet. Fehlt Microsoft WebView2, lädt die Installation es von Microsoft. Die Schaltflächen für WhatsApp und E-Mail öffnen das jeweilige Programm oder die Website. Die Lizenz wird offline geprüft.",
      `Netzwerk, Browserversion: öffnet sich von \`${uygulamaAlani}\` und prüft dort auf neue Versionen. Ihr Stundenplan wird nicht an uns gesendet.`,
      "Netzwerk, Datei „Mozaik.html“: verbindet sich nicht von selbst.",
      `Linux-Datei (AppImage): Die Sicherung wird ${KLASOR} geschrieben. Aktualisiert wird über „Nach Aktualisierungen suchen“, nur dann gibt es eine Verbindung. Zum Entfernen löschen Sie die heruntergeladene Datei; der Sicherungsordner bleibt.`,
      "Zusammenarbeit: kein Server, keine Benutzerkonten, keine Rechte. Schreiben zwei Computer in denselben Ordner, erkennt Çizelge den Konflikt, behält beide Stände und fragt, mit welchem Sie weitermachen.",
    ],
  },
};
