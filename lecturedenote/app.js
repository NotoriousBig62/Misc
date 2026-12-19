document.addEventListener('DOMContentLoaded', () => {
    creerBoutons();
    creerSerie();
    initCompteur();
    initRejouer();
    majErreurs();
});

let erreurs = 0;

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

function majErreurs() {
    const erreursDiv = document.getElementById('erreurs');
    erreursDiv.textContent = `Erreurs : ${erreurs}`;
}

function validerReponse(note) {
    const serieDiv = document.getElementById('serie');
    const spans = serieDiv.getElementsByTagName('span');
    for (let i = 0; i < spans.length; i++) {
        if (spans[i].textContent === note) {
            spans[i].classList.add('bonne');
            majCompteur();
            return;
        }
    }
    erreurs++;
    majErreurs();
    spans[0].classList.add('faux');
    majCompteur();
}

function majCompteur() {
    const compteurDiv = document.getElementById('compteur');
    const serieDiv = document.getElementById('serie');
    const spans = serieDiv.getElementsByTagName('span');
    let compteur = 0;
    for (let i = 0; i < spans.length; i++) {
        if (spans[i].classList.contains('bonne')) {
            compteur++;
        }
    }
    compteurDiv.textContent = `${compteur} / 7`;
    if (compteur === spans.length) {
        afficherFin();
    }
}

function afficherFin() {
    const finDiv = document.getElementById('fin');
    finDiv.textContent = 'Bravo ! Vous avez terminé le jeu.';
}
