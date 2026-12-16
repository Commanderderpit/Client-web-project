export default function SearchBar({ search, onSearchChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search products by title..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}