// Dateinamen der Bildsequenz, nach den Nummern in den Dateinamen sortiert.
const bilddateien = [
    "IMG_0068 Kopie.jpg",
    "IMG_0069 Kopie.jpg",
    "IMG_0070 Kopie.jpg",
    "IMG_0072 Kopie.jpg",
    "IMG_0073 Kopie.jpg",
    "IMG_0179 Kopie.jpg",
    "IMG_0182 Kopie.jpg",
    "IMG_0236 Kopie.jpg",
    "IMG_0237 Kopie.jpg",
    "IMG_0238 Kopie.jpg",
    "IMG_0239 Kopie.jpg",
    "IMG_0240 Kopie.jpg",
    "IMG_0241 Kopie.jpg",
    "IMG_0243 Kopie.jpg",
    "repro_bilder-688 Kopie.jpg",
    "repro_bilder-691 Kopie.jpg",
    "repro_bilder-692 Kopie.jpg",
    "repro_bilder-695 Kopie.jpg",
    "repro_bilder-703 Kopie.jpg",
    "repro_bilder-704 Kopie.jpg",
    "repro_bilder-705 Kopie.jpg",
    "repro_bilder-706 Kopie.jpg",
    "repro_bilder-708 Kopie.jpg",
    "repro_bilder-709 Kopie.jpg",
    "repro_bilder-713 Kopie.jpg",
    "repro_bilder-716 Kopie.jpg",
    "repro_bilder-718 Kopie.jpg",
    "repro_bilder-720 Kopie.jpg",
    "repro_bilder-722 Kopie.jpg",
    "repro_bilder-724 Kopie.jpg",
    "repro_bilder-726 Kopie.jpg",
    "repro_bilder-732 Kopie.jpg",
    "repro_bilder-733 Kopie.jpg",
    "repro_bilder-734 Kopie.jpg",
    "repro_bilder-735 Kopie.jpg",
    "repro_bilder-736 Kopie.jpg",
    "repro_bilder-809 Kopie.jpg",
    "repro_bilder-841 Kopie.jpg",
    "repro_bilder-842 Kopie.jpg",
    "repro_bilder-843 Kopie.jpg",
    "repro_bilder-844 Kopie.jpg",
    "repro_bilder-845 Kopie.jpg",
    "repro_bilder-846 Kopie.jpg",
    "repro_bilder-847 Kopie.jpg",
    "repro_bilder-848 Kopie.jpg",
    "repro_bilder-849 Kopie.jpg",
    "repro_bilder-850 Kopie.jpg",
    "repro_bilder-851 Kopie.jpg",
    "repro_bilder-852 Kopie.jpg",
    "repro_bilder-853 Kopie.jpg",
    "repro_bilder-854 Kopie.jpg",
    "repro_bilder-855 Kopie.jpg",
    "repro_bilder-856 Kopie.jpg",
    "repro_bilder-857 Kopie.jpg",
    "repro_bilder-858 Kopie.jpg",
    "repro_bilder-859 Kopie.jpg",
    "repro_bilder-860 Kopie.jpg",
    "repro_bilder-870 Kopie.jpg",
    "repro_bilder-875 Kopie.jpg",
    "repro_bilder-879 Kopie.jpg",
    "repro_bilder-881 Kopie.jpg",
    "repro_bilder-884 Kopie.jpg",
    "repro_bilder-890 Kopie.jpg",
    "repro_bilder-897 Kopie.jpg",
    "repro_bilder-905 Kopie.jpg",
    "repro_bilder-906 Kopie.jpg",
    "repro_bilder-908 Kopie.jpg",
    "repro_bilder-912 Kopie.jpg",
    "repro_bilder-915 Kopie.jpg",
    "repro_bilder-919 Kopie.jpg",
    "repro_bilder_weiss-986 Kopie.jpg",
    "repro_bilder_weiss-989 Kopie.jpg",
    "repro_bilder_weiss-990 Kopie.jpg",
    "repro_bilder_weiss-995 Kopie.jpg",
    "repro_bilder_weiss-996 Kopie.jpg",
    "repro_bilder_weiss-997 Kopie.jpg",
    "repro_bilder_weiss-998 Kopie.jpg",
    "repro_bilder_weiss-1001 Kopie.jpg",
    "repro_bilder_weiss-1014 Kopie.jpg",
    "repro_bilder_weiss-1017 Kopie.jpg",
    "repro_bilder_weiss-1019 Kopie.jpg",
    "repro_bilder_weiss-1020 Kopie.jpg",
    "repro_bilder_weiss-1021 Kopie.jpg",
    "repro_bilder_weiss-1022 Kopie.jpg",
    "repro_bilder_weiss-1023 Kopie.jpg",
    "repro_bilder_weiss-1032 Kopie.jpg",
    "repro_bilder_weiss-1033 Kopie.jpg",
    "repro_bilder_weiss-1034 Kopie.jpg",
    "repro_bilder_weiss-1035 Kopie.jpg",
    "repro_bilder_weiss-1036 Kopie.jpg",
    "repro_bilder_weiss-1040 Kopie.jpg",
    "repro_bilder_weiss-1041 Kopie.jpg",
    "repro_bilder_weiss-1042 Kopie.jpg",
    "repro_bilder_weiss-1043 Kopie.jpg",
    "repro_bilder_weiss-1045 Kopie.jpg",
    "repro_bilder_weiss-1047 Kopie.jpg",
    "repro_bilder_weiss-1048 Kopie.jpg",
    "repro_bilder_weiss-1049 Kopie.jpg",
    "repro_bilder_weiss-1050 Kopie.jpg",
    "repro_bilder_weiss-1127 Kopie.jpg",
    "repro_bilder_weiss-1129 Kopie.jpg",
    "repro_bilder_weiss-1140 Kopie.jpg",
    "repro_bilder_weiss-1157 Kopie.jpg",
    "repro_bilder_weiss-1159 Kopie.jpg",
    "repro_bilder_weiss-1164 Kopie.jpg",
    "repro_bilder_weiss-1165 Kopie.jpg",
    "repro_bilder_weiss-1166 Kopie.jpg",
    "repro_bilder_weiss-1168 Kopie.jpg",
    "repro_bilder_weiss-1169 Kopie.jpg",
    "repro_bilder_weiss-1172 Kopie.jpg",
    "repro_bilder_weiss-1174 Kopie.jpg",
    "repro_bilder_weiss-1177 Kopie.jpg",
    "repro_bilder_weiss-1182 Kopie.jpg",
];

