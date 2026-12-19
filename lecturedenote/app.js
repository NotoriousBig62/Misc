document.addEventListener('DOMContentLoaded', () => {
    creerBoutons();
    creerSerie();
    initCompteur();
    initRejouer();
});

function creerBoutons() {
    const boutonsDiv = document.getElementById('boutons');
    ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].forEach(note => {
        const bouton = document.createElement('button');
        bouton.textContent = note;
        bouton.addEventListener('click', () => {
            validerReponse(note);
        });
        boutonsDiv.appendChild(bouton);
    });
}

function creerSerie() {
    const serieDiv = document.getElementById('serie');
    ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].forEach(note => {
        const span = document.createElement('span');
        span.textContent = note;
        span.classList.add('note');
        serieDiv.appendChild(span);
    });
}

function initCompteur() {
    let compteur = 0;
    const compteurDiv = document.getElementById('compteur');
    compteurDiv.textContent = `${compteur} / 7`;
    return compteurDiv;
}

function initRejouer() {
    const rejouerBtn = document.getElementById('rejouer');
    rejouerBtn.addEventListener('click', () => {
        location.reload();
    });
}

function validerReponse(note) {
    const serieSpans = document.querySelectorAll('#serie span');
    const index = Array.from(serieSpans).indexOf(document.querySelector(`span.note:not(.courante)`));
    if (index !== -1 && serieSpans[index].textContent === note) {
        serieSpans[index].classList.add('courante');
        serieSpans[index].classList.add('bonne');
        majScore();
    } else {
        serieSpans[index].classList.add('courante');
        serieSpans[index].classList.add('faux');
    }
}

function majScore() {
    const scoreDiv = document.getElementById('score');
    const score = parseInt(scoreDiv.textContent.split(' : ')[1]);
    scoreDiv.textContent = `Score : ${score + 1}`;
}
