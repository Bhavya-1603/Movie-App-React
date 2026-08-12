import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">

        <h2 className="text-xl font-bold">
          {movie.Title}
        </h2>

        <p className="text-gray-600 mt-2">
          📅 {movie.Year}
        </p>

        <Link
          to={`/movie/${movie.imdbID}`}
          state={movie}
          className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}