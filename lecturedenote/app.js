function creerBoutons() {
    const boutons = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const boutonsDiv = document.getElementById('boutons');

    boutons.forEach(boutonText => {
        const bouton = document.createElement('button');
        bouton.textContent = boutonText;
        bouton.addEventListener('click', () => {
            alert(`Note sélectionnée : ${boutonText}`);
        });
        boutonsDiv.appendChild(bouton);
    });
}

window.onload = creerBoutons;
