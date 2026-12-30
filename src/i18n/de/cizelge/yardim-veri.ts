// Almanca Yardım: "Bilgilerim ve yedek" soruları (tr/cizelge/yardim-veri.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";

export const veriVeYedek: YardimBolumu = {
  kimlik: "veri-ve-yedek",
  baslik: "Ihre Daten und Sicherungen",
  sorular: [
    {
      kimlik: "verim-nerede",
      soru: "Wo liegen meine Daten?",
      yanit: [
        "Auf Ihrem eigenen Computer. Stundenplan, Namen und Telefonnummern der Lehrkräfte erreichen uns nur mit eingerichteter Cloud-Sicherung, verschlüsselt und für uns unlesbar. Nutzen Sie den Browser, liegen sie darin; ist Çizelge installiert, auf diesem Computer. Löschen Sie die Websitedaten, ist auch der Stundenplan weg; sichern Sie ihn.",
        "Ein Passwort hat Çizelge nicht; wer Ihren Computer benutzt, kann den Stundenplan sehen.",
      ],
      baglanti: { ad: "Wo liegen Stundenplan und Sicherung?", yol: "cizelge/indir/#yedek" },
      ara: "datenschutz gespeichert cloud server",
    },
    {
      kimlik: "yedek",
      soru: "Wie sichere ich meinen Stundenplan?",
      ara: "sicherung backup computer kaputt abgestürzt gestohlen kopie",
      yanit: ["So geht es:"],
      maddeler: [
        "Unter „Datei“: „Sicherung erstellen…“.",
        "Mehrere Stundenpläne? Häkchen bei „Alle meine Stundenpläne hineinlegen“ setzen.",
        "Klicken Sie auf „Datei erstellen“.",
        "Kopieren Sie die Datei auf einen USB-Stick oder mailen Sie sie sich.",
      ],
      son: "Achten Sie darauf, wem Sie die Datei mit Namen und Telefonnummern der Lehrkräfte senden. Nach Ablauf öffnet sie sich nur zum Ansehen.",
      baglanti: { ad: "Automatische Sicherung", yol: "cizelge/indir/#yedek" },
    },
    {
      kimlik: "kayip-program",
      ara: "gelöscht löschen verschwunden verloren versehentlich rückgängig wiederherstellen zurückholen",
      soru: "Mein Stundenplan ist weg: Kommt er zurück?",
      yanit: ["Ja, wenn eine Sicherung oder ein früherer Stand existiert."],
      maddeler: [
        "Nutzen Sie den gewohnten Computer und Browser.",
        "Öffnen Sie unter „Datei“ „Meine Stundenpläne…“; Gelöschtes bleibt 30 Tage unter „Gelöschte“.",
        "Falscher Inhalt? „Frühere Stände ansehen…“, dann „Diesen Stand zurückholen“.",
        "Fehlen die Websitedaten, öffnen Sie die Sicherung mit „Aus Datei öffnen…“.",
      ],
      son: "Behalten Sie solange den Browserverlauf. Nach Ablauf ist eine Lizenz nötig.",
    },
    {
      kimlik: "internet",
      soru: "Läuft es ohne Internet?",
      yanit: [
        "Ja. Im Browser brauchen Sie Internet nur beim ersten Öffnen, danach geht es auch offline. Für WhatsApp, E-Mail und neue Versionen ist Internet nötig.",
      ],
      ara: "offline keine verbindung wlan internet ausfall",
    },
    {
      kimlik: "baska-bilgisayar",
      soru: "Wie wechsle ich auf einen anderen Computer?",
      yanit: [
        "Speichern Sie am alten Computer im Menü „Datei“ mit „Sicherung erstellen…“ in eine Datei. Bringen Sie sie auf den neuen Computer und wählen Sie sie dort mit „Aus Datei öffnen…“. Sie wird ein eigener Stundenplan und ersetzt keinen vorhandenen. Laden Sie dort auch Ihre Lizenzdatei.",
      ],
      ara: "umzug neuer laptop neuer pc übertragen",
    },
    {
      kimlik: "iki-kisi",
      soru: "Wie nutzen zwei Personen denselben Stundenplan?",
      yanit: [
        "Nacheinander. Gleichzeitig arbeiten geht nicht, und Änderungen in zwei Kopien werden nicht zusammengeführt. Wer fertig ist, speichert in eine Datei und gibt sie weiter; die andere Person klickt auf „Aus Datei öffnen…“. Damit klar bleibt, welche Kopie die neueste ist, sollte immer nur eine Person ändern.",
      ],
      baglanti: { ad: "Mehrere Standorte?", yol: "cizelge/lisans/#subeler" },
      ara: "teilen zusammenarbeiten gemeinsam kollegin kollege",
    },
    {
      kimlik: "tek-dosya",
      soru: "Ich habe „ASDers-Cizelge.html“ an einem anderen Computer geöffnet, und mein Stundenplan fehlt.",
      yanit: [
        "Ihr Stundenplan liegt nicht in der .html-Datei, sondern im Browser des Computers, an dem Sie sie zuvor geöffnet haben. Speichern Sie dort mit „Sicherung erstellen…“ in eine Datei und klicken Sie am neuen auf „Aus Datei öffnen…“.",
      ],
    },
    {
      kimlik: "kaydettigim-dosya",
      soru: "Ich finde die gespeicherte Datei nicht.",
      yanit: [
        "Sehen Sie im Ordner nach, den Sie beim Speichern gewählt haben. Kam im Browser kein Fenster, liegt sie unter „Downloads“. Der Dateiname enthält den Namen des Stundenplans und das Datum und endet auf .json. Das installierte Çizelge sichert in den Ordner „Ders Programı“ unter „Dokumente“. In einem selbst gewählten Sicherungsordner heißt die Datei „ders-programi-tumu.json“.",
      ],
    },
    {
      kimlik: "yeni-donem",
      soru: "Muss ich die Listen im neuen Halbjahr neu eingeben?",
      yanit: [
        "Nein. Im neuen Halbjahr bleiben Lehrkräfte, Klassen, Unterricht und Regeln; den Stundenplan erstellen Sie neu. Ihr alter Stundenplan bleibt, wie er ist.",
      ],
      baglanti: {
        ad: "Frühere Stände und neues Halbjahr",
        yol: "cizelge/ozellikler/#programlarim",
      },
      ara: "neues schuljahr halbjahr semester kopieren sommer",
    },
    {
      kimlik: "guncelleme",
      soru: "Löscht eine neue Version meinen Stundenplan?",
      yanit: [
        "Eine Aktualisierung ändert nicht, wo Ihre Stundenpläne liegen. Speichern Sie trotzdem zuerst in eine Datei. Eine mit der neuen Version gespeicherte Datei öffnet sich in einer älteren unter Umständen nicht; aktualisieren Sie alle Computer gemeinsam.",
      ],
      baglanti: { ad: "Neue Version erhalten", yol: "cizelge/indir/#guncelleme" },
      ek: { ad: "Was hat sich in der letzten Version geändert?", yol: "cizelge/yenilikler/" },
      ara: "update aktualisierung neuigkeiten änderungen",
    },
  ],
};
