// CSS kann den Cursor nicht von selbst mit der Maus mitbewegen.
// Dieses Script setzt den Ball bei jeder Mausbewegung an die Zeigerposition.
const reduzierteBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Der Klick startet den Übergang; sessionStorage übergibt den Effekt an die nächste Seite.
if (!reduzierteBewegung) {
    document.addEventListener("click", (event) => {
        const link = event.target instanceof Element
            ? event.target.closest(".projekt-link")
            : null;

        if (!link || link.hasAttribute("data-ohne-uebergang") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (link.target && link.target !== "_self") return;

        event.preventDefault();
        sessionStorage.setItem("projekt-uebergang", "ja");
        document.body.classList.add("is-leaving");
        window.setTimeout(() => window.location.assign(link.href), 300);
    });

    // Nur nach dem Klick blendet sich die Projektübersicht weich und nacheinander ein.
    if (document.querySelector(".projektliste") && sessionStorage.getItem("projekt-uebergang") === "ja") {
        sessionStorage.removeItem("projekt-uebergang");
        document.body.classList.add("is-project-entry", "is-entering");
        void document.body.offsetWidth;
        window.requestAnimationFrame(() => document.body.classList.remove("is-entering"));
        window.setTimeout(() => document.body.classList.remove("is-project-entry"), 1000);
    }
}

const cursorBall = document.querySelector(".cursor-ball");

if (cursorBall) {
    window.addEventListener("pointermove", (event) => {
        cursorBall.style.left = `${event.clientX}px`;
        cursorBall.style.top = `${event.clientY}px`;
    });

    // Bilder, Titel und Fliesstext von Parisprojekt lösen keine Vergrösserung aus.
    const hoverSelector = "img:not(.parisbild1):not(.parisbild2), video, a, p:not(.projektinfo__text), h1:not(.projektinfo__titel), h2, h3, h4, h5, h6, span, figcaption";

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
