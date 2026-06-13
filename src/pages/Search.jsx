import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { searchMovies } from "../api/tmdb"
import MovieGrid from "../component/MovieGrid"

export default function Search() {
  const [params] = useSearchParams()
  const query = params.get("q") || ""
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) {
      setMovies([])
      setLoading(false)
      return
    }
    let active = true
    setLoading(true)
    setError(null)
    searchMovies(query)
      .then((data) => active && setMovies(data.results || []))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [query])

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-24 sm:px-10">
      <h1 className="mb-6 text-2xl font-bold text-white">
        {query ? `Results for "${query}"` : "Search for a movie"}
      </h1>
      {loading && <p className="py-20 text-center text-gray-400">Loading…</p>}
      {error && !loading && (
        <p className="py-20 text-center text-red-400">{error}</p>
      )}
      {!loading && !error && query && <MovieGrid movies={movies} />}
    </div>
  )
}