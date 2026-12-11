/* Carrousel des cours de la saison */

const carrousel = document.querySelector("#carrousel-cours");
const precedent = document.querySelector(".carrousel-precedent");
const suivant = document.querySelector(".carrousel-suivant");
const compteur = document.querySelector(".carrousel-compteur");
const commandes = document.querySelector(".carrousel-commandes");

if (carrousel && precedent && suivant && compteur && commandes) {

    const cartes = Array.from(carrousel.querySelectorAll("article"));

    const mouvementReduit = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* Distance entre deux cartes */

    function distanceCarte() {
        const largeur = cartes[0].getBoundingClientRect().width;
        const espace = parseFloat(
            getComputedStyle(carrousel).columnGap
        ) || 0;

        return largeur + espace;
    }

    /* Actualisation des boutons et du compteur */

    function actualiserCarrousel() {

        const maximum =
            carrousel.scrollWidth - carrousel.clientWidth;

        commandes.hidden = maximum <= 2;

        precedent.disabled = carrousel.scrollLeft <= 2;

        suivant.disabled =
            carrousel.scrollLeft >= maximum - 2;

        const position = Math.min(
            cartes.length,
            Math.round(carrousel.scrollLeft / distanceCarte()) + 1
        );

        compteur.textContent =
            position + " / " + cartes.length;
    }

    /* Déplacement du carrousel */

    function deplacerCarrousel(direction) {

        carrousel.scrollBy({
            left: direction * distanceCarte(),
            behavior: mouvementReduit.matches ? "auto" : "smooth"
        });
    }

    precedent.addEventListener("click", () => {
        deplacerCarrousel(-1);
    });

    suivant.addEventListener("click", () => {
        deplacerCarrousel(1);
    });

    /* Navigation au clavier */

    carrousel.addEventListener("keydown", (event) => {

        if (event.key === "ArrowRight") {
            event.preventDefault();
            deplacerCarrousel(1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            deplacerCarrousel(-1);
        }
    });

    /* Mise à jour lors du défilement */

    carrousel.addEventListener("scroll", actualiserCarrousel);

    /* Adaptation à la taille de l'écran */

    window.addEventListener("resize", actualiserCarrousel);

    window.addEventListener("load", actualiserCarrousel);

    actualiserCarrousel();
}