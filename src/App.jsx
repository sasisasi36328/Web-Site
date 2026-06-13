import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Search from "./pages/Search"
import Genres from "./pages/Genres"
import Genre from "./pages/Genre"
import MovieDetails from "./pages/MovieDetails"
import MovieGrid from "./components/MovieGrid";

function App() {
  return (
    <>
      <Navbar />


      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/search" element={<Search />} />
        <Route path="/genres" element={<Genres />} /> */}
        <Route path="/genre/:id" element={<Genre />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </>
  )
}

export default App