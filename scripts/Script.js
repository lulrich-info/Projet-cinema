import { getFilm, rechercherFilm } from './api.js';

const grilleFilms = document.getElementById('grille-films')
const grille2024 = document.getElementById('grille-2024')
const charger2024 = document.getElementById('btn-charger-2024')
const carte = document.getElementById('template-carte')

const IDS_TENDANCES = ['tt15239678', 'tt15398776', 'tt6263850', 'tt1160419']
let page2024 = 1

function afficherCarte(film, conteneur){
    const clone = carte.content.cloneNode(true);
    const img = clone.querySelector('.film-affiche');
    img.src = (film.Poster && film.Poster !== 'N/A') ? film.Poster : 'https://via.placeholder.com/300x450?text=Pas+d+affiche';
    clone.querySelector('.film-titre').textContent = film.Title;
    clone.querySelector('.film-annee').textContent = film.Year;
    clone.querySelector('.film-description').textContent = film.Plot || '';
    clone.querySelector('.film-lien').href = `movie.html?id=${film.imdbID}`;
    conteneur.appendChild(clone);
}


async function chargerTendances() {
    for(const id of IDS_TENDANCES){
        const film = await getFilm(id);
        afficherCarte(film, grilleFilms);
    }
}

async function chargerFilms2024() {
    const donnees = await rechercherFilm('movie', page2024, '2024');
    if (donnees.Response === 'True') {
        donnees.Search.forEach(film => afficherCarte(film, grille2024));
        page2024++;
    }
}
charger2024.addEventListener('click', chargerFilms2024)
chargerTendances();
chargerFilms2024();