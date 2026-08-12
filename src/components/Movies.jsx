import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

export default function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://www.omdbapi.com/?s=don&apikey=ce1d37c8")
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.Search);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold text-center mb-10">
        Popular Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}

      </div>

    </div>
  );
}