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
      alt: "Die Verfügbarkeitstabelle von Filiz Esen: je Zeile ein Tag, je Spalte eine Stunde. Dienstag und Donnerstag sind ganz gesperrt.",
      altyazi: "Tage und Stunden, an denen eine Lehrkraft nicht kann, in einer Tabelle.",
      buyukAlt:
        "Der Bildschirm der Lehrkräfte: links die Liste, in der Mitte die Woche von Filiz Esen, rechts Angaben und Regeln.",
    },
    kurallar: {
      ad: "Bild: Regeln",
      cerceve: "ekran",
      alt: "Die Regeln: Die Regel für Stunden einer Lehrkraft am Stück ist geöffnet und steht auf 5. Von drei Einstellungen ist verbindlich gewählt.",
      altyazi:
        "Sie stellen eine Regel auf „Aus“ (nicht verwendet), „Wenn möglich“ oder, bei den meisten, „Pflicht“; auch die Zahl wählen Sie.",
      buyukAlt:
        "Rechts auf dem Stundenplanbildschirm die Regeln: jede mit Namen, Zustand und Zahl; eine steht auf verbindlich.",
    },
    sigmayinca: {
      ad: "Bild: Stunde passt nicht",
      cerceve: "ekran",
      alt: "Der Kasten für nicht untergebrachte Stunden: 167 von 171 Stunden sind verteilt, 4 nicht. Darunter Grund, Schaltfläche zur Regel und Auswege.",
      altyazi:
        "Grund und Vorschläge, die Çizelge für eine Stunde gefunden hat, die nicht passt, stehen beieinander. MÜ: Murat Ünal.",
      buyukAlt:
        "Der Kasten für nicht untergebrachte Stunden: Grund und geprüfte Auswege, darunter Wochenstundenplan und die 4 offenen Stunden.",
    },
    bugun: {
      ad: "Bild: Heute",
      cerceve: "ekran",
      alt: "Hasan Kaya fehlt: Seine vier Stunden sind offen, in den Kästchen stehen Vorschläge. Oben die Schaltfläche, um sie zu bestätigen.",
      altyazi:
        "Unter „Heute“ werden offene Stunden mit Vorschlägen gefüllt und erst nach Ihrer Bestätigung eingetragen.",
      buyukAlt:
        "Der Bildschirm für heute: links Hasan Kaya angehakt, in der Mitte offene Stunden und Vorschläge, rechts wer Bescheid bekommt.",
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
      buyukAlt: "Das ganze Wochenblatt von Ayşe Uçar: Tage in den Zeilen, Stunden in den Spalten.",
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
      alt: "Der erste Bildschirm: Er fragt nach dem Namen der Schule, bietet Schule, Kurs oder Nachhilfeschule und die Beispielschule an.",
      altyazi:
        "Beim ersten Öffnen beginnen Sie mit dem Namen Ihrer Einrichtung oder sehen die Beispielschule an.",
      buyukAlt:
        "Der erste Einrichtungsbildschirm: oben die Schrittnamen, in der Mitte Art und Name der Einrichtung, unten die Startschaltfläche.",
    },
    "sihirbaz-ogretmen": {
      ad: "Bild: Lehrkräfte eingeben",
      cerceve: "ekran",
      alt: "Der Schritt, wer was unterrichtet: Ayşe Uçar steht bei Mathematik, Kemal Acar bei Geometrie, Murat Ünal bei Physik.",
      altyazi:
        "Schreiben Sie den Namen der Lehrkraft in die Zeile des Fachs und drücken Sie Enter.",
      buyukAlt:
        "Der Einrichtungsschritt für Lehrkräfte: je Fach eine Zeile mit dem Namen der Lehrkraft.",
    },
  },
};
