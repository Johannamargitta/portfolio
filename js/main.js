const reduzierteBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Übergänge von der Startseite zu Projekte und Artistic Practice
if (!reduzierteBewegung) {
    document.addEventListener("click", (event) => {
        const link = event.target instanceof Element
            ? event.target.closest("a")
            : null;

        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (link.target && link.target !== "_self") return;

        const ziel = new URL(link.href, window.location.href);
        const istStartseite = document.body.classList.contains("startseite");

        const istUebergangZuProjekten =
            istStartseite && ziel.pathname.endsWith("/projekte.html");

        const istUebergangZuArtisticPractice =
            istStartseite && ziel.pathname.endsWith("/artisticpractice.html");

        if (!istUebergangZuProjekten && !istUebergangZuArtisticPractice) return;

        event.preventDefault();
        sessionStorage.setItem("projekt-uebergang", "ja");
        document.body.classList.add("is-leaving");

        window.setTimeout(() => {
            window.location.assign(link.href);
        }, 300);
    });

    // Einblenden der Zielseiten nach dem Übergang
    if (
        (document.querySelector(".projektliste") ||
         document.querySelector(".bildsequenz")) &&
        sessionStorage.getItem("projekt-uebergang") === "ja"
    ) {
        sessionStorage.removeItem("projekt-uebergang");
        document.body.classList.add("is-project-entry", "is-entering");
        void document.body.offsetWidth;

        window.requestAnimationFrame(() => {
            document.body.classList.remove("is-entering");
        });

        window.setTimeout(() => {
            document.body.classList.remove("is-project-entry");
        }, 1000);
    }
}

// Cursor
const cursorBall = document.querySelector(".cursor-ball");

if (cursorBall) {
    window.addEventListener("pointermove", (event) => {
        cursorBall.style.left = `${event.clientX}px`;
        cursorBall.style.top = `${event.clientY}px`;
    });

    // Elemente, über denen der Cursor-Ball gross wird.
    // Bildschirmfüllende Bilder und das Artistic-Practice-Video sind ausgenommen, sonst wäre der Ball dort immer gross.
    // Auf der About-Seite sind die Porträts (.text__bild) und der Lauftext (.text p) ausgenommen.
    const hoverSelector = "img:not(.parisbild1):not(.parisbild2):not(.text__bild), video:not(.bildsequenz__video), a, p:not(.projektinfo__text):not(.projektinfo__daten):not(.text p), h1:not(.projektinfo__titel), h2, h3, h4, h5, h6, span, figcaption";

    document.addEventListener("mouseover", (event) => {
        if (event.target instanceof Element && event.target.closest(hoverSelector)) {
            cursorBall.classList.add("is-hovering");
        }
    });

    document.addEventListener("mouseout", (event) => {
        if (!(event.target instanceof Element) || !event.target.closest(hoverSelector)) {
            return;
        }

        const nextTarget = event.relatedTarget instanceof Element
            ? event.relatedTarget.closest(hoverSelector)
            : null;

        if (!nextTarget) {
            cursorBall.classList.remove("is-hovering");
        }
    });
}