import { Link } from "react-router-dom"
import { posterUrl } from "../api/tmdb"

export default function MovieCard({ movie }) {
  const poster = posterUrl(movie.poster_path)
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—"
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white/5 text-left ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-amber-400/50"
    >
      <div className="relative aspect-2/3 w-full overflow-hidden bg-white/5">
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-gray-500">
            No image
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-md bg-black/70 px-2 py-1 text-xs font-bold text-amber-400">
          ★ {rating}
        </span>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-1 font-semibold text-gray-100">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-400">{year}</p>
      </div>
    </Link>
  )
}