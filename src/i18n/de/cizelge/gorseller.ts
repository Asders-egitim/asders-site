// Ekran görüntülerinin Almanca sözleri (tr/cizelge/gorseller.ts). Görüntüler şimdilik Türkçe arayüzdendir: alt metin
// görüneni Almanca anlatır, ekranda yazmayan Almanca düğme adını tırnak içinde vermez.
import type { GorselSozleri } from "../../tr/cizelge/gorseller";

export const gorseller: GorselSozleri = {
  ortakNot: "Die Namen auf den Bildern sind Beispiele.",
  dilNotu: "Die Screenshots zeigen die türkische Oberfläche.",
  yanCevir: "Drehen Sie das Smartphone quer, oder vergrößern und verschieben Sie mit dem Finger.",
  pencere: {
    buyut: "Vergrößern",
    tamaminiGor: "Ganz ansehen",
    kapat: "Schließen",
    sigdir: "Einpassen",
    gercekBoy: "Vergrößern",
    kaydirSozu: "Mit dem Finger verschieben",
  },
  sahneler: {
    hafta: {
      ad: "Bild: Wochenstundenplan",
      cerceve: "ekran",
      alt: "Fertiger Wochenstundenplan, eine Klasse pro Zeile. Am Samstag hat die erste Klasse Biologie bei Avcı, Mathematik bei Uçar und Chemie bei Koç.",
      altyazi:
        "Das Wochenende einer fertigen Woche: in jedem Kästchen eine Stunde, in jeder Zeile eine Klasse.",
      buyukAlt:
        "Der Stundenplan: Freitag, Samstag und Sonntag von sieben Klassen; oben steht, dass der Plan fertig ist.",
    },
    "tasi-neden": {
      ad: "Bild: Stunde verschieben",
      cerceve: "ekran",
      alt: "Der Stundenplan, während am Dienstag eine Geschichtsstunde gezogen wird. Oben steht, dass Nuray Eren in der 5. Stunde bei einer anderen Klasse ist.",
      altyazi: "Kann eine Stunde dort nicht liegen, nennt Çizelge oben den Grund.",
      buyukAlt:
        "Der ganze Stundenplan von Dienstag bis Donnerstag, während eine Stunde gezogen wird; oben steht, dass Nuray Eren am Dienstag in der 5. Stunde bei einer anderen Klasse ist.",
    },
    musaitlik: {
      ad: "Bild: Verfügbarkeit",
      cerceve: "ekran",
      alt: "Tabelle der Verfügbarkeit: pro Zeile eine Lehrkraft, pro Spalte ein Tag. Bei Ayşe Uçar ist der Dienstag gesperrt, bei Elif Avcı der Mittwoch.",
      altyazi: "Welche Lehrkraft an welchem Tag nicht kann, in einer Tabelle.",
      buyukAlt:
        "Tabelle der Verfügbarkeit: sechs Tage von 13 Lehrkräften. Bei Murat Ünal sind Samstag und Sonntag gesperrt, Filiz Esen kommt am Mittwoch nur vormittags.",
    },
    kurallar: {
      ad: "Bild: Regeln",
      cerceve: "ekran",
      alt: "Die Regeln: Eingeschaltet ist die Regel, dass eine Lehrkraft höchstens 5 Stunden hintereinander hat. Von aus, wenn möglich und Pflicht ist Pflicht gewählt.",
      altyazi:
        "Sie stellen eine Regel auf „Aus“ (nicht verwendet), „Wenn möglich“ oder, bei den meisten, „Pflicht“; auch die Zahl wählen Sie.",
      buyukAlt:
        "Rechts neben dem Stundenplan der Bereich mit den Regeln: Jede Regel ist ein Satz; die eingeschaltete ist auf Pflicht gestellt.",
    },
    sigmayinca: {
      ad: "Bild: Stunde passt nicht",
      cerceve: "ekran",
      alt: "Der Bereich für Stunden, die nicht passen: 167 von 171 Stunden sind verteilt, 4 nicht. Darunter der Grund, der Vorschlag, dass Murat Ünal am Donnerstag 4 Stunden mehr kommt, und eine Schaltfläche zum Ausprobieren.",
      altyazi:
        "Grund und Vorschläge, die Çizelge für eine Stunde gefunden hat, die nicht passt, stehen beieinander. MÜ: Murat Ünal.",
      buyukAlt:
        "Der Bereich für Stunden, die nicht passen: der Grund und drei geprüfte Auswege, darunter der Wochenstundenplan und die 4 nicht verteilten Stunden.",
    },
    bugun: {
      ad: "Bild: Heute",
      cerceve: "ekran",
      alt: "Liste der offenen Stunden: Sevgi Işık übernimmt die 3., 4. und 5. Stunde von Hasan Kaya, der fehlt, Nuray Eren die 6. Stunde. Unter jedem Namen steht, ob das Fach dasselbe ist.",
      altyazi: "Der Bereich „Heute“: wer welche Stunde der fehlenden Lehrkraft übernimmt.",
      buyukAlt:
        "Die Ansicht für heute: links Hasan Kaya als fehlend markiert, rechts die Lehrkräfte, die seine vier Stunden übernehmen.",
    },
    "bugun-gonder": {
      ad: "Bild: Tagesliste",
      cerceve: "ekran",
      alt: "Das Fenster zum Senden der Liste: Zeilen wie Sevgi Işık statt Hasan Kaya und Schaltflächen zum Drucken, für E-Mail und zum Kopieren für WhatsApp.",
      altyazi: "Sie kopieren die Tagesliste für WhatsApp, senden sie per E-Mail oder drucken sie.",
      buyukAlt:
        "Das Fenster zum Senden der Liste über der Ansicht für heute: die Liste der vier Stunden und die Schaltflächen zum Senden.",
    },
    "kagit-ogretmen": {
      ad: "Bild: Plan einer Lehrkraft",
      cerceve: "kagit",
      alt: "Der Wochenstundenplan von Ayşe Uçar: am Mittwoch von 10:00 bis 11:40 eine Klasse in Raum 101, von 11:50 bis 13:30 eine andere in Raum 102.",
      altyazi: "Das Blatt für die Lehrkraft: Tag, Uhrzeit, Klasse und Raum.",
      buyukAlt:
        "Das ganze Wochenblatt von Ayşe Uçar; die Fußnote bittet darum, 10 Minuten vor der Stunde im Raum zu sein.",
    },
    "kagit-sinif": {
      ad: "Bild: Plan einer Klasse",
      cerceve: "kagit",
      alt: "Der Plan einer Klasse: von 10:00 bis 11:40 am Dienstag Türkisch, am Mittwoch Mathematik, am Donnerstag Physik. Unter den Fächern stehen die Kürzel der Lehrkräfte.",
      altyazi: "Der Wochenstundenplan für die Klassentür.",
      buyukAlt: "Das ganze Wochenblatt einer Klasse; unten stehen die vollen Namen der Lehrkräfte.",
    },
    carsaf: {
      ad: "Bild: Aushang",
      cerceve: "kagit",
      alt: "Das Blatt mit allen Klassen: in den Zeilen Klassen, in den Spalten Tage und Stunden. Am Dienstag hat die erste Klasse Türkisch, Geschichte, Physik und Chemie, jeweils mit dem Kürzel der Lehrkraft.",
      altyazi: "Die Woche aller Klassen auf einer Seite.",
      buyukAlt:
        "Der Wochenstundenplan aller Klassen: die Stunden von sieben Klassen von Dienstag bis Sonntag auf einer Seite.",
    },
    "kagit-telefon": {
      ad: "Bild: PDF am Smartphone",
      cerceve: "kagit",
      alt: "Der Wochenstundenplan von Ayşe Uçar am Smartphone: am Mittwoch von 10:00 bis 11:40 eine Klasse in Raum 101, von 11:50 bis 13:30 eine andere in Raum 102, danach eine Übungsstunde.",
      altyazi: "Das PDF, das die Lehrkraft am Smartphone liest.",
      buyukAlt:
        "Der Wochenstundenplan von Ayşe Uçar für das Smartphone: die Tage untereinander, bei jeder Stunde Uhrzeit, Klasse und Raum.",
    },
    "ilk-acilis": {
      ad: "Bild: Erstes Öffnen",
      cerceve: "ekran",
      alt: "Der erste Bildschirm der Einrichtung: Beginn aus dem Kopf oder vom Papier oder mit einer Liste auf dem Computer. Darunter fünf Schritte und eine Schaltfläche für die Beispielschule.",
      altyazi: "Beim ersten Öffnen: eigene Daten eingeben oder die Beispielschule ansehen.",
      buyukAlt:
        "Der erste Bildschirm der Einrichtung: zwei Möglichkeiten nebeneinander, darüber ein Beispielplan. Unten fünf Schritte und eine Schaltfläche für die Beispielschule.",
    },
    "sihirbaz-ogretmen": {
      ad: "Bild: Lehrkräfte eingeben",
      cerceve: "ekran",
      alt: "Der Schritt für die Lehrkräfte: Im Namensfeld steht Kemal Acar, darunter Schaltflächen für Fächer wie Mathematik, Geometrie und Physik.",
      altyazi: "Namen eingeben, Fach anklicken: Die Lehrkraft steht in der Liste.",
      buyukAlt:
        "Der Schritt für die Lehrkräfte: 3 sind eingetragen, Ayşe Uçar, Hasan Kaya und Murat Ünal, bei allen steht, dass sie jeden Tag kommen.",
    },
  },
};
