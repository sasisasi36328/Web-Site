import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { posterUrl } from "../api/tmdb"

export default function MovieRow({ title, fetcher }) {
  const [movies, setMovies] = useState([])
  const [error, setError] = useState(null)
  const scroller = useRef(null)

  useEffect(() => {
    let active = true
    fetcher()
      .then((data) => active && setMovies(data.results || []))
      .catch((err) => active && setError(err.message))
    return () => {
      active = false
    }
  }, [fetcher])

  function scroll(dir) {
    const el = scroller.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" })
  }

  if (error) return null
  if (!movies.length) return null

  return (
    <section className="group/row relative px-4 py-4 sm:px-10">
      <h2 className="mb-2 text-lg font-bold text-gray-100">{title}</h2>

      <button
        onClick={() => scroll(-1)}
        className="absolute left-0 top-1/2 z-10 hidden h-24 w-10 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-white opacity-0 transition group-hover/row:opacity-100 sm:flex"
        aria-label="Scroll left"
      >
        ‹
      </button>

      <div
        ref={scroller}
        className="flex gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            className="group/card relative w-32 shrink-0 sm:w-40"
          >
            <div className="aspect-2/3 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10 transition duration-200 group-hover/card:scale-105 group-hover/card:ring-red-500/60">
              {movie.poster_path ? (
                <img
                  src={posterUrl(movie.poster_path, "w342")}
                  alt={movie.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-gray-500">
                  {movie.title}
                </div>
              )}
            </div>
            <p className="mt-1 line-clamp-1 text-xs text-gray-300">
              {movie.title}
            </p>
          </Link>
        ))}
      </div>

      <button
        onClick={() => scroll(1)}
        className="absolute right-0 top-1/2 z-10 hidden h-24 w-10 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-white opacity-0 transition group-hover/row:opacity-100 sm:flex"
        aria-label="Scroll right"
      >
        ›
      </button>
    </section>
  )
}