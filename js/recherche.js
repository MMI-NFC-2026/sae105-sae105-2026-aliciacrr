/* Recherche sur le site Dévers */

const pages = [
    {
        titre: "Accueil",
        lien: "/index.html",
        motsCles: "accueil dévers escalade salle adhésion tarifs"
    },
    {
        titre: "Les cours",
        lien: "/cours.html",
        motsCles: "cours escalade enfants ados adultes familles compétition horaires"
    },
    {
        titre: "Petits grimpeurs",
        lien: "/petits-grimpeurs.html",
        motsCles: "cours enfants petits grimpeurs découverte débutants mercredi"
    },
    {
        titre: "Technique et lecture de bloc",
        lien: "/technique-lecture-bloc.html",
        motsCles: "cours technique bloc adultes progression entraînement jeudi"
    },
    {
        titre: "L’association",
        lien: "/l-association.html",
        motsCles: "association histoire équipe partenaires vidéo bénévoles"
    },
    {
        titre: "Contact",
        lien: "/contact.html",
        motsCles: "contact formulaire réservation séance essai adresse téléphone horaires plan accès"
    },
    {
        titre: "Mentions légales",
        lien: "/mentions-legales.html",
        motsCles: "mentions légales crédits licences données personnelles hébergement"
    }
];

const formulaire = document.querySelector(".recherche-site");
const champ = document.querySelector("#recherche");
const resultats = document.querySelector("#resultats-recherche");
const liste = document.querySelector("#liste-resultats");
const statut = document.querySelector("#statut-recherche");

if (formulaire && champ && resultats && liste && statut) {

    /* Affichage du formulaire lorsque JavaScript fonctionne */

    formulaire.hidden = false;

    /* Suppression des accents et des majuscules */

    function normaliser(texte) {
        return texte
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    /* Recherche des pages correspondantes */

    function rechercher() {

        const recherche = normaliser(champ.value);

        liste.replaceChildren();

        if (recherche === "") {
            resultats.hidden = true;
            statut.textContent = "";
            return;
        }

        const mots = recherche.split(/\s+/);

        const correspondances = pages.filter(page => {

            const contenu = normaliser(
                page.titre + " " + page.motsCles
            );

            return mots.every(mot => contenu.includes(mot));
        });

        resultats.hidden = false;

        /* Aucun résultat */

        if (correspondances.length === 0) {

            statut.textContent =
                "Aucun résultat trouvé. Essayez un autre mot.";

            return;
        }

        /* Affichage du nombre de résultats */

        statut.textContent =
            correspondances.length === 1
                ? "1 résultat trouvé"
                : correspondances.length + " résultats trouvés";

        /* Création des liens */

        correspondances.forEach(page => {

            const element = document.createElement("li");
            const lien = document.createElement("a");

            lien.href = page.lien;
            lien.textContent = page.titre;

            element.appendChild(lien);
            liste.appendChild(element);
        });
    }

    /* Recherche pendant la saisie */

    champ.addEventListener("input", rechercher);

    /* Recherche avec le bouton ou la touche Entrée */

    formulaire.addEventListener("submit", event => {

        event.preventDefault();

        rechercher();
    });
}