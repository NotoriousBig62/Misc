document.addEventListener('DOMContentLoaded', () => {
    creerBoutons();
    creerSerie();
    initCompteur();
    initRejouer();
    initScore();
    initErreurs();
});

function initScore() {
    const scoreElement = document.getElementById('score');
    scoreElement.textContent = 'Score : 0';
}

function initErreurs() {
    const erreursElement = document.getElementById('erreurs');
    erreursElement.textContent = 'Erreurs : 0';
}

let score = 0;
let erreurs = 0;

function validerReponse() {
    const serie = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const reponse = document.getElementById('portee').textContent;
    const index = serie.indexOf(reponse);

    if (index !== -1) {
        score++;
        document.getElementById('score').textContent = 'Score : ' + score;
        document.getElementById('portee').textContent = serie[(index + 1) % serie.length];
        document.getElementById('portee').classList.add('correct');
        setTimeout(() => {
            document.getElementById('portee').classList.remove('correct');
        }, 1000);
    } else {
        erreurs++;
        document.getElementById('erreurs').textContent = 'Erreurs : ' + erreurs;
        document.getElementById('portee').classList.add('faux');
        setTimeout(() => {
            document.getElementById('portee').classList.remove('faux');
        }, 1000);
    }
}

document.getElementById('valider').addEventListener('click', validerReponse);

function afficherMessageFin() {
    const finElement = document.getElementById('fin');
    finElement.textContent = 'Bravo !';
}

let position = 0;

function creerSerie() {
    const serie = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const portee = document.getElementById('portee');
    portee.textContent = serie[position];
    position++;
    if (position === serie.length) {
        afficherMessageFin();
    }
}

function initRejouer() {
    document.getElementById('rejouer').addEventListener('click', () => {
        score = 0;
        erreurs = 0;
        position = 0;
        document.getElementById('score').textContent = 'Score : 0';
        document.getElementById('erreurs').textContent = 'Erreurs : 0';
        document.getElementById('fin').textContent = '';
        creerSerie();
    });
}

function creerBoutons() {
    const boutons = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const boutonsDiv = document.getElementById('boutons');
    boutons.forEach(bouton => {
        const button = document.createElement('button');
        button.textContent = bouton;
        button.addEventListener('click', () => {
            document.getElementById('portee').textContent = bouton;
        });
        boutonsDiv.appendChild(button);
    });
}

function initCompteur() {
    const compteur = document.getElementById('compteur');
    compteur.textContent = '0 / 7';
}
