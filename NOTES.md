# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

J’ai réalisé mes maquettes sur Figma en respectant la charte Rétro. J’ai créé mes composants et mes 29 variables pour les couleurs, les espacements, les tailles de texte et les arrondis.

Suite aux remarques du professeur, j’ai corrigé le titre de la page L’association, complété les variables et travaillé sur les composants.

J’ai également ajouté les nouveaux champs du formulaire demandés par le client et intégré les quatre logos des partenaires.

J’ai rencontré des difficultés pour importer les logos dans les cartes Figma. Avec l’aide de ChatGPT, j’ai réussi à les placer dans les bons rectangles en conservant leurs proportions.

J’ai complété la page Les cours avec les six cartes.

J’ai ajouté les deux états ouverts de la Lightbox dans la maquette.

## Le HTML

J’ai créé les huit pages du site à partir des contenus fournis dans le kit. J’ai ajouté les images, les textes alternatifs et les liens pour pouvoir naviguer entre les pages.

J’ai utilisé des balises adaptées aux différents contenus : header, main, nav, section, article, figure et footer.

J’ai intégré une vidéo sur la page L’association avec les balises video, source et track pour les sous-titres.

J’ai également ajouté les crédits des photographies, des logos et de la vidéo dans les mentions légales.

J’ai utilisé la balise dialog pour afficher les photos agrandies.

## Le CSS

J’ai organisé mon CSS en plusieurs fichiers et repris les couleurs, les polices Rubik et Work Sans ainsi que les espacements de ma maquette.

Au début, mon CSS ne s’affichait pas à cause d’une erreur dans le nom des fichiers. J’ai ensuite mis en forme l’accueil en le comparant à ma maquette Figma.

J’ai utilisé Flexbox et CSS Grid pour organiser les cartes, les formulaires et les différentes sections.

J’ai créé un fichier CSS commun pour les deux fiches de cours afin d’éviter de répéter les mêmes règles.

J’ai utilisé des media queries pour adapter le site aux différentes tailles d’écran.

J’ai créé un fichier lightbox.css pour la mise en forme des photos agrandies.

J’ai utilisé ::backdrop pour assombrir le fond de la page.

## Le défi de ma charte

Pour le style Rétro, j’ai utilisé des bordures noires et des ombres sans flou avec box-shadow.

J’ai également utilisé transform et :active pour donner un effet d’enfoncement aux boutons.

Les cartes, les boutons et les encadrés reprennent les mêmes principes graphiques pour garder une cohérence sur l’ensemble du site.

J’ai pris en compte prefers-reduced-motion pour limiter les animations lorsque l’utilisateur le souhaite.

## L’accessibilité

J’ai ajouté un lien d’évitement, un focus visible et un menu accessible au clavier.

J’ai ajouté des textes alternatifs aux photographies et des labels aux champs du formulaire.

Le carrousel dispose de boutons précédent et suivant, d’un compteur et d’une navigation avec les flèches du clavier.

La vidéo possède des commandes de lecture et des sous-titres français. Elle ne se lance pas automatiquement.

La Lightbox peut être utilisée au clavier et fermée avec la touche Échap.

Le focus revient sur la photo sélectionnée après la fermeture de la Lightbox.

Il me reste à vérifier les contrastes, les dimensions des éléments interactifs et la navigation complète au clavier.

## Le poids des pages

J’ai converti les 11 photographies JPEG en WebP avec Squoosh pour réduire leur poids.

J’ai choisi une largeur maximale de 1200 px pour la photo d’accroche et de 800 px pour les autres, avec une qualité de compression de 75.

J’ai également réduit la taille des quatre logos des partenaires et utilisé le format WebP.

La vidéo a été compressée en 720p au format MP4 pour obtenir un fichier d’environ 15,2 Mo.

J’ai utilisé preload="metadata" pour éviter de demander le chargement complet de la vidéo dès l’ouverture de la page.

J’ai également optimisé le plan d’accès au format WebP.

J’ai réutilisé les images existantes pour la Lightbox afin d’éviter d’ajouter de nouveaux fichiers.

