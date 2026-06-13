import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getGenres } from "../api/tmdb"

// playful gradient palette cycled across genre cards
const GRADIENTS = [
  "from-red-600 to-rose-800",
  "from-indigo-600 to-purple-800",
  "from-emerald-600 to-teal-800",
  "from-amber-500 to-orange-700",
  "from-sky-600 to-blue-800",
  "from-pink-600 to-fuchsia-800",
]

export default function Genres() {
  const [genres, setGenres] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    getGenres()
      .then((data) => active && setGenres(data.genres || []))
      .catch((err) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="mx-auto min-h-screen max-w-7xl px-4 pb-12 pt-24 sm:px-10">
      <h1 className="mb-6 text-2xl font-bold text-white">Browse by Genre</h1>
      {error && <p className="text-red-400">{error}</p>}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {genres.map((g, i) => (
          <Link
            key={g.id}
            to={`/genre/${g.id}?name=${encodeURIComponent(g.name)}`}
            className={`flex h-24 items-center justify-center rounded-xl bg-linear-to-br ${
              GRADIENTS[i % GRADIENTS.length]
            } text-lg font-bold text-white shadow-lg transition hover:scale-105`}
          >
            {g.name}
          </Link>
        ))}
      </div>
    </div>
  )
}