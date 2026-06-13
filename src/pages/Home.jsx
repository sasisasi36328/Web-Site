import { useEffect, useState } from "react"
import {
  getTrending,
  getPopular,
  getTopRated,
  getUpcoming,
  getNowPlaying,
  hasApiKey,
} from "../api/tmdb"
import HeroBanner from "../component/HeroBanner"
import MovieRow from "./component/MovieRow"

const ROWS = [
  { title: "🔥 Trending This Week", fetcher: () => getTrending() },
  { title: "Popular on NETFLIX", fetcher: () => getPopular() },
  { title: "Top Rated", fetcher: () => getTopRated() },
  { title: "Now Playing", fetcher: () => getNowPlaying() },
  { title: "Coming Soon", fetcher: () => getUpcoming() },
]

export default function Home() {
  const [featured, setFeatured] = useState(null)

  useEffect(() => {
    let active = true
    getTrending()
      .then((data) => {
        const list = data.results || []
        if (active && list.length) {
          // pick a featured title that has a backdrop
          const pick = list.find((m) => m.backdrop_path) || list[0]
          setFeatured(pick)
        }
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  if (!hasApiKey) {
    return (
      <div className="px-4 pt-24">
        <div className="mx-auto max-w-xl rounded-lg border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
          No API key found. Add <code>VITE_TMDB_API_KEY</code> to{" "}
          <code>.env.local</code> and restart <code>npm run dev</code>.
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-12">
      <HeroBanner movie={featured} />
      <div className="relative z-10 -mt-16 space-y-2">
        {ROWS.map((row) => (
          <MovieRow key={row.title} title={row.title} fetcher={row.fetcher} />
        ))}
      </div>
    </div>
  )
}