Il me reste à mesurer le poids final des pages.

## Le JavaScript

J’ai créé un fichier menu.js pour gérer l’ouverture et la fermeture du menu hamburger.

Au début, je ne voyais pas le bouton car ma fenêtre était trop grande. J’ai ensuite testé le menu en réduisant la taille de mon navigateur.

J’ai également intégré un carrousel dans un fichier carrousel.js pour présenter les cours sur la page d’accueil.

Les boutons précédent et suivant permettent de faire défiler les cartes. Le compteur indique la position dans le carrousel.

Le code prend en compte la taille de l’écran, la navigation au clavier et la préférence de réduction des animations.

J’ai créé un fichier recherche.js pour permettre de rechercher une page depuis la page 404.

J’ai créé un fichier filtres.js pour filtrer les cours selon le public et le niveau.

J’ai créé un fichier src/js/lightbox.js pour agrandir les photos des deux fiches de cours.

Les boutons permettent de passer d’une photo à une autre et de fermer la Lightbox.

Au début, j’avais placé le dossier src au mauvais endroit. J’ai corrigé son emplacement.

## La demande du client

Suite à la demande de Sarah Lopez, j’ai ajouté trois champs facultatifs au formulaire de contact : l’âge, le jour souhaité et l’expérience en escalade.

J’ai également ajouté les informations sur la séance d’essai et corrigé son tarif sur le site et dans la maquette Figma.

La séance d’essai coûte désormais 10 €, déduits de l’adhésion en cas d’inscription.

Suite à la demande d’Antoine Mercier, j’ai ajouté une Lightbox sur les fiches Petits grimpeurs et Technique et lecture de bloc.

Les trois photos de chaque cours peuvent être agrandies.

La légende apparaît sous la photo lorsqu’elle existe.

J’ai également reporté cette interaction dans la maquette Figma.

## Logos des partenaires

- Vertical Shop
- Les Prises du Jura
- Cabinet de kinésithérapie du Parc
- Ensemble Sport Adapté

Les quatre logos ont été générés avec ChatGPT le 10 décembre 2026 pour les partenaires fictifs du projet pédagogique Dévers.

Les images ont été optimisées avec Squoosh, converties au format WebP et intégrées dans le site et dans la maquette Figma.

## La vidéo

J’ai téléchargé trois vidéos d’escalade sur Pexels.

J’ai demandé à ChatGPT de réaliser le montage des trois vidéos pour obtenir une durée de 1 minute 10, comme demandé dans le contenu du kit.

Le montage a été exporté au format MP4, en 720p et à 25 images par seconde.

Comme les vidéos ne contiennent pas de dialogue, ChatGPT a créé des sous-titres descriptifs en français dans un fichier WebVTT.

J’ai intégré la vidéo et les sous-titres dans la page L’association, puis vérifié leur affichage dans mon navigateur.

Les crédits de la vidéo sont indiqués dans CREDITS.md et dans les mentions légales.

## Le plan d’accès

J’ai demandé à ChatGPT de générer un plan d’accès illustratif en respectant les couleurs et le style Rétro de ma charte graphique.

J’ai optimisé l’image avec Squoosh et je l’ai convertie au format WebP pour réduire son poids.

J’ai intégré le plan dans la page Contact avec un texte alternatif et une légende précisant que le plan est fictif.

J’ai également intégré l’image dans ma maquette Figma avec l’aide de ChatGPT.

## La mise en ligne

J’ai publié mon site sur Netlify.

J’ai ajouté l’adresse du site dans le README.md.

Lors des premiers tests, le plan d’accès ne s’affichait pas et les filtres des cours étaient désactivés.

J’ai identifié les problèmes et travaillé sur leur correction.

## L’IA

J’ai utilisé ChatGPT pour m’accompagner pendant les différentes étapes de réalisation du site.

L’IA m’a notamment aidée à :

- Comprendre les erreurs d’affichage rencontrées.
- Générer les quatre logos des partenaires fictifs.
- Réaliser le montage, la compression et les sous-titres de la vidéo.
- Mettre au propre mon note.md
