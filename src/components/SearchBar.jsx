function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="flex gap-2 mb-6 justify-center">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a movie..."
        className="border rounded p-2 w-64"
      />
      <button
        onClick={onSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
