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

function afficherNote(nom) {
    const portee = document.getElementById("portee");
    portee.textContent = nom;
}

// Appeler la fonction pour créer les boutons et afficher la note 'Do'
creerBoutons();
afficherNote(SERIE[position]);

// Ajouter un écouteur d'événement pour le bouton "Valider"
document.getElementById("valider").addEventListener("click", function() {
    position = (position + 1) % SERIE.length;
    afficherNote(SERIE[position]);
});
