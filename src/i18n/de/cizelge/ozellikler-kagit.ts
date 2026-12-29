// Almanca Özellikler: listeler, gün ve saatler, kâğıtlar, saklama, erişilebilirlik, dil ve ölçek
// (tr/cizelge/ozellikler-kagit.ts).
import type { Bolum } from "../../tr/cizelge/ozellik-tip";
import { basimOlcusu } from "./surum-sozu";

export const kagitBolumleri: readonly Bolum[] = [
  {
    kimlik: "dersler",
    baslik: "„Lehrkräfte“ und „Klassen“",
    ozet: "Jeder Unterricht ist eine Zeile: Klasse, Lehrkraft, Wochenstunden. Sie können ihn an eine andere Lehrkraft übergeben.",
    maddeler: [
      [
        "Zeile",
        "Jeder Unterricht ist eine Zeile: welche Klasse, welche Lehrkraft, wie viele Wochenstunden und wie sie sich auf die Tage verteilen.",
      ],
      [
        "Übergeben",
        "Sie können Unterricht an eine andere Lehrkraft übergeben. Passende Stunden bleiben liegen, die übrigen kommen zurück zu den nicht verteilten. Wie viele das sind, sagt Çizelge vorher.",
      ],
      ["Zwei Fächer", "Eine Lehrkraft kann zwei Fächer haben."],
      [
        "Seite der Lehrkraft",
        "Hier stehen Wochenstundenplan, Zusatzstunden, Unterricht und Regeln beieinander.",
      ],
      ["Raum", "Sie geben jeder Klasse einen eigenen Raum oder lassen das Feld leer."],
    ],
    son: ["Ein Unterricht hat nie zwei Lehrkräfte, und eine Klasse wird nicht in Gruppen geteilt."],
  },
  {
    kimlik: "okul",
    baslik: "Tage, Stunden, Ferien",
    ozet: "Unterrichtstage und Uhrzeiten geben Sie selbst ein. Jeder Tag kann eigene Zeiten haben.",
    maddeler: [
      [
        "Tage",
        "Sie wählen beliebige der sieben Wochentage. Bei der ersten Einrichtung beginnen Kurs und Nachhilfeschule mit Dienstag bis Sonntag, eine Schule mit Montag bis Freitag. Ein Tag kann 1 bis 16 Stunden haben.",
      ],
      [
        "Uhrzeiten",
        "Sie geben Stundenlänge, Pausen, Mittagspause und den Beginn der ersten Stunde ein. Jeder Tag kann eigene Zeiten haben. Für „Nachhilfeschule“, „Gymnasium“ und „Mittelschule“ gibt es fertige Zeiten; sie folgen den in der Türkei üblichen Schulzeiten.",
      ],
      [
        "Ferien",
        "Nutzen Sie Çizelge auf Türkisch, stehen die gesetzlichen Feiertage der Türkei im „Kalender“. Angehakte Tage sind frei. Fehlen die religiösen Feiertage eines Jahres, meldet Çizelge das. Diese und andere freie Tage tragen Sie mit „Ferien hinzufügen“ ein.",
      ],
      ["Außerhalb der Türkei", "Sie geben Ihre eigenen freien Tage von Hand ein."],
      [
        "Aufsicht",
        "Öffnen Sie unter „Schule“ den Punkt „Aufsicht“ und tragen Sie mit „Aufsichtsort hinzufügen“ die Orte ein. „Aufsichten verteilen“ verteilt möglichst gleichmäßig; von Hand Gesetztes bleibt.",
      ],
    ],
  },
  {
    kimlik: "derslik",
    baslik: "Räume und Unterrichtsort",
    ozet: "Braucht ein Unterricht einen Ort wie ein Labor, verknüpfen Sie beides. In einem Raum liegen nie zwei Stunden zur selben Zeit.",
    maddeler: [
      [
        "Raumart",
        "Unter „Schule“ wählen Sie bei „Räume“ eine „Art“, etwa „Labor“, „Sporthalle“ oder „Werkstatt“. Eine eigene geben Sie über „Andere Art…“ ein.",
      ],
      [
        "Ort des Unterrichts",
        "Bei „Wo“ wählen Sie „Im Raum der Klasse“, einen Raum, eine Art oder „Einer von mehreren Räumen…“. Das geht unter „Fächer“ oder „Stunde bearbeiten“.",
      ],
      [
        "Verteilen",
        "Çizelge wählt einen verfügbaren Raum und legt nie zwei Stunden zur selben Zeit in einen Raum. Reicht der Platz nicht, meldet Çizelge das. Ein Unterricht kann nicht zwei Räume zugleich nutzen.",
      ],
      [
        "Höchstzahl",
        "Ist die Raumliste leer und Sie beantworten „Wie viele Klassenräume haben Sie?“ mit einer Zahl, werden so viele Räume angelegt. Mehr Stunden liegen nicht gleichzeitig.",
      ],
      ["Auf dem Papier", "Auf dem Plan der Lehrkraft steht auch der Raum."],
    ],
  },
  {
    kimlik: "excel",
    baslik: "„Aus Excel übernehmen“",
    ozet: "Sie übernehmen Listen von Lehrkräften, Klassen, Unterricht und nicht verfügbaren Tagen. Ein fertiger Stundenplan wird nicht übernommen.",
    maddeler: [
      [
        "Wo",
        "„Aus Excel übernehmen“ steht unter „Lehrkräfte“ und „Klassen“. Sie wählen eine Datei oder fügen ein, was Sie aus einer Tabelle kopiert haben. Eine Liste aus Google Tabellen laden Sie als Excel-Datei herunter und übernehmen sie dann.",
      ],
      [
        "Was",
        "Lehrkräfte, Klassen, Unterricht und nicht verfügbare Tage. Die Datei darf höchstens 5 MB und 5000 Zeilen haben und kein Passwort.",
      ],
      [
        "Vorlage",
        "Im selben Fenster laden Sie eine Excel-Datei mit fertigen Spalten herunter (Vorlage). Ohne eigene Daten steht dort „Leere Excel-Vorlage herunterladen“, sonst „Ihre Listen als Excel herunterladen“; diese Datei enthält Ihre Daten. Geschlecht, Telefon und E-Mail dürfen leer bleiben.",
      ],
      [
        "Übersicht",
        "Vorher sehen Sie, wie viele Einträge neu sind, sich ändern oder gleich bleiben. Kein Eintrag wird gelöscht. Ein Klick auf „Rückgängig“ stellt alles wieder her.",
      ],
      [
        "Fertiger Stundenplan",
        "Ein fertiger Stundenplan wird nicht übernommen; die Stunden verteilen Sie in ASDers Çizelge. Sollen die heutigen Zeiten bleiben, legen Sie die Stunden von Hand: Sie werden dabei angeheftet.",
      ],
    ],
    tablo: {
      baslik: "Was in der Vorlage steht",
      sutunlar: ["Spalten", "Beispielzeile"],
      satirlar: [
        [
          "Lehrkräfte",
          "Vor- und Nachname, Kurzname, Fach, Zweites Fach, Geschlecht, Telefon, E-Mail",
          "Ayşe Yılmaz, AY, Mathematik",
        ],
        ["Klassen", "Klasse, Raum", "12-A, 1"],
        [
          "Unterricht",
          "Klasse, Lehrkraft, Fach, Wochenstunden, Verteilung",
          "12-A, Ayşe Yılmaz, Mathematik, 5, 2+2+1",
        ],
        [
          "Nicht verfügbare Tage",
          "Lehrkraft und eine Spalte für jeden Unterrichtstag",
          "Ayşe Yılmaz; Dienstag: gesperrt; Donnerstag: 3, 4",
        ],
      ],
    },
    son: [
      "Die Vorlage hat auch eine Seite „So wird es ausgefüllt“. Ein leeres Feld löscht nichts, was schon gespeichert ist.",
    ],
    ayrintilar: [
      {
        baslik: "Im Einzelnen: lesbare Dateiarten",
        paragraflar: ["Gelesen werden .xlsx, .xlsm, .xls, .ods, .csv und .tsv."],
      },
    ],
  },
  {
    kimlik: "yazdir",
    baslik: "„Drucken und senden“",
    ozet: "Drucken, als PDF speichern oder der Reihe nach senden.",
    gorsel: "kagit-sinif",
    maddeler: [
      [
        "Blätter",
        "Pläne von Lehrkräften, Klassen und Räumen drucken Sie zu 1, 2 oder 4 auf ein A4-Blatt. Auch die Klingeltabelle lässt sich drucken. Der Klassenplan kommt an die Tür; auf dem Plan der Lehrkraft steht nur ihr eigener Unterricht.",
      ],
      [
        "Auf einem Blatt",
        "Unter „Auf einem Blatt“ bringt „Großes Blatt“ sämtliche Klassen oder Lehrkräfte auf eine Seite im Querformat (Gesamtplan), auf A3 oder A4. In schmalen Kästchen steht der Text einer Einzelstunde hochkant.",
      ],
      ["Wie viel passt", basimOlcusu],
      [
        "Ansicht",
        "Es gibt vier Ansichten: „Klassisch“, „Schlicht“, „Wand“ und „Karten“. Die Farbe ist „Voll“, „Hell“, „Dunkel“ oder „Schwarzweiß“. Leere Tage und Stunden lassen sich ausblenden.",
      ],
      [
        "Kopf und Fuß des Blatts",
        "Sie können Name und Logo Ihrer Einrichtung, das Gültigkeitsdatum, Platz für eine Unterschrift und eine Fußnote ergänzen. Vor dem Drucken sehen Sie das Blatt am Bildschirm.",
      ],
      [
        "PDF",
        "Unter „Senden“ erstellt „A4-PDF“ in einer Zeile die Datei für diese Person; sie öffnet sich auch am Smartphone. „Alle PDFs speichern“ erstellt sie für alle. Bilddateien (PNG, JPG) gibt es nicht.",
      ],
      [
        "WhatsApp-Gruppe",
        "Für den Gesamtplan gibt es keine eigene Schaltfläche „A4-PDF“. Wollen Sie eine einzige Datei in die Gruppe stellen, wählen Sie „Großes Blatt“, klicken auf „Drucken“ und wählen im Druckfenster „Als PDF speichern“. In die Gruppe stellen Sie die Datei selbst.",
      ],
      [
        "Der Reihe nach",
        "„Der Reihe nach senden“ zeigt eine Lehrkraft nach der anderen: Es speichert jeweils das PDF und öffnet WhatsApp oder die E-Mail. Anhängen und senden müssen Sie selbst.",
      ],
      [
        "Nur bei Änderungen",
        "Haben Sie schon einmal aus ASDers Çizelge gesendet, können Sie die Lehrkräfte auswählen, deren Plan sich seither geändert hat, und nur ihnen den neuen senden.",
      ],
      [
        "An Eltern",
        "Klicken Sie unter „Senden“ in der Zeile der Klasse auf „A4-PDF“; die Datei senden Sie den Eltern selbst. Çizelge verschickt von sich aus keine Nachrichten an Eltern.",
      ],
      [
        "Excel",
        "„Excel-Datei herunterladen“ exportiert die Woche, die Unterrichtsliste und die Stunden der Lehrkräfte nach Excel.",
      ],
    ],
  },
  {
    kimlik: "programlarim",
    baslik: "„Meine Stundenpläne“: frühere Stände und neues Halbjahr",
    ozet: "Im neuen Halbjahr bleiben Ihre Listen, der Stundenplan wird geleert. Gelöschte Stundenpläne lassen sich 30 Tage lang zurückholen.",
    maddeler: [
      [
        "Mehrere Stundenpläne",
        "Wählen Sie im Menü „Datei“ „Neuer Stundenplan…“, dann „Neues Halbjahr“. Lehrkräfte, Klassen, Unterricht und Regeln bleiben, der Stundenplan wird geleert. Ihr alter Stundenplan bleibt, wie er ist.",
      ],
      [
        "Frühere Stände",
        "Mit „Frühere Stände ansehen…“ holen Sie den Stand eines der letzten 7 Tage zurück, an denen Sie am Stundenplan gearbeitet haben.",
      ],
      [
        "Gelöschte",
        "Ein gelöschter Stundenplan bleibt 30 Tage unter „Gelöschte“; Sie können ihn zurückholen.",
      ],
      [
        "Anderer Computer",
        "„Sicherung erstellen…“ im Menü „Datei“ speichert Ihren Stundenplan in eine Datei. Mit dem Häkchen bei „Alle meine Stundenpläne hineinlegen“ kommen alle in dieselbe Datei.",
      ],
    ],
  },
  {
    kimlik: "klavye",
    baslik: "Tastatur und Screenreader",
    ozet: "Zum Verschieben brauchen Sie keine Maus. Die Schrift lässt sich auf bis zu 150 % vergrößern.",
    maddeler: [
      [
        "Bewegen und verschieben",
        "In der Woche bewegen Sie sich mit den Pfeiltasten. T nimmt eine Stunde auf (ist sie angeheftet, zuerst P), die Pfeile tragen sie, die Eingabetaste legt sie ab, Esc bricht ab. Auf einer Stunde öffnet die Eingabetaste das Menü; eine nicht verteilte Stunde nimmt sie auf.",
      ],
      [
        "Darstellung",
        "Die Schrift lässt sich auf bis zu 150 % vergrößern. Es gibt „Hoher Kontrast“ (Schrift und Hintergrund heben sich stärker ab) und „Dunkel“. Animationen können Sie verringern oder ausschalten.",
      ],
      [
        "Nicht nur Farbe",
        "Wir versuchen, nichts allein durch Farbe zu zeigen: In den Kästchen steht ein Name oder Kürzel, gesperrte Stunden sind auch schraffiert.",
      ],
    ],
    ayrintilar: [
      {
        baslik: "Liste der Tasten",
        paragraflar: [
          "P heftet eine Stunde an, Entf nimmt sie aus der Woche und legt sie zu den nicht verteilten. Strg+Z macht rückgängig, Strg+Y wiederholt. Alt mit einer Zahl von 1 bis 6 öffnet den jeweiligen Bereich. Strg+K öffnet „Suchen und ausführen“, das Fragezeichen (?) die Liste aller Tasten.",
        ],
      },
    ],
    son: [
      "Schaltflächen und Hinweise haben wir so vorbereitet, dass ein Screenreader (ein Programm, das den Bildschirm vorliest) sie ansagen kann. Mit einem echten Screenreader haben wir aber noch nicht getestet. Nutzen Sie einen, probieren Sie es in den 7 Testtagen aus und schreiben Sie uns, wo es hakt.",
    ],
  },
  {
    kimlik: "dil",
    baslik: "In fünf Sprachen",
    ozet: "Çizelge läuft auf Türkisch, Englisch, Deutsch, Spanisch und Französisch. Auch gedruckt wird in der gewählten Sprache.",
    son: [
      "Çizelge läuft auf Türkisch, Englisch, Deutsch, Spanisch und Französisch. Auch gedruckt wird in der gewählten Sprache; selbst eingegebene Namen werden nicht übersetzt. Ein Kursanbieter außerhalb der Türkei kann seine Unterrichtstage wählen und Çizelge in seiner Sprache nutzen.",
      "Zuerst gilt die Sprache Ihres Geräts; gehört sie nicht zu den fünf, öffnet sich Çizelge auf Englisch. Sie ändern sie unter „Einstellungen und Hilfe“ im Bereich „Ansicht“ bei „Sprache“. Das Installationsfenster für Windows gibt es nur auf Türkisch.",
    ],
  },
  {
    kimlik: "olcek",
    baslik: "Bis zu wie vielen Lehrkräften?",
    ozet: "Eine feste Grenze gibt es nicht. Von 120 Beispielschulen mit 5 bis 50 Klassen wurden 108 vollständig verplant.",
    maddeler: [
      [
        "Die Schule aus „Beispielschule laden“",
        "25 Lehrkräfte, 20 Klassen, 433 Unterrichtsstunden pro Woche. Diese Schaltfläche startet die 7 Testtage, „Beispielschule ansehen“ nicht.",
      ],
      [
        "Eine Beispieleinrichtung",
        "40 Lehrkräfte, 24 Klassen, 24 Räume, 864 Unterrichtsstunden pro Woche. Erstellt haben wir ihn mit Version 5.0 von Çizelge und Beispieldaten auf unserem eigenen Computer; alle Stunden wurden verteilt, und es dauerte wenige Sekunden.",
      ],
      [
        "Größere Schulen",
        "Wir haben 120 lösbare Beispielschulen mit 5 bis 50 Klassen vorbereitet. Çizelge hat 108 vollständig verplant; bei den übrigen blieben Stunden offen.",
      ],
    ],
    son: [
      "Für Schulen mit mehr als 50 Klassen haben wir keine Ergebnisse. Sind viele Stunden gesperrt, dauert das Erstellen länger, und einzelne Stunden können übrig bleiben. Ist Ihre Einrichtung größer, testen Sie vor der Entscheidung mit Ihren eigenen Daten.",
    ],
  },
];
