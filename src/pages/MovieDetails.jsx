import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMovieDetails, backdropUrl, posterUrl } from "../api/tmdb"
import MovieGrid from "../component/MovieGrid"

export default function MovieDetails() {
  const { id } = useParams()
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    window.scrollTo(0, 0)

    getMovieDetails(id)
      .then((data) => active && setDetails(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false))

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return <p className="py-32 text-center text-gray-400">Loading…</p>
  }
  if (error) {
    return <p className="py-32 text-center text-red-400">{error}</p>
  }

  const backdrop = backdropUrl(details.backdrop_path, "original")
  const trailer = details.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  )
  const cast = details.credits?.cast?.slice(0, 8) || []
  const similar = details.similar?.results?.slice(0, 10) || []

  return (
    <div className="min-h-screen">
      {/* Backdrop banner */}
      <div className="relative h-72 w-full overflow-hidden sm:h-[28rem]">
        {backdrop && (
          <img src={backdrop} alt="" className="h-full w-full object-cover object-top" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-[#0b0b14] via-[#0b0b14]/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0b0b14]/80 to-transparent" />
      </div>

      <div className="mx-auto -mt-32 max-w-5xl px-4 pb-16 sm:flex sm:gap-8">
        {details.poster_path && (
          <img
            src={posterUrl(details.poster_path, "w342")}
            alt={details.title}
            className="relative mx-auto w-44 shrink-0 rounded-xl ring-1 ring-white/10 sm:mx-0"
          />
        )}

        <div className="mt-6 min-w-0 sm:mt-36">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            {details.title}
          </h1>
          {details.tagline && (
            <p className="mt-1 italic text-gray-400">{details.tagline}</p>
          )}

          <p className="mt-3 text-sm text-gray-300">
            <span className="font-semibold text-green-400">
              {Math.round((details.vote_average || 0) * 10)}% Match
            </span>{" "}
            · {details.release_date?.slice(0, 4)} ·{" "}
            {details.runtime ? `${details.runtime} min` : "—"} · ★{" "}
            {details.vote_average?.toFixed(1)} (
            {details.vote_count?.toLocaleString()} votes)
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {details.genres?.map((g) => (
              <span
                key={g.id}
                className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-200"
              >
                {g.name}
              </span>
            ))}
          </div>

          {trailer && (
            <a
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block rounded-md bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-500"
            >
              ▶ Watch Trailer
            </a>
          )}

          <h2 className="mt-6 text-lg font-semibold text-white">Overview</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-gray-300">
            {details.overview || "No overview available."}
          </p>

          {cast.length > 0 && (
            <>
              <h2 className="mt-6 text-lg font-semibold text-white">
                Top Cast
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {cast.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-lg bg-white/5 p-3 text-sm ring-1 ring-white/10"
                  >
                    <p className="font-medium text-gray-100">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.character}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {similar.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-10">
          <h2 className="mb-4 text-xl font-bold text-white">More Like This</h2>
          <MovieGrid movies={similar} />
        </div>
      )}
    </div>
  )
}