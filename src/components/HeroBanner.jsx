import { Link } from "react-router-dom"
import { backdropUrl } from "../api/tmdb"

export default function HeroBanner({ movie }) {
  if (!movie) return null
  const backdrop = backdropUrl(movie.backdrop_path, "original")

  return (
    <section className="relative h-[70vh] min-h-105 w-full">
      {backdrop && (
        <img
          src={backdrop}
          alt={movie.title}
          className="h-full w-full object-cover object-top"
        />
      )}
      {/* gradients for readability */}
      <div className="absolute inset-0 bg-linear-to-r from-[#0b0b14] via-[#0b0b14]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#0b0b14] to-transparent" />

      <div className="absolute bottom-[18%] left-0 max-w-xl px-4 sm:px-10">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-lg sm:text-6xl">
          {movie.title}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-gray-300">
          <span className="font-semibold text-green-400">
            {Math.round((movie.vote_average || 0) * 10)}% Match
          </span>
          <span>{movie.release_date?.slice(0, 4)}</span>
        </div>
        <p className="mt-3 line-clamp-3 text-sm text-gray-200 sm:text-base">
          {movie.overview}
        </p>
        <div className="mt-5 flex gap-3">
          <Link
            to={`/movie/${movie.id}`}
            className="rounded-md bg-white px-6 py-2.5 font-semibold text-black transition hover:bg-gray-200"
          >
            ▶ Play
          </Link>
          <Link
            to={`/movie/${movie.id}`}
            className="rounded-md bg-gray-500/60 px-6 py-2.5 font-semibold text-white backdrop-blur transition hover:bg-gray-500/80"
          >
            ⓘ More Info
          </Link>
        </div>
      </div>
    </section>
  )
}