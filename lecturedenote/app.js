// Créer les boutons dans le div avec l'id "boutons"
function creerBoutons() {
    const boutons = ["Do", "Ré", "Mi", "Fa", "Sol", "La", "Si"];
    const boutonsDiv = document.getElementById("boutons");

    boutons.forEach(boutonTexte => {
        const bouton = document.createElement("button");
        bouton.textContent = boutonTexte;
        boutonsDiv.appendChild(bouton);
    });
}

// Afficher la note 'Do' au chargement
const SERIE = ["Do","Ré","Mi","Fa","Sol","La","Si"];
let position = 0;
let bonnesReponses = 0;

function afficherNote(nom) {
    const portee = document.getElementById("portee");
    portee.textContent = nom;
}

// Afficher la série de notes
function afficherSerie() {
    const serieDiv = document.getElementById("serie");
    serieDiv.innerHTML = ""; // Effacer la série précédente
    SERIE.forEach((note, index) => {
        const span = document.createElement("span");
        span.textContent = note + " ";
        if (index === position) {
            span.classList.add("courante");
        }
        if (index < position) {
            span.classList.add("ok");
        }
        serieDiv.appendChild(span);
    });
}

// Afficher le compteur de bonnes réponses
function afficherCompteur() {
    const compteurDiv = document.getElementById("compteur");
    compteurDiv.textContent = `${bonnesReponses} / ${SERIE.length}`;
}

// Afficher le message de fin
function afficherFin() {
    const finDiv = document.getElementById("fin");
    finDiv.textContent = "Bravo ! Vous avez terminé le jeu.";
}

// Appeler la fonction pour créer les boutons, afficher la note 'Do' et la série
creerBoutons();
afficherNote(SERIE[position]);
afficherSerie();
afficherCompteur();

// Ajouter un écouteur d'événement pour les boutons de note
document.getElementById("boutons").addEventListener("click", function(event) {
    if (event.target.tagName === "BUTTON") {
        const noteClickee = event.target.textContent;
        if (noteClickee === SERIE[position]) {
            position = (position + 1) % SERIE.length;
            afficherNote(SERIE[position]);
            afficherSerie();
            afficherCompteur();
            bonnesReponses++;
        } else {
            position = (position + 1) % SERIE.length;
            afficherNote(SERIE[position]);
            afficherSerie();
            afficherCompteur();
        }
    }
});

// Ajouter un écouteur d'événement pour le bouton Valider
document.getElementById("valider").addEventListener("click", function() {
    if (position === SERIE.length) {
        afficherFin();
    }
});

// Ajouter un écouteur d'événement pour le bouton Rejouer
document.getElementById("rejouer").addEventListener("click", function() {
    position = 0;
    bonnesReponses = 0;
    afficherNote(SERIE[position]);
    afficherSerie();
    afficherCompteur();
    document.getElementById("fin").textContent = "";
});
