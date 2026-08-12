import React from "react"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import SearchBar from "./components/SearchBar"
import Movies from "./components/Movies"
import MovieCard from "./components/MovieCard"
import MovieDetails from "./components/MovieDetails"
import Favorites from "./components/Favorites"
import { Routes, Route, Link } from 'react-router-dom'
import NotFound from './components/NotFound'

function App() {
  
  return (
    <>
      <Navbar />
      {/* <Home />
      <SearchBar />
      <Favorites /> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