// Diese elf Postkartenfotos sollen quer statt hoch angezeigt werden.
const querformatDateien = new Set([
    "repro_bilder_weiss-1157 Kopie.jpg",
    "repro_bilder_weiss-1159 Kopie.jpg",
    "repro_bilder_weiss-1164 Kopie.jpg",
    "repro_bilder_weiss-1165 Kopie.jpg",
    "repro_bilder_weiss-1166 Kopie.jpg",
    "repro_bilder_weiss-1168 Kopie.jpg",
    "repro_bilder_weiss-1169 Kopie.jpg",
    "repro_bilder_weiss-1172 Kopie.jpg",
    "repro_bilder_weiss-1174 Kopie.jpg",
    "repro_bilder_weiss-1177 Kopie.jpg",
    "repro_bilder_weiss-1182 Kopie.jpg",
]);

// Die Zeiten sind Millisekunden pro Bild: langsam, mittel-langsam, normal, schnell, sehr schnell.
const geschwindigkeiten = [900, 600, 250, 150, 100];
const bild = document.querySelector(".bildsequenz__bild");
const bildsequenz = document.querySelector(".bildsequenz");
const pauseCursor = document.querySelector(".cursor-ball");
const langsamerKnopf = document.querySelector(".steuerung__knopf--langsam");
const schnellerKnopf = document.querySelector(".steuerung__knopf--schnell");
const bewegungReduziert = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let aktuelleBildnummer = 0;
let geschwindigkeitsStufe = 2;
let timer = null;
let cursorRuheTimer = null;
let bildWirdGeladen = false;
let pausiert = false;

