import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  function handleSearch() {
    console.log(search);
  }

  return (
    <div className="flex gap-3">
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-lg px-4 py-2 w-72 text-black"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-500 px-4 py-2 rounded-lg text-white hover:bg-blue-600 transition"
      >
        Search
      </button>
    </div>
  );
}