/* =========================================
   LIGHTBOX — TICKET CLIENT #3 — R112

   Pages :
   https://silver-florentine-b910eb.netlify.app/petits-grimpeurs.html
   https://silver-florentine-b910eb.netlify.app/technique-lecture-bloc.html
   ========================================= */

const lightbox = document.querySelector(".lightbox");
const photos = document.querySelectorAll(".lightbox-declencheur");

if (lightbox && photos.length > 0) {

    const image = lightbox.querySelector(".lightbox-image");
    const legende = lightbox.querySelector(".lightbox-legende");
    const compteur = lightbox.querySelector(".lightbox-compteur");

    const precedent = lightbox.querySelector(".lightbox-precedent");
    const suivant = lightbox.querySelector(".lightbox-suivant");
    const fermer = lightbox.querySelector(".lightbox-fermer");

    let indexPhoto = 0;
    let boutonOrigine = null;
    let positionScroll = 0;

    /* Récupération des images et des légendes */

    const galerie = Array.from(photos).map(bouton => {

        const photo = bouton.querySelector("img");
        const figure = bouton.closest("figure");

        const texteLegende = figure
            ? figure.querySelector("figcaption")
            : null;

        return {
            src: photo.getAttribute("src"),
            alt: photo.alt,
            legende: texteLegende
                ? texteLegende.textContent.trim()
                : ""
        };
    });

    /* Afficher une photo */

    function afficherPhoto(index) {

        indexPhoto =
            (index + galerie.length) % galerie.length;

        const photo = galerie[indexPhoto];

        image.src = photo.src;
        image.alt = photo.alt;

        legende.textContent = photo.legende;
        legende.hidden = photo.legende === "";

        compteur.textContent =
            (indexPhoto + 1) + " / " + galerie.length;
    }

    /* Ouvrir la Lightbox */

    photos.forEach((bouton, index) => {

        bouton.addEventListener("click", () => {

            boutonOrigine = bouton;
            positionScroll = window.scrollY;

            afficherPhoto(index);

            lightbox.showModal();

            document.body.classList.add("lightbox-ouverte");

            fermer.focus({ preventScroll: true });
        });

        bouton.disabled = false;
    });

    /* Photo précédente */

    precedent.addEventListener("click", () => {

        afficherPhoto(indexPhoto - 1);
    });

    /* Photo suivante */

    suivant.addEventListener("click", () => {

        afficherPhoto(indexPhoto + 1);
    });

    /* Fermer la Lightbox */

    fermer.addEventListener("click", () => {

        lightbox.close();
    });

    /* Navigation avec les flèches du clavier */

    lightbox.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            afficherPhoto(indexPhoto - 1);
        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            afficherPhoto(indexPhoto + 1);
        }
    });

    /* Restaurer la position et le focus à la fermeture */

    lightbox.addEventListener("close", () => {

        document.body.classList.remove("lightbox-ouverte");

        if (boutonOrigine) {

            boutonOrigine.focus({ preventScroll: true });
        }

        window.scrollTo({
            top: positionScroll,
            behavior: "instant"
        });
    });
}