const boutonMenu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

if (boutonMenu && navigation) {

    document.documentElement.classList.add("js");

    boutonMenu.addEventListener("click", () => {

        const ouvert = boutonMenu.getAttribute("aria-expanded") === "true";

        boutonMenu.setAttribute("aria-expanded", String(!ouvert));

        navigation.classList.toggle("menu-ouvert", !ouvert);

        boutonMenu.setAttribute(
            "aria-label",
            ouvert ? "Ouvrir le menu" : "Fermer le menu"
        );

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" &&
            boutonMenu.getAttribute("aria-expanded") === "true") {

            navigation.classList.remove("menu-ouvert");
            boutonMenu.setAttribute("aria-expanded", "false");
            boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
            boutonMenu.focus();

        }

    });

}