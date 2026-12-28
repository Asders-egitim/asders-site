// Almanca Yardım: "Dizme ve kurallar", "Yazdırma ve gönderme", "Lisans ve ödeme" (tr/cizelge/yardim-islem.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";
import { sureBitince } from "./lisans";

export const dizme: YardimBolumu = {
  kimlik: "dizme",
  baslik: "Erstellen, Regeln und Alltag",
  sorular: [
    {
      kimlik: "hepsi-yerlesir-mi",
      soru: "Werden alle Stunden automatisch verteilt?",
      yanit: [
        "Lassen gesperrte Stunden und Regeln genug Platz, meistens ja; versprechen können wir es nicht. In sehr engen Wochen können Stunden übrig bleiben. Çizelge schreibt dann, wie viele es sind, und zeigt, wenn möglich, den Grund und was Sie ändern könnten.",
      ],
    },
    {
      kimlik: "dersler-sigmiyor",
      soru: "Die Stunden passen nicht; einige sind nicht verteilt.",
      yanit: [
        "Probieren Sie Vorschläge von Çizelge aus; Sie sehen das Ergebnis und können es rückgängig machen. Prüfen Sie dann:",
      ],
      maddeler: [
        "Hat die Lehrkraft mehr Unterrichts- als verfügbare Stunden?",
        "Hat die Klasse mehr Unterrichts- als offene Stunden?",
        "Lässt sich eine Regel von „Pflicht“ auf „Wenn möglich“ stellen?",
        "Brauchen zu viele Stunden denselben Raum oder dieselbe Raumart?",
      ],
      son: "Klicken Sie danach erneut auf „Rest einplanen“.",
      ara: "nicht verteilt übrig fehlende stunden",
    },
    {
      kimlik: "elle-degistirme",
      ara: "verschieben ziehen tauschen von hand ändern bearbeiten",
      soru: "Kann ich den fertigen Stundenplan von Hand ändern?",
      yanit: [
        "Ja. Ziehen Sie eine Stunde auf eine andere Zeit; passende sind markiert, sonst steht dort der Grund. Auf einer belegten Zeit fragt Çizelge, wenn die Regeln es erlauben: „Die Stunden tauschen?“ Von Hand gelegte und getauschte Stunden werden angeheftet. Solange Çizelge offen ist, nimmt „Rückgängig“ die letzten 30 Schritte zurück.",
      ],
    },
    {
      kimlik: "yanlis-bastim",
      soru: "Was, wenn ich falsch klicke?",
      yanit: [
        "Klicken Sie auf „Rückgängig“; das nimmt die letzten 30 Schritte desselben Tages zurück, solange Çizelge offen ist. Gelöschte Stundenpläne bleiben 30 Tage unter „Gelöschte“. „Frühere Stände ansehen…“ führt zu einem der letzten 7 Tage zurück, an denen Sie gearbeitet haben.",
        "Zum Üben ohne eigene Daten nehmen Sie „Beispielschule ansehen“.",
      ],
      baglanti: {
        ad: "Mein Stundenplan ist weg: Kommt er zurück?",
        yol: "cizelge/yardim/#kayip-program",
      },
      ara: "fehler falsch versehentlich gelöscht kaputt rückgängig angst",
    },
    {
      kimlik: "ogretmen-degisti",
      soru: "Die Verfügbarkeit einer Lehrkraft ändert sich: neu erstellen?",
      ara: "lehrer weg gewechselt neuer lehrer tag geändert von vorn kündigung",
      yanit: [
        "Nein. Klicken Sie auf der Seite der Lehrkraft auf „Verfügbarkeit ändern“, markieren Sie die neu gesperrten Stunden und klicken Sie auf „Auf andere Stunden legen“: Çizelge verschiebt nur diese Stunden in offene, unbelegte Zeiten. Angeheftete Stunden, auch von Hand gelegte, bleiben.",
        "Ist eine Lehrkraft gegangen, übergeben Sie den Unterricht: Passende Stunden bleiben, die übrigen kommen zu den nicht verteilten.",
      ],
      baglanti: {
        ad: "Wenn sich die Verfügbarkeit einer Lehrkraft ändert",
        yol: "cizelge/ozellikler/#gun-degisti",
      },
    },
    {
      kimlik: "deneme-saati",
      soru: "Wie halte ich Zeit für Probeklausuren und Übungsstunden frei?",
      yanit: [
        "Klicken Sie auf der Seite der Lehrkraft auf „Mehr“, dann auf „Zusatzstunden…“. Klicken Sie auf „Hinzufügen“ und wählen Sie Tag, Stunde und Namen; dort liegt kein Unterricht. Die Stunde steht auf dem Plan der Lehrkraft, nicht auf dem der Klasse.",
        "Probeklausuren plant Çizelge nicht. Für eine wöchentliche sperren Sie die Stunde auf der Seite der Klasse mit „Verfügbarkeit ändern“.",
      ],
      baglanti: {
        ad: "Probeklausuren, Übungsstunden und Lernbetreuung",
        yol: "cizelge/ozellikler/#deneme-etut",
      },
      ara: "prüfung klausur test hausaufgaben",
    },
    {
      kimlik: "grup-bitti",
      soru: "Eine Klasse endet, eine neue beginnt. Was tun?",
      yanit: ["Damit der übrige Unterricht liegen bleibt:"],
      maddeler: [
        "Speichern Sie Ihren Stundenplan in eine Datei.",
        "Wählen Sie unter „Stundenplan“ bei „Mehr“ „Alle Stunden anheften“.",
        "Löschen Sie die alte Klasse, fügen Sie die neue mit ihrem Unterricht hinzu.",
        "Klicken Sie auf „Rest einplanen“.",
        "Öffnen Sie bei „Mehr“ „Angeheftete Stunden…“ und wählen Sie „Alle lösen“; sonst bleiben diese Stunden fest.",
      ],
      ara: "neue gruppe kurs beendet klasse geschlossen",
    },
    {
      kimlik: "ogretmen-gelmedi",
      soru: "Eine Lehrkraft fehlt heute. Was tun?",
      yanit: [
        "Klicken Sie unter „Heute“ auf den Namen. Für jede offene Stunde sehen Sie mögliche Vertretungen mit Begründung. Haben Sie gewählt, senden Sie die Tagesliste selbst. Der Wochenstundenplan ändert sich nicht.",
      ],
      ara: "vertretung vertretungsplan lehrer krank ausfall abwesend fehlt",
    },
    {
      kimlik: "onceden-izin",
      soru: "Eine Lehrkraft fehlt an einem späteren Tag. Kann ich das heute eintragen?",
      yanit: [
        "Ja. Gehen Sie unter „Heute“ zu diesem Datum (mit den Pfeilen, den Wochentagen oder der Datumsschaltfläche oben) und klicken Sie auf den Namen. Die Vertretungen wählen Sie im Voraus. Der Wochenstundenplan ändert sich nicht.",
      ],
      ara: "urlaub termin fortbildung geplant voraus vertretung",
    },
    {
      kimlik: "tek-hafta",
      soru: "Kann ich etwas nur für diese Woche ändern?",
      yanit: [
        "Am selben Tag ja: Unter „Heute“ tragen Sie eine Vertretung ein, lassen die Stunde ausfallen oder verlegen sie mit „Eine Stunde ändern…“.",
        "Nur für eine Woche lässt sich eine Stunde nicht auf einen anderen Tag verlegen. Klicken Sie stattdessen unter „Meine Stundenpläne“ auf „Mehr“, dann auf „Kopie anlegen…“, und ändern Sie die Kopie; das Original bleibt.",
      ],
      ara: "vorübergehend einmalig nachholstunde",
    },
    {
      kimlik: "baska-kurum",
      soru: "Eine Lehrkraft arbeitet auch anderswo.",
      yanit: [
        "Sperren Sie diese Stunden auf der Seite der Lehrkraft mit „Verfügbarkeit ändern“; dort liegt dann kein Unterricht. Den Plan der anderen Einrichtung sieht Çizelge nicht; ändern sich die Stunden, muss die Lehrkraft es Ihnen sagen.",
      ],
      ara: "teilzeit zweiter job zwei schulen andere schule",
    },
    {
      kimlik: "bos-saat",
      soru: "Kann ich Freistunden einer Lehrkraft begrenzen?",
      yanit: [
        "Ja, als „Wenn möglich“. Öffnen Sie unter „Stundenplan“ die „Regeln“ und wählen Sie „Lehrkräfte warten wenig zwischen den Stunden“. Nach einem Klick auf den Namen stellen Sie die Zahl ein, etwa höchstens 1 Freistunde am Tag.",
        "Çizelge zeigt, wo die Regel nicht eingehalten ist. „Pflicht“ kann sie nicht sein; einen Plan ohne Freistunden versprechen wir nicht.",
      ],
      ara: "freistunde hohlstunde springstunde lücke lücken warten",
    },
    {
      kimlik: "klavye",
      soru: "Geht es mit Tastatur und Screenreader?",
      yanit: [
        "Mit der Tastatur ja: T nimmt eine Stunde auf, Pfeiltasten tragen sie, die Eingabetaste legt sie ab, P heftet an oder löst. „?“ zeigt alle Tasten. Für Screenreader (Programme, die vorlesen) haben wir Schaltflächen und Hinweise vorbereitet, mit einem echten aber nicht getestet. Nutzen Sie einen, testen Sie es und schreiben Sie uns.",
      ],
      baglanti: { ad: "Tasten und Darstellung", yol: "cizelge/ozellikler/#klavye" },
      ara: "barrierefrei tastenkürzel nvda jaws voiceover blind",
    },
  ],
};

