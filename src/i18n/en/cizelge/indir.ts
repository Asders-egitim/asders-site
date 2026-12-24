// İngilizce İndir sayfası (tr/cizelge/indir.ts). Windows ve tarayıcı düğmeleri o sistemlerin İngilizce sözleridir.
import { cizelge } from "../../../lib/site";
import { siradakiSurum, yayinda } from "../../../veri/surum";
import type { UrunSozleri } from "../../tr/cizelge";
import { surumeGore } from "../../tr/cizelge/surum-sozu";

const uygulamaAlani = new URL(cizelge.uygulama).host;
/** Yedek klasörünün adı her dilde aynıdır (uygulama çevirmez). */
const KLASOR = "the “Ders Programı” folder in “Documents”";

export const indir: UrunSozleri["indir"] = {
  seoBaslik: "Download",
  seoAciklama: yayinda()
    ? "Open ASDers Çizelge in a browser without installing it, or install it on Windows or Linux. Also here: the Windows warning, Mac, backups and updates."
    : `Open ASDers Çizelge in a browser without installing it; the Windows and Linux files come with version ${siradakiSurum}. Also: Mac, backups and updates.`,
  baslik: "Download",
  giris: surumeGore(
    "If you are not sure, do not download; open it in a browser. You can install it later if you like.",
    "Open Çizelge in a browser; you do not need to install anything.",
  ),
  surum: "Version",
  bekliyor:
    "The version you install on a computer comes with {surum}; for now, open Çizelge in a browser on your computer. The installation notes on this page are for that version.",
  son: { baslik: "Stuck?", dugme: "See Help" },
  cihaz: {
    mac: "You are on a Mac: there is no installation file for Mac on this page; open Çizelge in a browser.",
    telefon:
      "You are on a phone or tablet: Çizelge is made for a computer screen. Send yourself the link and open it on your computer.",
  },
  hangisi: {
    baslik: "Browser or Windows installation?",
    giris: "A browser is the app you use to visit websites, such as Chrome or Edge.",
    sutunlar: ["In a browser", "Installed"],
    satirlar: [
      ["Installation", "None", "You download a file and install it"],
      [
        "Internet",
        "Needed the first time you open it, not after that",
        "Not needed while you work",
      ],
      ["Where your timetable is kept", "Inside that browser", "On your computer"],
      [
        "Backup",
        "You save it to a file. In Chrome and Edge you can also choose a backup folder; if the browser asks for permission, press “Allow”",
        `Written automatically to ${KLASOR}`,
      ],
      ["Suggestions for lessons that do not fit", "Yes", "Yes, and the search is faster"],
      [
        "New version",
        "When it says “A new version is ready”, press “Reload”",
        "Press “Check for updates”, then download and install the new version",
      ],
    ],
    not: "Çizelge in a browser and Çizelge installed on a computer do not see each other’s timetables. To switch, open the “File” menu, press “Take to another computer…” (this is also the backup button) and save a file. In the other one, press “Open from file…”. You do the same when both are on one computer.",
    kurulu: `Installed on a computer, Çizelge opens without the internet and writes a backup to a folder by itself.${surumeGore(" Choose this if you might forget to make backups.", "")}`,
    ilkKez: "First time? Start step by step",
  },
  windows: {
    baslik: "Installing on Windows",
    once: "Windows may show a warning during installation, because our file does not yet have a signature that Windows recognises. A signature confirms who made a file. If the warning appears, press “More info” and then “Run anyway”.",
    anlatim:
      "Installation is a single file: “Mozaik-Kurulum.exe”. It does not ask for an administrator password; the installation window is in Turkish only.",
    adimlar: [
      "Press “Download for Windows”. The file comes from our account on GitHub, where we keep our files (github.com/AlparslanSemiz/Mozaik).",
      "Double-click the “Mozaik-Kurulum.exe” file you downloaded.",
      "Follow the steps on the screen.",
    ],
    eskiAd:
      "The file names say “Mozaik” because that is the old name of Çizelge. For now, the icons on the desktop and in the Start menu carry this name too, and the licence file name ends in .mozaik-lisans.",
    zararliSoru: "Is this file harmful?",
    zararliCevap:
      "We make the file ourselves, and it comes from our GitHub account (github.com/AlparslanSemiz/Mozaik). If you are uneasy about it, do not install it; open Çizelge in a browser.",
    zararliDugme: "If you do install it, download it only from the link on this page.",
    ozet: "You can check that the file you downloaded has not been changed: the SHA-256 hash (the file’s fingerprint) of each file is in the “For IT staff” section.",
    ozetBekliyor:
      "When the version is released, the SHA-256 hash of each file will be in the “For IT staff” section. This fingerprint shows that the file has not been changed.",
    kurumPc: "If your work computer does not allow installations, use Çizelge in a browser.",
  },
  mac: {
    baslik: "If you use a Mac",
    metin:
      "There is no installation file for Mac on this page; open Çizelge in a browser. We recommend Chrome or Edge.",
    safari:
      "It opens in Safari, but some things did not work when we tested with Safari’s engine. If you do not visit for 7 days, Safari may delete your timetable; it does not let you choose a backup folder either. If you still use Safari, save to a file each time you finish working.",
  },
  telefon: {
    baslik: "If you are on a phone or tablet",
    metin:
      "We have no phone app. Çizelge is made for a computer screen; send yourself the link and open it on your computer. On a tablet you can move lessons by touch, but we have not tested it on a real iPad.",
  },
  baska: {
    baslik: "Linux and files that need no installation",
    giris: "Most people do not need these. Open them if you have a reason to.",
  },
  kurmadan: {
    baslik: "Windows file that runs without installing",
    metin:
      "“Mozaik.exe” needs no installation; double-click it and ASDers Çizelge opens. The same Windows warning may appear. This file also writes its backup to the “Ders Programı” folder in “Documents”. It does not search for suggestions as fast as the installed Çizelge. If it does not open, use the installation file. Copying “Mozaik.exe” to another computer does not move your timetable.",
    dugme: "Download the file that needs no installation",
  },
  tekDosya: {
    baslik: "The “Mozaik.html” file",
    metin:
      "“Mozaik.html” is a single file that stays on your computer; double-click it and Çizelge opens in your browser. You do not need the internet to open it or to work.",
    uyari:
      "Your timetable is not written into this file; it is kept inside the browser you opened the file in. If you copy the file to a USB stick and open it on another computer, your timetable will not be there. To move it, open the “File” menu, press “Take to another computer…” and prepare a separate file.",
    dugme: "Download the “Mozaik.html” file",
  },
  linux: {
    baslik: "If you use Linux",
    metin: "On Linux, Çizelge runs from a single file, without installation.",
    adim: "Download the file, allow it to run in the file’s properties, then double-click it.",
    ayrintiBaslik: "Technical details",
    ayrinti:
      "The file is an AppImage; it needs a 64-bit Intel or AMD processor and glibc 2.35 or newer. There is no .deb package. If a double-click does not open it, a FUSE package may be missing: install libfuse2t64 on Ubuntu 24.04, libfuse2 on Ubuntu 22.04 and Debian, or fuse-libs on Fedora.",
  },
  gerekenler: {
    baslik: "Is my computer good enough?",
    maddeler: [
      "In a browser: an up-to-date Chrome or Edge. It also opens in Firefox, but you cannot choose a backup folder there.",
      "Installed: at 100% Windows scaling, the screen resolution (the number of dots on the screen) must be at least 1024 × 640.",
      "We cannot yet say which older versions of Windows it runs on. If your computer is old, open Çizelge in a browser first; if it works there, you do not need to install it.",
    ],
  },
  yedek: {
    baslik: "Where are my timetable and its backup?",
    sutunlar: ["Where the timetable is", "How to back it up"],
    satirlar: [
      [
        "Browser",
        "Inside that browser on that computer",
        "Save it to a file with “Take to another computer…”. In Chrome and Edge you can also open the “My timetables…” screen, press “Also save to a folder…” and then “Choose a folder…”: all timetables are written there, with backups of the last 10 days. If the browser asks for permission again, press “Allow”; otherwise nothing is written to the folder",
      ],
      ["Installed", "In your user account on the computer", `Written automatically to ${KLASOR}`],
      ["“Mozaik.html” file", "Inside the browser you opened the file in", "As in a browser"],
    ],
    uyari:
      "If you clear your browser’s history together with site data (what websites store on your computer), the timetable inside it is deleted too. A timetable made in a private window is deleted when you close the window.",
    telefonUyarisi:
      "The backup file also holds teachers’ names and phone numbers; keep this in mind when you email or share it.",
    baglanti: "My timetable has disappeared: can I get it back?",
  },
  guncelleme: {
    baslik: "How do you get a new version?",
    maddeler: [
      "In a browser, press “Reload” when it says “A new version is ready”; an open page does not reload by itself.",
      "In the installed Çizelge and the Linux file, open “About” in “Settings and help” and press “Check for updates”. If there is a new version, press “Download the new version”, then “Install now” or “Restart now”.",
    ],
    tekDosya: "If you use the “Mozaik.html” file, download the new one from this page.",
    tekDosyaBekliyor:
      "The new version of the “Mozaik.html” file will also be released on this page.",
    uyari:
      "Save your timetable to a file first. A file saved with the new version does not open in the old one; update all your computers together.",
    degisen: "What changed in the last version?",
  },
  bt: {
    baslik: "For IT staff",
    giris:
      "Technical details people ask for before installation. If you are installing it on your own computer, you do not need to read this.",
    imza: "Signature: the Windows files are unsigned, so SmartScreen shows a warning.",
    ozet: "{ad}, SHA-256: {sha256}. You can compare it with `Get-FileHash` in PowerShell.",
    maddeler: [
      "Installation: only for the current Windows user; no administrator rights needed.",
      `Data: the working copy is under \`%LOCALAPPDATA%\\com.dersprogrami.arac\`, the backup in ${KLASOR}. The backup is a .json file and may hold teachers’ names and phone numbers; bear this in mind before putting it in a shared folder.`,
      "Removal: when Çizelge is uninstalled, the working copy and the backups stay. To remove them, delete these two folders yourself.",
      "Network, installed Çizelge (Windows): connects to github.com only when “Check for updates” is pressed; the download is redirected to githubusercontent.com. If Microsoft WebView2 is missing, the installer downloads it from Microsoft. The WhatsApp and email buttons open the relevant app or site. The licence is checked offline.",
      `Network, browser version: opens from \`${uygulamaAlani}\` and checks the same address for a new version. Your timetable is not sent to us.`,
      "Network, “Mozaik.html” file: does not connect to any address by itself.",
      `Linux file (AppImage): the backup is written to ${KLASOR}. It updates through “Check for updates” and connects to the network only then. To remove it, delete the file you downloaded; the backup folder stays.`,
      "Working together: there is no server, user account or permission system. If two computers write to the same folder, Çizelge notices the conflict, keeps both versions and asks which one to go on with.",
    ],
  },
};
