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
let score = 0;

function afficherNote(nom) {
    const portee = document.getElementById("portee");
    portee.textContent = nom;
}

function majScore() {
    const scoreElement = document.getElementById("score");
    scoreElement.textContent = "Score : " + score;
}

// Appel initial pour afficher le score
majScore();

function afficherSerie() {
    const serieDiv = document.getElementById("serie");
    serieDiv.innerHTML = "";
    SERIE.forEach(note => {
        const span = document.createElement("span");
        span.textContent = note;
        if (SERIE.indexOf(note) === position) {
            span.classList.add("courante");
        }
        serieDiv.appendChild(span);
    });
}

function validerReponse() {
    const boutons = document.querySelectorAll("#boutons button");
    boutons.forEach(bouton => {
        bouton.disabled = true;
    });

    const reponse = boutons[position].textContent;
    if (reponse === SERIE[position]) {
        bonnesReponses++;
        score++;
    } else {
        score--;
    }

    majScore();
    afficherNote(reponse);
    position++;
    if (position < SERIE.length) {
        afficherSerie();
    } else {
        afficherFin();
    }
}

function afficherFin() {
    const portee = document.getElementById("portee");
    portee.textContent = "Fin du jeu !";
    const boutons = document.querySelectorAll("#boutons button");
    boutons.forEach(bouton => {
        bouton.disabled = true;
    });
    const finDiv = document.getElementById("fin");
    finDiv.textContent = "Score final : " + score;
}

// Ajouter un écouteur d'événement pour le bouton Valider
document.getElementById("valider").addEventListener("click", validerReponse);

// Initialiser le jeu
creerBoutons();
afficherSerie();
