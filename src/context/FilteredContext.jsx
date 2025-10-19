// src/context/FilteredContext.jsx
// import { createContext, useContext, useState } from "react";

// const FilteredContext = createContext();

// export const FilteredProvider = ({ children }) => {
//   const [categoryFilters, setCategoryFilters] = useState([]);
//   const [ratingFilter, setRatingFilter] = useState(null);

//   return (
//     <FilteredContext.Provider
//       value={{ categoryFilters, setCategoryFilters, ratingFilter, setRatingFilter }}
//     >
//       {children}
//     </FilteredContext.Provider>
//   );
// };

// export const useFiltered = () => useContext(FilteredContext);


// src/context/FilteredContext.jsx
import { createContext, useContext, useState } from "react";

const FilteredContext = createContext();

export const FilteredProvider = ({ children }) => {
  const [categoryFilters, setCategoryFilters] = useState([]);
  const [ratingFilter, setRatingFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");

   

  return (
    <FilteredContext.Provider
      value={{
        categoryFilters,
        setCategoryFilters,
        ratingFilter,
        setRatingFilter,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
      }}
    >
      {children}
    </FilteredContext.Provider>
  );
};

export const useFiltered = () => useContext(FilteredContext);
