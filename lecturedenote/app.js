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
function afficherNote(nom) {
    const portee = document.getElementById("portee");
    portee.textContent = nom;
}

// Appeler la fonction pour créer les boutons et afficher la note 'Do'
creerBoutons();
afficherNote('Do');

// Ajouter un écouteur d'événement pour le bouton "Valider"
document.getElementById("valider").addEventListener("click", function() {
    alert("Bouton Valider cliqué !");
});
