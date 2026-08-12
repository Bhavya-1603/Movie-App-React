import { NavLink } from "react-router-dom";
import SearchBar from "./SearchBar";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold tracking-wide"
        >
          🎬 MovieApp
        </NavLink>

        {/* Navigation Links */}
        <ul className="flex items-center gap-8 text-lg">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-semibold"
                  : "hover:text-blue-400 transition-colors duration-300"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/movies"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-semibold"
                  : "hover:text-blue-400 transition-colors duration-300"
              }
            >
              Movies
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400 font-semibold"
                  : "hover:text-blue-400 transition-colors duration-300"
              }
            >
              Favorites
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}