export const yazdirmaVeGonderme: YardimBolumu = {
  kimlik: "yazdirma-ve-gonderme",
  baslik: "Drucken und senden",
  sorular: [
    {
      kimlik: "ogretmene-gonderme",
      soru: "Wie bekommen Lehrkräfte ihren Plan?",
      yanit: [
        "Auf Papier oder als PDF. Gehen Sie unter „Drucken und senden“ zu „Senden“. Ist Nummer oder Adresse eingetragen, klicken Sie in der Zeile auf „WhatsApp“ oder „E-Mail“. Çizelge speichert das PDF und öffnet die Nachricht; anhängen und senden müssen Sie. „Der Reihe nach senden“ zeigt eine nach der anderen.",
        "WhatsApp oder WhatsApp Web muss geöffnet sein.",
      ],
      ara: "mailen whatsapp teilen kollegium verschicken",
    },
    {
      kimlik: "veliye",
      soru: "Wie bekommen Eltern den Stundenplan?",
      yanit: [
        "Gehen Sie unter „Drucken und senden“ zu „Senden“ und klicken Sie in der Zeile der Klasse auf „A4-PDF“. Çizelge speichert es; an die Eltern senden Sie es selbst.",
        "Automatische Nachrichten an Eltern gibt es nicht, Daten von Eltern werden nicht gespeichert.",
      ],
      ara: "eltern schüler familie klassenplan pdf",
    },
    {
      kimlik: "whatsapp-grubu",
      soru: "Kann ich eine einzige Datei in eine WhatsApp-Gruppe stellen?",
      yanit: [
        "Ja, den Gesamtplan aller Klassen auf einer Seite. Wählen Sie unter „Auf einem Blatt“ „Großes Blatt“. Eine eigene Schaltfläche „A4-PDF“ gibt es dafür nicht: Klicken Sie auf „Drucken“ und wählen Sie im Druckfenster „Als PDF speichern“. In die Gruppe stellen Sie die Datei selbst.",
      ],
    },
    {
      kimlik: "yalniz-degisen",
      soru: "Der Stundenplan hat sich geändert. Muss ich ihn wieder allen senden?",
      yanit: [
        "Nein. Haben Sie schon aus ASDers Çizelge gesendet, wählen Sie die Lehrkräfte aus, deren Plan sich seither geändert hat, und drucken oder senden nur diese. Von Hand verteilte Ausdrucke und Klassen erfasst das nicht. Füllen Sie „Gültig ab“ aus, damit niemand alte Blätter verwechselt.",
      ],
      ara: "erneut senden nur geänderte",
    },
    {
      kimlik: "yazdirma",
      soru: "Es passt nicht aufs Papier oder druckt ohne Farbe.",
      yanit: [
        "Wählen Sie für einzelne Pläne unter „Auf einem Blatt“ 1, für „Großes Blatt“ beim „Papierformat“ „A3 quer“. Stellen Sie im Druckfenster dasselbe ein, in Safari von Hand. Fehlt die Farbe, darf unter „Farbe“ nicht „Schwarzweiß“ gewählt sein. Klappt es nicht, klicken Sie unter „Senden“ auf „A4-PDF“ und drucken das PDF.",
      ],
      ara: "drucker drucken druckt nicht ausdruck",
    },
    {
      kimlik: "pdf-resim",
      soru: "Kann ich ein Bild statt eines PDFs senden?",
      yanit: [
        "Çizelge erstellt PDFs, keine Bilddateien. In WhatsApp wird das PDF als Datei angehängt und öffnet sich am Smartphone.",
      ],
      ara: "foto jpg png bilddatei screenshot",
    },
  ],
};