// Vorladen verhindert, dass die Bilder beim schnellen Wechsel sichtbar nachladen.
const vorgeladeneBilder = bilddateien.map((dateiname) => {
    const vorgeladenesBild = new Image();
    vorgeladenesBild.src = `../video_artistic%20practice/${encodeURIComponent(dateiname)}`;
    return vorgeladenesBild;
});

function setzeBild(dateiname, bildDatei) {
    bild.classList.toggle("bildsequenz__bild--querformat", querformatDateien.has(dateiname));
    bild.src = bildDatei.src;
}

function zeigeNaechstesBild() {
    if (pausiert || bildWirdGeladen || bilddateien.length === 0) return;

    const naechstesBild = vorgeladeneBilder[aktuelleBildnummer];
    bildWirdGeladen = true;

    // Das nächste Bild wird erst angezeigt, wenn es geladen ist; die aktuelle Ansicht bleibt stehen.
    naechstesBild.decode().then(() => {
        if (pausiert) return;
        setzeBild(bilddateien[aktuelleBildnummer], naechstesBild);
        aktuelleBildnummer = (aktuelleBildnummer + 1) % bilddateien.length;
    }).catch(() => {
        // Ein fehlendes Bild überspringen, damit die übrige Sequenz weiterläuft.
        if (!pausiert) aktuelleBildnummer = (aktuelleBildnummer + 1) % bilddateien.length;
    }).finally(() => {
        bildWirdGeladen = false;
        planeNaechstesBild();
    });
}

function planeNaechstesBild() {
    window.clearTimeout(timer);
    if (pausiert || bilddateien.length === 0) return;

    timer = window.setTimeout(() => {
        zeigeNaechstesBild();
    }, geschwindigkeiten[geschwindigkeitsStufe]);
}

function schaltePauseUm() {
    pausiert = !pausiert;
    planeNaechstesBild();
}

// Nach kurzer Ruhezeit wird der pinke Cursor-Ball zum Wort «pause».
document.addEventListener("pointermove", () => {
    pauseCursor.classList.remove("is-idle");
    window.clearTimeout(cursorRuheTimer);
    cursorRuheTimer = window.setTimeout(() => {
        pauseCursor.classList.add("is-idle");
    }, 600);
});

// Ein Klick auf das Bild oder den Hinweis pausiert und setzt die Folge fort.
bildsequenz.addEventListener("click", schaltePauseUm);

function aendereGeschwindigkeit(richtung) {
    geschwindigkeitsStufe = Math.max(
        0,
        Math.min(geschwindigkeiten.length - 1, geschwindigkeitsStufe + richtung)
    );
    // Mit einem neuen Timer gilt die Geschwindigkeitsänderung sofort.
    planeNaechstesBild();
}

langsamerKnopf.addEventListener("click", () => aendereGeschwindigkeit(-1));
schnellerKnopf.addEventListener("click", () => aendereGeschwindigkeit(1));

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") aendereGeschwindigkeit(-1);
    if (event.key === "ArrowRight") aendereGeschwindigkeit(1);
    if (event.code === "Space") {
        event.preventDefault();
        schaltePauseUm();
    }
});

// Die Links erhalten denselben Blur-Übergang wie auf der Startseite.
if (!bewegungReduziert) {
    document.addEventListener("click", (event) => {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (link.target && link.target !== "_self") return;

        event.preventDefault();
        document.body.classList.add("is-leaving");
        window.setTimeout(() => window.location.assign(link.href), 200);
    });
}

// Der Start wartet nur auf das erste Bild, nicht auf alle 113 Dateien.
vorgeladeneBilder[0].decode().then(() => {
    setzeBild(bilddateien[0], vorgeladeneBilder[0]);
    aktuelleBildnummer = 1;
    planeNaechstesBild();
}).catch(() => {
    // Bei einem fehlenden ersten Bild versucht die Sequenz direkt das nächste.
    aktuelleBildnummer = 1 % bilddateien.length;
    zeigeNaechstesBild();
});
