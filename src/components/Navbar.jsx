import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [term, setTerm] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    const q = term.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[#0b0b14]/95 shadow-lg backdrop-blur" : "bg-linear-to-b from-black/80 to-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-red-600"
        >
          REAFLIX
        </Link>

        <div className="hidden gap-5 text-sm text-gray-300 sm:flex">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <Link to="/genres" className="transition hover:text-white">
            Genres
          </Link>
        </div>

        <form onSubmit={handleSearch} className="ml-auto flex items-center">
          <input
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search…"
            className="w-32 rounded-l-md border border-white/15 bg-black/50 px-3 py-1.5 text-sm text-gray-100 placeholder-gray-500 outline-none transition focus:w-44 focus:border-red-500"
          />
          <button
            type="submit"
            className="rounded-r-md border border-l-0 border-white/15 bg-red-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Go
          </button>
        </form>
      </nav>
    </header>
  )
}