export const lisansVeOdeme: YardimBolumu = {
  kimlik: "lisans-ve-odeme",
  baslik: "Lizenz und Zahlung",
  sorular: [
    {
      kimlik: "fiyat",
      soru: "Was kostet eine Lizenz?",
      yanit: [
        "Die Lizenz ist kostenpflichtig und gilt ein Jahr. Den Preis nennen wir vorerst nicht auf der Website. Schreiben Sie uns über die Lizenzseite; Alparslan Semiz nennt Ihnen Preis und Zahlungsweg und beantwortet Fragen zu Rechnung und Belegen. Die Anfrage verpflichtet Sie zu nichts.",
      ],
      baglanti: { ad: "Lizenz anfragen", yol: "cizelge/lisans/#yaz" },
      ara: "preis kosten wie viel bezahlen zahlung kaufen gebühr euro abo",
    },
    {
      kimlik: "deneme",
      soru: "Wie läuft die Testzeit ab?",
      yanit: [
        "7 Tage lang können Sie alles nutzen, ab dem Tag, an dem Sie erstmals eigene Daten eingeben oder aus einer Datei übernehmen. „Beispielschule ansehen“ startet die Zeit nicht, „Beispielschule laden“ schon. Ohne Konto und Zahlungskarte.",
        sureBitince,
      ],
      baglanti: { ad: "Was passiert nach Ablauf?", yol: "cizelge/lisans/#sure-bitince" },
      ara: "testen probe ausprobieren demo testversion",
    },
    {
      kimlik: "lisans-bitti",
      soru: "Wird mein Stundenplan nach Ablauf gelöscht?",
      yanit: [
        `Nein. ${sureBitince}`,
        "Sie können Ihre Stundenpläne in eine Datei speichern. Auch gespeicherte Dateien und frühere Stände öffnen sich nur zum Ansehen.",
      ],
      baglanti: {
        ad: "Was weiterhin geht und was eine Lizenz braucht",
        yol: "cizelge/lisans/#sure-bitince",
      },
      ara: "testzeit abgelaufen vorbei zu ende lizenz läuft ab",
    },
    {
      kimlik: "lisans-yukleme",
      soru: "Wie lade ich die Lizenzdatei?",
      yanit: [
        "Klicken Sie auf „Einstellungen und Hilfe“, im Bereich „Lizenz“ auf „Lizenzdatei laden…“ und wählen Sie die Datei, die wir Ihnen gesendet haben; ihr Name endet auf .cizelge-lisans. Internet brauchen Sie nicht. Geht die Datei verloren, schreiben Sie uns.",
      ],
      baglanti: { ad: "Schritt für Schritt", yol: "cizelge/lisans/#yukleme" },
      ara: "aktivieren freischalten schlüssel lizenz eingeben",
    },
    {
      kimlik: "kac-bilgisayar",
      ara: "wie viele computer geräte zweiter computer laptop",
      soru: "Kann ich die Lizenz auch zu Hause nutzen?",
      yanit: [
        "Für wie viele Computer die Lizenz gilt, sagen wir Ihnen zusammen mit dem Preis. Wenn Sie sie auch zu Hause nutzen, schreiben Sie das in der Anfrage. Die Datei wird auf jedem Computer und in jedem Browser einzeln geladen.",
      ],
    },
    {
      kimlik: "kim-yapiyor",
      soru: "Wer macht ASDers Çizelge?",
      yanit: [
        "Vater und Sohn. Adem Semiz ist Lehrer, auch in der Schulverwaltung, und kennt die Arbeit am Stundenplan. Sein Sohn Alparslan Semiz ist Softwareentwickler und richtet ASDers Çizelge daran aus. Schreiben Sie uns, antwortet Alparslan Semiz.",
      ],
      ara: "wer sind sie entwickler firma gründer hersteller",
    },
    {
      kimlik: "asders-birakirsa",
      soru: "Was, wenn ASDers damit aufhört?",
      yanit: [
        "Das installierte Çizelge und „ASDers-Cizelge.html“ laufen bis zum Ende Ihrer Lizenz ohne uns. Für die Browserversion, die von unserer Adresse kommt, können wir das nicht versprechen. Neue Lizenzen gäbe es nicht; nach Ablauf öffnet sich der Stundenplan nur zum Ansehen.",
        "Erstellen Sie Ausdrucke, PDF- und Excel-Dateien vor Ablauf.",
      ],
      baglanti: { ad: "Was, wenn ASDers aufhört?", yol: "cizelge/lisans/#birakirsa" },
      ara: "eingestellt schließt insolvenz",
    },
  ],
};
