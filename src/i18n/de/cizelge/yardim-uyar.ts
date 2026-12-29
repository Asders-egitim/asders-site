// Almanca Yardım: "ASDers Çizelge kurumuma uyar mı?" (tr/cizelge/yardim-uyar.ts).
import type { YardimBolumu } from "../../tr/cizelge/yardim-tip";
import { dahaSonra, isiDegil, okulKapsami, siradaOlan, sozYok, uygunDegil } from "./yapmaz";

const MUSAITLIK = { ad: "Gesperrte Zeiten", yol: "cizelge/ozellikler/#musaitlik" };

export const uyarMi: YardimBolumu = {
  kimlik: "uyar-mi",
  baslik: "Passt ASDers Çizelge zu uns?",
  giris: `Es passt zu Nachhilfeinstituten und Lernzentren mit festem wöchentlichem Klassenunterricht. ${okulKapsami} Unterricht am Wochenende und Lehrkräfte, die auch anderswo arbeiten, sind kein Problem.`,
  uymaz: { baslik: "Wenn Sie eines davon brauchen, passt es nicht", maddeler: uygunDegil },
  sorular: [
    {
      kimlik: "okul",
      soru: "Kann eine Schule es nutzen?",
      acik: true,
      yanit: [
        "Ja, wenn Sie keine Wahlfächer und geteilten Klassen brauchen. Die Unterrichtstage wählen Sie. Für „Gymnasium“ und „Mittelschule“ gibt es fertige Zeiten, wie sie in der Türkei üblich sind. Tragen Sie Aufsichtsorte ein, verteilt es auch die Aufsichten.",
        "Klassen zusammenlegen oder Unterricht mit zwei Lehrkräften geht nicht. Hängt Ihre Woche davon ab, passt es nicht zu Ihnen.",
      ],
    },
    {
      kimlik: "neyi-yapmaz",
      soru: "Was macht ASDers Çizelge nicht?",
      yanit: ["Für geteilte Klassen, Wahlfächer oder Zusammenarbeit passt es heute nicht."],
      obekler: [
        {
          baslik: "Geplant",
          maddeler: siradaOlan,
          baglanti: { ad: "Was kommt als Nächstes?", yol: "cizelge/#sirada" },
        },
        { baslik: "Noch später", maddeler: dahaSonra },
        { baslik: "Çizelge macht nur Stundenpläne", maddeler: isiDegil },
      ],
      son: sozYok,
    },
    {
      kimlik: "karma",
      soru: "Wir bieten Klassen, Einzelunterricht und Workshops an.",
      yanit: [
        "Zu Ihrem Klassenunterricht passt es. Für Einzelunterricht gibt es keinen eigenen Bereich. Ein Workshop in einem Raum zu festen Zeiten wird wie eine Klasse eingetragen. Testen Sie es 7 Tage mit Ihren Klassen; zum Einzelunterricht schreiben Sie uns, dann sehen wir es uns gemeinsam an.",
      ],
      baglanti: { ad: "Schreiben Sie uns", yol: "iletisim/?konu=baska" },
      ara: "gemischt gruppenunterricht einzelunterricht privatunterricht kunst musik",
    },
    {
      kimlik: "iki-sube",
      soru: "Wir haben zwei Standorte. Passt es?",
      yanit: [
        "Ja, wenn jeder Standort seinen Stundenplan am eigenen Computer macht. Nein, wenn Sie alles zentral verwalten möchten: Gemeinsamer Bildschirm, Berichte, Konten und Rechte fehlen.",
        "Überschneidungen einer Lehrkraft, die an beiden arbeitet, erkennt es nicht; diese Stunden sperren Sie in jedem Stundenplan selbst.",
      ],
      baglanti: { ad: "Mehrere Standorte?", yol: "cizelge/lisans/#subeler" },
      ara: "zwei standorte filialen zweigstelle",
    },
    {
      kimlik: "buyuk-okul",
      soru: "Ich habe eine große Schule. Reicht ASDers Çizelge?",
      yanit: [
        "Brauchen Sie Wahlfächer oder geteilte Klassen, passt es nicht zu Ihnen. Sonst testen Sie es mit Ihren Listen; von 120 Beispielschulen mit 5 bis 50 Klassen wurden 108 vollständig verplant.",
      ],
      ara: "große schule gymnasium",
    },
    {
      kimlik: "kucuk-kurum",
      soru: "Wir sind klein. Ist es zu viel für uns?",
      yanit: [
        "Auch ein Lernzentrum mit 5 Lehrkräften kann es nutzen. Mit wenigen Lehrkräften sind Ihre Listen kurz; Regeln und Räume dürfen leer bleiben. Ob es Ihnen nützt, sehen Sie in den 7 Testtagen mit Ihren eigenen Listen.",
      ],
      ara: "kleine einrichtung wenige lehrkräfte",
    },
    {
      kimlik: "etut",
      soru: "Wir sind ein Lernzentrum. Passt es?",
      yanit: [
        "Für Ihren Klassenunterricht ja; für einzelne Betreuungstermine nein. Çizelge verteilt festen wöchentlichen Klassenunterricht. In freie Stunden der Lehrkräfte tragen Sie Lernzeit oder Fragestunde ein.",
      ],
      ara: "hausaufgabenbetreuung lernbetreuung",
    },
    {
      kimlik: "birebir",
      soru: "Wir geben Einzelunterricht. Passt es?",
      yanit: [
        "Çizelge ist für Klassenunterricht gemacht; für Einzelunterricht gibt es keinen eigenen Bereich, und einmalige Nachholstunden an einem anderen Tag trägt es nicht ein.",
      ],
      baglanti: { ad: "Wenn Sie auch Klassen unterrichten", yol: "cizelge/yardim/#karma" },
      ara: "nachhilfe einzeln privatstunden",
    },
    {
      kimlik: "tek-basina",
      soru: "Ich gebe allein Privatunterricht. Passt es?",
      yanit: [
        "Çizelge ist für Einrichtungen gemacht. Unterrichten Sie allein, fehlen Ihnen Übersichten für Schülerinnen und Schüler, Gebühren und Nachholstunden.",
        "Eine Lizenz wird auf eine Einrichtung ausgestellt. Haben Sie keine, schreiben Sie uns; dann sehen wir es uns gemeinsam an.",
      ],
      ara: "privatlehrer nachhilfelehrer selbstständig",
    },
    {
      kimlik: "muzik-resim",
      soru: "Wir sind eine Musik- oder Kunstschule. Passt es?",
      yanit: [
        "Ein Workshop in einem Raum zu festen Zeiten wird wie eine Klasse eingetragen. Fehlt Ihr Fach in der Liste, tragen Sie es mit „Fach hinzufügen“ ein.",
        "Findet Unterricht in einem bestimmten Raum statt, etwa im Klavierraum, wählen Sie diesen als Ort. Ein Unterricht kann nicht zwei Räume zugleich nutzen.",
      ],
      ara: "malen atelier musikschule klavier tanz",
    },
    {
      kimlik: "aksam-hafta-sonu",
      soru: "Wir unterrichten abends und am Wochenende. Passt es?",
      yanit: [
        "Ja. Tage und Uhrzeiten geben Sie selbst ein; Abendstunden gehen auch, und das Wochenende kann eigene Zeiten haben.",
        "Sind die Schülerinnen und Schüler tagsüber in der Schule, klicken Sie unter „Klassen“ auf die Klasse, dann auf „Verfügbarkeit ändern“, und sperren Sie diese Stunden; dort liegt kein Unterricht.",
      ],
      baglanti: MUSAITLIK,
      ara: "abendkurs abends samstag sonntag nach der schule",
    },
    {
      kimlik: "dil-kursu",
      soru: "Wir sind eine Sprachschule. Passt es?",
      yanit: [
        "Çizelge plant Ihre Abend- und Wochenendkurse, auch mit Lehrkräften, die anderswo arbeiten. Eine eigene Stundenlänge je Klasse geht nicht; die Länge ändern Sie nur von Tag zu Tag.",
      ],
      ara: "teilzeit abendgruppe englisch deutschkurs sprachkurs wochenende",
    },
    {
      kimlik: "halk-egitim",
      soru: "Wir sind eine kommunale Einrichtung der Erwachsenenbildung. Passt es?",
      yanit: [
        "Ja, für Kurse zu festen Wochenzeiten, auch abends. Jede Gruppe ist in Çizelge eine Klasse. Braucht ein Kurs eine Werkstatt, ordnen Sie ihm diese zu. Wechselt die Kursleitung, übergeben Sie den Unterricht.",
        "Nein, wenn Sie Klassen zusammenlegen oder teilen müssen. Wege zwischen Gebäuden zählen nicht mit. Fragen zu Beschaffung und Rechnung senden Sie uns.",
      ],
      baglanti: { ad: "Lizenz anfragen", yol: "cizelge/lisans/#yaz" },
      ara: "volkshochschule vhs stadt gemeinde beschaffung rechnung kursleiter abend",
    },
    {
      kimlik: "yurt-disi",
      soru: "Kann man es außerhalb der Türkei nutzen?",
      yanit: [
        "Ja. Çizelge läuft auf Türkisch, Englisch, Deutsch, Spanisch und Französisch und druckt in dieser Sprache. Die Unterrichtstage wählen Sie. Die fertige Feiertagsliste gilt nur für die Türkei und erscheint nur auf Türkisch; andere freie Tage geben Sie von Hand ein.",
      ],
      ara: "ausland land international sprache deutsch österreich schweiz",
    },
    {
      kimlik: "kac-ogretmen",
      soru: "Für wie viele Lehrkräfte reicht es?",
      yanit: [
        "Eine feste Grenze hat Çizelge nicht. Ein Beispiel (Çizelge 5.0) hatte 40 Lehrkräfte, 24 Klassen und 864 Unterrichtsstunden; alle wurden verteilt. Von 120 Beispielschulen mit 5 bis 50 Klassen wurden 108 vollständig verplant. Ist Ihre Einrichtung groß, testen Sie zuerst Ihre eigenen Listen.",
      ],
      ara: "wie viele lehrer klassen grenze maximum",
    },
  ],
};
