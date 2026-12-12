import { rechercherFilm } from "./api.js";
const champRecherche = document.getElementById('champ-recherche');
const messageInfo = document.getElementById('message-info');
const resultatsRecherche = document.getElementById('resultats-recherche');
const chargerPlus = document.getElementById('btn-charger-plus');
const carte = document.getElementById('template-carte');

let motCle = '';
let page = 1;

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

async function chercher(nouvelleRecherche = true){
    if (nouvelleRecherche){
    page = 1;
    resultatsRecherche.innerHTML = ''
    }
    const donnees = await rechercherFilm(motCle, page);
    if (donnees.Response ==='True'){
        donnees.Search.forEach(film => {
            afficherCarte(film, resultatsRecherche)
        });
        page++;
        chargerPlus.style.display = 'block';
        messageInfo.textContent = ''
    }
    else{
        messageInfo.textContent = 'Aucun film trouvé';
    }
}

 champRecherche.addEventListener('input',() =>{
    motCle = champRecherche.value
    chercher(true)
 }
)
 

chargerPlus.addEventListener('click', () => chercher(false))