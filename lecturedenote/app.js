const SERIE = ["Do","Ré","Mi","Fa","Sol","La","Si"];
let position = 0;
let bonnesReponses = 0;
let score = 0;

function creerBoutons() {
    const boutons = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const boutonsDiv = document.getElementById('boutons');

    boutons.forEach(boutonText => {
        const bouton = document.createElement('button');
        bouton.textContent = boutonText;
        bouton.addEventListener('click', () => {
            const messageDiv = document.getElementById('message');
            if (boutonText === SERIE[position]) {
                bonnesReponses++;
                score++;
                messageDiv.textContent = 'Note correcte';
                bouton.classList.add('correct');
                bouton.classList.remove('current');
            } else {
                messageDiv.textContent = 'Note incorrecte';
                bouton.classList.add('incorrect');
                bouton.classList.remove('current');
            }
            deplacerSurbrillance();
            document.getElementById('compteur').textContent = `${bonnesReponses}/7`;
            document.getElementById('score').textContent = `Score : ${score}`;
            position++;
            if (position >= SERIE.length) {
                document.getElementById('valider').hidden = false;
            }
        });
        boutonsDiv.appendChild(bouton);
    });
}

function afficherSerie() {
    const serieDiv = document.getElementById('serie');
    SERIE.forEach((note, index) => {
        const span = document.createElement('span');
        span.textContent = note;
        span.style.margin = '5px';
        if (index === position) {
            span.classList.add('current');
        }
        if (index === position - 1) {
            span.classList.add('courante');
        }
        serieDiv.appendChild(span);
    });
}

function valider() {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = 'Opération réussie';
    messageDiv.classList.add('fin');
}

function deplacerSurbrillance() {
    const spans = document.querySelectorAll('#serie span');
    spans.forEach(span => span.classList.remove('current'));
    spans[position].classList.add('current');
}

function mettreAJourScore() {
    document.getElementById('score').textContent = `Score : ${score}`;
}

window.onload = () => {
    creerBoutons();
    afficherSerie();
    document.getElementById('valider').addEventListener('click', valider);
};
