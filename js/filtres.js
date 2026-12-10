/* Filtrage des cours Dévers */

const formulaireFiltres = document.querySelector("#formulaire-filtres");
const filtrePublic = document.querySelector("#public");
const filtreNiveau = document.querySelector("#niveau");
const cartesCours = document.querySelectorAll("#liste-cours > li");
const nombreCours = document.querySelector("#nombre-cours");
const groupeFiltres = document.querySelector("#formulaire-filtres fieldset");

if (
    formulaireFiltres &&
    filtrePublic &&
    filtreNiveau &&
    nombreCours &&
    groupeFiltres
) {

    /* Fonction de filtrage */

    function filtrerCours() {

        const publicChoisi = filtrePublic.value;
        const niveauChoisi = filtreNiveau.value;

        let compteur = 0;

        cartesCours.forEach(carte => {

            const publics = carte.dataset.public.split(" ");
            const niveau = carte.dataset.niveau;

            const correspondPublic =
                publicChoisi === "tous" ||
                publics.includes(publicChoisi);

            const correspondNiveau =
                niveauChoisi === "tous" ||
                niveau === niveauChoisi;

            const visible = correspondPublic && correspondNiveau;

            carte.hidden = !visible;

            if (visible) {
                compteur++;
            }
        });

        /* Mise à jour du nombre de résultats */

        if (compteur === 0) {

            nombreCours.textContent =
                "Aucun cours ne correspond à ces critères.";

        } else if (compteur === 1) {

            nombreCours.textContent = "1 cours trouvé";

        } else if (compteur === cartesCours.length) {

            nombreCours.textContent =
                compteur + " cours cette saison";

        } else {

            nombreCours.textContent =
                compteur + " cours trouvés";
        }
    }

    /* Filtrage au clic sur le bouton */

    formulaireFiltres.addEventListener("submit", event => {

        event.preventDefault();

        filtrerCours();
    });

    /* Activation du formulaire */

    groupeFiltres.disabled = false;
}