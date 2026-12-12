const API_KEY = '6213e11f'
const BASE_URL = 'https://www.omdbapi.com/'

export async function getFilm(id){
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`)
    const data = await response.json()
    return data
}
export async function rechercherFilm(recherche, page = 1 , annee = ''){
    let url = `${BASE_URL}?apikey=${API_KEY}&s=${recherche}&plot=full&page=${page}`
    if (annee){ url += `&y=${annee}`}
    const response = await fetch(url)
    const data = await response.json()
    return data 
}