import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=ce1d37c8`)
      .then((res) => res.json())
      .then((data) => {
        setMovie(data);
      })
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <div className="max-w-6xl mx-auto p-10">

      <button
        onClick={() => navigate(-1)}
        className="mb-8 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">

        <img
          src={movie.Poster}
          alt={movie.Title}
          className="rounded-xl shadow-lg w-full"
        />

        <div>

          <h1 className="text-4xl font-bold mb-4">
            {movie.Title}
          </h1>

          <p className="text-yellow-500 text-xl mb-3">
            ⭐ IMDb Rating : {movie.imdbRating}
          </p>

          <p className="mb-2">
            📅 Year : {movie.Year}
          </p>

          <p className="mb-2">
            🎭 Genre : {movie.Genre}
          </p>

          <p className="mb-2">
            🎬 Director : {movie.Director}
          </p>

          <p className="mb-2">
            👨‍🎤 Actors : {movie.Actors}
          </p>

          <p className="mb-2">
            🌎 Country : {movie.Country}
          </p>

          <p className="mb-2">
            ⏱ Runtime : {movie.Runtime}
          </p>

          <p className="mt-6 leading-8 text-gray-700">
            {movie.Plot}
          </p>

          <p className="mt-6 text-gray-500">
            IMDb ID : {movie.imdbID}
          </p>

        </div>

      </div>
    </div>
  );
}