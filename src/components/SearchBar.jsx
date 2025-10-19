// src/components/SearchBar.jsx
import { useFiltered } from "../context/FilteredContext";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useFiltered();

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
