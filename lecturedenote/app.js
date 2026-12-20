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

function afficherSerie() {
    const serieDiv = document.getElementById('serie');
    SERIE.forEach(note => {
        const span = document.createElement('span');
        span.textContent = note;
        span.style.margin = '5px';
        serieDiv.appendChild(span);
    });
}

function valider() {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = 'Opération réussie';
}

window.onload = () => {
    creerBoutons();
    afficherSerie();
    document.getElementById('valider').addEventListener('click', valider);
};
