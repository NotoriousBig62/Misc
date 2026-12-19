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

// Appeler la fonction pour créer les boutons
creerBoutons();
