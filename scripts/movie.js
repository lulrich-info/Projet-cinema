import { getFilm } from "./api.js";

const params = new URLSearchParams(window.location.search);
const id = params.get('id');
const filmTitre = document.getElementById('film-titre');
const filmAffiche = document.getElementById('film-affiche');
const filmResume = document.getElementById('film-resume');
const filmGenre = document.getElementById('film-genre');
const filmNotes = document.getElementById('film-notes');
const filmActeurs = document.getElementById('film-acteurs');
const filmDvd = document.getElementById('film-dvd');

function formaterDateFR(dateString) {
    if (!dateString || dateString === 'N/A') return 'Non disponible';
    return new Date(dateString).toLocaleDateString('fr-FR');
}

async function afficherDetails(){
    if (!id){
        filmTitre.textContent = 'Aucun film selectionné';
        return;
    }
    const film = await getFilm(id);
    if (film.Response === 'True'){
        filmTitre.textContent = film.Title;
        filmAffiche.src = (film.Poster && film.Poster !== 'N/A') ? film.Poster : 'https://via.placeholder.com/300x450?text=Pas+d+affiche';
        filmResume.textContent = film.Plot;
        filmGenre.textContent = film.Genre;
        filmActeurs.textContent = film.Actors;
        filmDvd.textContent = formaterDateFR(film.DVD)
        film.Rantings.forEach(note => {
            const li = document.createElement('li');
            li.textContent = `${note.Source} : ${note.Value};`
            filmNotes.appendChild(li)
        })
        
    }
}

afficherDetails()
