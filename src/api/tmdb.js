// TMDB API helpers — https://developer.themoviedb.org/docs
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = "https://api.themoviedb.org/3"

export const IMG_BASE = "https://image.tmdb.org/t/p"
export const posterUrl = (path, size = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : null
export const backdropUrl = (path, size = "w1280") =>
  path ? `${IMG_BASE}/${size}${path}`    : null

export const hasApiKey = Boolean(API_KEY)

async function request(path, params = {}) {
  if (!API_KEY) {
    throw new Error(
      "Missing TMDB API key. Add VITE_TMDB_API_KEY to .env.local and restart the dev server."
    )
  }
  const url = new URL(`${BASE_URL}${path}`  )
  
  url.searchParams.set("api_key", API_KEY)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.status_message || `TMDB error ${res.status}`)
  }
  return res.json()
}

// --- Lists (rows) ---
export const getTrending = (page = 1) =>
  request("/trending/movie/week", { page })
export const getPopular = (page = 1) => request("/movie/popular", { page })
export const getTopRated = (page = 1) => request("/movie/top_rated", { page })
export const getUpcoming = (page = 1) => request("/movie/upcoming", { page })
export const getNowPlaying = (page = 1) =>
  request("/movie/now_playing", { page })

// --- Genres ---
export const getGenres = () => request("/genre/movie/list")
export const discoverByGenre = (genreId, page = 1) =>
  request("/discover/movie", { with_genres: genreId, page, sort_by: "popularity.desc" })

// --- Search ---
export const searchMovies = (query, page = 1) =>
  request("/search/movie", { query, page, include_adult: false })

// --- Details ---
export const getMovieDetails = (id) =>
  request(`/movie/${id}`, { append_to_response: "credits,videos,similar" })