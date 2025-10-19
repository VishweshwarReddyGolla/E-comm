// src/components/ProductFilters.jsx
// import { useFiltered } from "../context/FilteredContext";



// const categories = ["men's clothing", "women's clothing", "jewelery", "electronics"];

// const ratings = [4, 3, 2, 1];

// const ProductFilters = () => {
//   const { categoryFilters, setCategoryFilters, ratingFilter, setRatingFilter } = useFiltered();

//   const handleCategoryChange = (cat) => {
//     if (categoryFilters.includes(cat)) {
//       setCategoryFilters(categoryFilters.filter((c) => c !== cat));
//     } else {
//       setCategoryFilters([...categoryFilters, cat]);
//     }
//   };

//   return (
//   <div className="filters">
//     <h3>Category</h3>
//     {categories.map((cat) => (
//       <label key={cat}>
//         <input
//           type="checkbox"
//           checked={categoryFilters.includes(cat)}
//           onChange={() => handleCategoryChange(cat)}
//         />
//         {cat.replace(/^\w/, c => c.toUpperCase())}
//       </label>
//     ))}

//     <h3>Ratings</h3>
//     {ratings.map((r) => (
//       <label key={r}>
//         <input
//           type="radio"
//           name="rating"
//           checked={ratingFilter === r}
//           onChange={() => setRatingFilter(r)}
//         />
//         {r} ★ & up
//       </label>
//     ))}

//     {/* Clear All Filters Button */}
//     <button
//       className="clear-button"
//       onClick={() => {
//         setCategoryFilters([]);
//         setRatingFilter(null);
//       }}
//     >
//       Clear All Filters
//     </button>
//   </div>
// );

  
// };

// export default ProductFilters;


// src/components/ProductFilters.jsx
import { useFiltered } from "../context/FilteredContext";


const categories = ["Men", "Women", "Clothing", "Accessories", "Footwear"];
const ratings = [4, 3, 2, 1];

const ProductFilters = () => {
  const {
    categoryFilters,
    setCategoryFilters,
    ratingFilter,
    setRatingFilter,
    sortOption,
    setSortOption,
  } = useFiltered();

  const toggleCategory = (cat) => {
    setCategoryFilters((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

   const clearFilters = () => {
    setCategoryFilters([]);
    setRatingFilter(null);
  };

  return (
    <div className="filters">
      <h3>Category</h3>
      {categories.map((cat) => (
        <label key={cat}>
          <input
            type="checkbox"
            checked={categoryFilters.includes(cat)}
            onChange={() => toggleCategory(cat)}
          />
          {cat}
        </label>
      ))}

      <h3>Ratings</h3>
      {ratings.map((r) => (
        <label key={r}>
          <input
            type="radio"
            name="rating"
            checked={ratingFilter === r}
            onChange={() => setRatingFilter(r)}
          />
          {r} ★ & up
        </label>
      ))}

      <button className="clear-button" onClick={clearFilters}>
        Clear Filters
      </button>

      <h3>Sort By</h3>
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="default">Default</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
        <option value="rating">Rating: High to Low</option>
      </select>
    </div>
  );
};

export default ProductFilters;
