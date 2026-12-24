// Almanca Yardım: "Kurulum ve tarayıcı" ve "Listeyi girmek" (tr/cizelge/yardim-kurulum.ts). `ara` sözleri bu dilin
// gündelik sözleridir, çeviri değildir.
import { surumeGore } from "../../tr/cizelge/surum-sozu";
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";

const indirme = surumeGore(
  "Für Windows und Linux können Sie es auch herunterladen.",
  "Die Installationsdateien für Windows und Linux sind noch nicht verfügbar.",
);

export const kurulumVeTarayici: YardimBolumu = {
  kimlik: "baslarken",
  baslik: "Installation und Browser",
  sorular: [
    {
      kimlik: "kurulum",
      soru: "Muss ich etwas installieren?",
      yanit: [
        `Nein. Çizelge öffnet sich in Ihrem Browser (dem Programm für Websites, etwa Chrome oder Edge). ${indirme}`,
      ],
      baglanti: { ad: "Im Browser oder installiert?", yol: "cizelge/indir/#hangisi" },
      ara: "herunterladen download einrichten",
    },
    {
      kimlik: "hesap",
      soru: "Brauche ich ein Konto?",
      yanit: [
        "Nein. Klicken Sie auf „Im Browser öffnen“ und beginnen Sie. Passwort und Zahlungskarte brauchen Sie nicht.",
      ],
      ara: "registrieren anmelden login benutzerkonto",
    },
    {
      kimlik: "tarayici",
      soru: "In welchen Browsern läuft es?",
      yanit: [
        "Wir empfehlen Chrome oder Edge; nur dort lässt sich ein Sicherungsordner wählen. ASDers Çizelge öffnet sich auch in Firefox und Safari, bei Tests mit der Technik von Safari funktionierte aber manches nicht. Speichern Sie dort selbst in eine Datei. Öffnen Sie Çizelge 7 Tage lang nicht, kann Safari Ihren Stundenplan löschen.",
      ],
    },
    {
      kimlik: "mac",
      soru: "Läuft es auf dem Mac?",
      yanit: [
        "Ja, im Browser. Eine Installationsdatei für Mac gibt es nicht; wir empfehlen Chrome oder Edge. In Safari öffnet es sich auch, bei unseren Tests funktionierte aber manches nicht.",
      ],
      baglanti: { ad: "Wenn Sie einen Mac nutzen", yol: "cizelge/indir/#mac" },
      ara: "mac macbook imac apple computer safari",
    },
    {
      kimlik: "telefon",
      soru: "Läuft es auf dem Smartphone?",
      yanit: [
        "Im Browser des Smartphones öffnet es sich, ist aber nicht für kleine Bildschirme gemacht; eine eigene App gibt es nicht. Den Stundenplan erstellen Sie am Computer. Lehrkräfte öffnen ihren Plan am Smartphone als PDF.",
      ],
      ara: "handy telefon iphone android mobil app",
    },
    {
      kimlik: "tablet",
      soru: "Läuft es auf dem Tablet?",
      yanit: [
        "Çizelge ist für den Computerbildschirm gemacht; auf schmalen Bildschirmen sehen Sie nur einen Teil der Woche. Stunden lassen sich per Berührung verschieben, auf einem echten iPad haben wir das aber nicht getestet. Wir empfehlen den Computer: Senden Sie sich den Link und öffnen Sie ihn dort.",
      ],
      baglanti: { ad: "Am Smartphone oder Tablet", yol: "cizelge/indir/#telefon" },
      ara: "tablet ipad android touchscreen",
    },
    {
      kimlik: "ogretmenim",
      soru: "Ich bin Lehrkraft. Muss ich etwas installieren?",
      yanit: [
        "Nein. Ihre Einrichtung gibt Ihnen Ihren Plan auf Papier oder als PDF, das Sie am Smartphone öffnen. Konto und Lizenz brauchen Sie nicht. Teilen Sie mit, wann Sie nicht können, auch die Stunden, die Sie anderswo unterrichten.",
      ],
      ara: "lehrer lehrerin",
    },
    {
      kimlik: "gozum-zayif",
      soru: "Ich sehe schlecht. Kann ich es nutzen?",
      yanit: [
        "Die Schrift in Çizelge lässt sich auf bis zu 150 % vergrößern; dazu gibt es „Hoher Kontrast“ und „Dunkel“. Das installierte Çizelge braucht bei 100 % Windows-Skalierung mindestens 1024 × 640 Bildpunkte.",
        "Eine Windows-Skalierung ab 150 % haben wir noch nicht getestet; sehen Sie es sich zuerst im Browser an.",
      ],
      baglanti: { ad: "Tasten und Darstellung", yol: "cizelge/ozellikler/#klavye" },
      ara: "brille zoom vergrößern kleine schrift zu klein größer schwer lesbar sehbehinderung",
    },
    {
      kimlik: "windows-uyarisi",
      soru: "Windows meldet „Der Computer wurde durch Windows geschützt“. Was tun?",
      yanit: [
        `${surumeGore(
          "Stammt die Datei von unserer Seite „Herunterladen“",
          "Die Installationsdateien sind noch nicht verfügbar. Später gilt: Stammt die Datei von unserer Seite „Herunterladen“",
        )}, klicken Sie auf „Weitere Informationen“, dann auf „Trotzdem ausführen“. Windows warnt, weil unsere Datei noch keine Signatur (Herstellernachweis) hat, die Windows kennt. Sind Sie unsicher, installieren Sie nichts und öffnen Sie Çizelge im Browser.`,
      ],
      baglanti: { ad: "Unter Windows installieren", yol: "cizelge/indir/#windows" },
      ara: "virus schädlich sicher sicherheit warnung smartscreen",
    },
    {
      kimlik: "mozaik",
      soru: "Warum heißt die Datei Mozaik?",
      yanit: [
        `Mozaik ist der frühere Name von Çizelge. Er steht in den Namen der Dateien${surumeGore("", ", die Sie herunterladen werden,")} und am Ende des Namens der Lizenzdatei (.mozaik-lisans). Das Programm selbst heißt ASDers Çizelge; die Symbole auf dem Desktop und im Startmenü heißen vorerst noch Mozaik.`,
      ],
    },
  ],
};

