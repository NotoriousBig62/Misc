const SERIE = ["Do","Ré","Mi","Fa","Sol","La","Si"];
let position = 0;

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

function valider() {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = 'Opération réussie';
}

window.onload = () => {
    creerBoutons();
    document.getElementById('valider').addEventListener('click', valider);
};
