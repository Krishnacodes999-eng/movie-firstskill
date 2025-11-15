const BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

async function fetchJson(url: string) {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('Failed to fetch ' + url + ' — ' + res.status)
  }
  return res.json()
}

export async function fetchPopular() {
  return fetchJson(`${BASE}/movie/popular?api_key=${API_KEY}`)
}

export async function fetchTopRated() {
  return fetchJson(`${BASE}/movie/top_rated?api_key=${API_KEY}`)
}

export async function fetchNowPlaying() {
  return fetchJson(`${BASE}/movie/now_playing?api_key=${API_KEY}`)
}

export async function fetchMovieById(id: string) {
  return fetchJson(`${BASE}/movie/${id}?api_key=${API_KEY}`)
}