export const listeyiGirmek: YardimBolumu = {
  kimlik: "liste",
  baslik: "Listen eingeben",
  sorular: [
    {
      kimlik: "gecis",
      soru: "Ich wechsle von einem anderen Programm oder Excel. Kann ich Daten übernehmen?",
      yanit: [
        "Ihre Listen ja, einen fertigen Stundenplan nicht. ASDers Çizelge liest Lehrkräfte, Klassen, Unterricht und nicht verfügbare Tage aus einer Excel-Datei. Exportieren Sie die Listen aus dem anderen Programm nach Excel oder füllen Sie unsere Excel-Vorlage aus. Regeln geben Sie neu ein, dann erstellen Sie den Stundenplan.",
      ],
      baglanti: { ad: "Aus Excel übernehmen", yol: "cizelge/ozellikler/#excel" },
      ara: "import importieren umsteigen wechsel tabelle",
    },
    {
      kimlik: "donem-ortasi",
      soru: "Ich steige mitten im Halbjahr um. Die heutigen Zeiten sollen bleiben.",
      yanit: [
        "Ein fertiger Stundenplan lässt sich nicht aus einer Datei übernehmen. Geben Sie Ihre Listen ein und legen Sie die Stunden von Hand auf die heutigen Zeiten. So gelegte Stunden sind angeheftet; „Rest einplanen“ verschiebt sie nicht.",
      ],
    },
    {
      kimlik: "excel",
      soru: "Meine Excel-Datei wird nicht übernommen. Was tun?",
      yanit: [
        "Gelesen werden .xlsx, .xlsm, .xls, .ods, .csv und .tsv, bis 5 MB und 5000 Zeilen, ohne Passwort. Erkennt Çizelge eine Spalte nicht, fragt es Sie. Klappt es trotzdem nicht, klicken Sie unter „Lehrkräfte“ auf „Aus Excel übernehmen“, laden die Vorlage herunter, fügen Ihre Liste ein und wählen diese Datei.",
      ],
      ara: "import fehler csv tabelle",
    },
    {
      kimlik: "e-okul",
      soru: "Verbindet es sich mit anderen Schulprogrammen?",
      yanit: [
        "Nein, es holt keine Daten aus anderen Systemen und sendet keine dorthin. Das gilt auch für e-Okul, das staatliche Schulverwaltungssystem der Türkei. Ihre Listen übernehmen Sie aus Excel oder geben sie ein.",
      ],
      ara: "schnittstelle verbindung schulverwaltung e-okul",
    },
    {
      kimlik: "gelemedigi-saat",
      soru: "Wie trage ich ein, wann eine Lehrkraft nicht kann?",
      yanit: [
        "Klicken Sie unter „Lehrkräfte“ in der Tabelle „Verfügbarkeit“ auf den Tag. Sperren Sie dann den ganzen Tag oder nur einzelne Stunden. Dorthin legt Çizelge keinen Unterricht.",
      ],
      baglanti: { ad: "Die Tabelle „Verfügbarkeit“", yol: "cizelge/ozellikler/#musaitlik" },
      ara: "freier tag nicht verfügbar teilzeit gesperrt sperren abwesend",
    },
    {
      kimlik: "ogretmen-ekleme",
      soru: "Wie füge ich eine Lehrkraft hinzu?",
      yanit: [
        "Klicken Sie unter „Lehrkräfte“ auf „Neue Lehrkraft“, geben Sie den Namen ein und klicken Sie auf „Hinzufügen“. Steht Ihre Liste in Excel, holt „Aus Excel übernehmen“ alle auf einmal.",
      ],
      ara: "lehrer hinzufügen neuer lehrer anlegen eintragen",
    },
    {
      kimlik: "ders-saati",
      soru: "Wie ändere ich die Unterrichtszeiten?",
      yanit: [
        "Unter „Schule“ geben Sie den Beginn der ersten Stunde, die Zahl der Stunden, ihre Länge und die Pausen ein. Jeder Tag kann eigene Zeiten haben.",
      ],
      baglanti: { ad: "Tage, Stunden, Ferien", yol: "cizelge/ozellikler/#okul" },
      ara: "uhrzeit klingelzeiten beginn stundenlänge dauer",
    },
    {
      kimlik: "teneffus",
      soru: "Wie stelle ich Pausen und Mittagspause ein?",
      yanit: [
        "Unter „Schule“ geben Sie ein, wie viele Minuten eine Pause dauert. Dort wählen Sie auch, nach welcher Stunde die Mittagspause kommt und wie lang sie ist.",
      ],
      baglanti: { ad: "Tage, Stunden, Ferien", yol: "cizelge/ozellikler/#okul" },
      ara: "pause mittagspause große pause essen",
    },
    {
      kimlik: "blok-ders",
      soru: "Wie lege ich Doppelstunden an (zwei oder drei am Stück)?",
      yanit: [
        "Beim Eingeben wählen Sie, wie sich der Unterricht auf die Woche verteilt; 5 Wochenstunden lassen sich als 2+2+1 aufteilen. Zwei oder drei Stunden am Stück liegen am selben Tag.",
      ],
      ara: "doppelstunde doppelstunden block blockunterricht verteilung",
    },
    {
      kimlik: "ortak-yerler",
      soru: "Wie lege ich gemeinsame Räume wie Labor oder Sporthalle an?",
      yanit: [
        "Fügen Sie den Ort unter „Schule“ bei „Räume“ hinzu und wählen Sie die „Art“. Wählen Sie diese Art oder den Raum dann unter „Fächer“ bei „Wo“, für einzelnen Unterricht im Fenster „Stunde bearbeiten“. Çizelge legt nie zwei Stunden zur selben Zeit in einen Raum; reicht der Platz nicht, meldet Çizelge das.",
      ],
      baglanti: { ad: "Räume und Unterrichtsort", yol: "cizelge/ozellikler/#derslik" },
      ara: "labor raum räume klassenzimmer turnhalle sporthalle computerraum werkstatt klavierraum",
    },
  ],
};
