// Steuerung für das Artistic-Practice-Video.
// Das Video selbst läuft dank autoplay/muted/loop im HTML endlos, ganz ohne JavaScript.
// JavaScript braucht es nur für: Pause per Klick, Tempo per Pfeiltasten,
// das Cursor-Wort «pause»/«play» und den weichen Seitenübergang. Das kann CSS nicht.

const video = document.querySelector(".bildsequenz__video");
const bildsequenz = document.querySelector(".bildsequenz");
const pauseCursor = document.querySelector(".cursor-ball");
const bewegungReduziert = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Abspieltempo: sehr langsam, langsam, etwas langsamer (Start), normal, schnell.
// 1 = Originaltempo, 0.83 = 83 % des Originaltempos.
// Die Stufen zählen ab 0: Stufe 2 ist der dritte Wert, also 0.83.
const geschwindigkeiten = [0.25, 0.6, 0.83, 1, 1.5];
let geschwindigkeitsStufe = 2;

// Starttempo setzen. defaultPlaybackRate gilt auch nach jedem Neustart der Schlaufe.
video.defaultPlaybackRate = geschwindigkeiten[geschwindigkeitsStufe];
video.playbackRate = geschwindigkeiten[geschwindigkeitsStufe];
let cursorRuheTimer = null;

function schaltePauseUm() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

function aendereGeschwindigkeit(richtung) {
    geschwindigkeitsStufe = Math.max(
        0,
        Math.min(geschwindigkeiten.length - 1, geschwindigkeitsStufe + richtung)
    );
    video.playbackRate = geschwindigkeiten[geschwindigkeitsStufe];
}

// Nach kurzer Ruhezeit wird der pinke Cursor-Ball zum Wort «pause».
// Nur über dem Video: Über dem Text weiter unten gibt es nichts zu pausieren.
document.addEventListener("pointermove", (event) => {
    pauseCursor.classList.remove("is-idle");
    window.clearTimeout(cursorRuheTimer);

    const ueberVideo = event.target instanceof Element && event.target.closest(".bildsequenz");
    if (!ueberVideo) return;

    cursorRuheTimer = window.setTimeout(() => {
        pauseCursor.classList.add("is-idle");
    }, 600);
});

// Beim Scrollen verschwindet «pause», damit es nicht über dem Text stehen bleibt.
window.addEventListener("scroll", () => {
    pauseCursor.classList.remove("is-idle");
    window.clearTimeout(cursorRuheTimer);
});

// Ein Klick auf das Video pausiert es und setzt es fort.
bildsequenz.addEventListener("click", schaltePauseUm);

// Cursor-Wort anpassen: «play», solange das Video angehalten ist, sonst «pause».
// Die Ereignisse "pause" und "play" meldet das Video selbst, egal ob per Klick
// oder Leertaste gestoppt wurde. Das Wort selbst steht im CSS (.cursor-ball.is-paused).
video.addEventListener("pause", () => pauseCursor.classList.add("is-paused"));
video.addEventListener("play", () => pauseCursor.classList.remove("is-paused"));

// Tastatur: Pfeiltasten links/rechts ändern das Tempo, die Leertaste pausiert.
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
