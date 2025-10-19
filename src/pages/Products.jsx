// import { useEffect, useState } from 'react';
// import ProductCard from '../components/ProductCard';
// import './Products.css'; // Create this CSS file

// const Products = () => {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch('https://fakestoreapi.com/products')
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   return (
//     <section className="products-section">
//       <h2 className="products-title">Explore Our Collection</h2>
//       <div className="product-grid">
//         {products.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Products;



// import { useEffect, useState } from "react";
// import ProductCard from "../components/ProductCard";
// import ProductFilters from "../components/ProductFilters";
// import { useFiltered } from "../context/FilteredContext";
// import "./Products.css";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const { categoryFilters, ratingFilter } = useFiltered();

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data));
//   }, []);

//   const filteredProducts = products.filter((product) => {
//     const matchesCategory =
//       categoryFilters.length === 0 ||
//       categoryFilters.some((cat) =>
//         product.category.toLowerCase().includes(cat.toLowerCase())
//       );

//     const matchesRating =
//       ratingFilter === null || Math.floor(product.rating?.rate) >= ratingFilter;

//     return matchesCategory && matchesRating;
//   });

//   return (
//     <section className="products-section">
//       <h2 className="products-title">Explore Our Collection</h2>
//       <div className="products-container">
//         <aside className="sidebar">
//           <ProductFilters />
//         </aside>
//         <main className="product-grid">
//           {filteredProducts.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </main>
//       </div>
//     </section>
//   );
// };

// export default Products;



// src/pages/Products.jsx
import { useEffect, useState } from "react";
import { useFiltered } from "../context/FilteredContext";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import SearchBar from "../components/SearchBar";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const {
    categoryFilters,
    ratingFilter,
    searchQuery,
    sortOption,
  } = useFiltered();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const matchCategory =
        categoryFilters.length === 0 ||
        categoryFilters.some((cat) =>
          product.category.toLowerCase().includes(cat.toLowerCase())
        );

      const matchRating =
        ratingFilter === null ||
        Math.floor(product.rating?.rate) >= ratingFilter;

      const matchSearch =
        searchQuery.trim() === "" ||
        product.title.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchRating && matchSearch;
    })
    .sort((a, b) => {
      if (sortOption === "lowToHigh") return a.price - b.price;
      if (sortOption === "highToLow") return b.price - a.price;
      if (sortOption === "rating") return b.rating.rate - a.rating.rate;
      return 0; // default
    });

  return (
    <section className="products-section">
      <h2 className="products-title">Explore Our Collection</h2>
      <SearchBar />
      <div className="products-container">
        <aside className="sidebar">
          <ProductFilters />
        </aside>
        <main className="product-grid">
          {filteredProducts.length === 0 ? (
            <p>No products match your filters.</p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </main>
      </div>
    </section>
  );
};

export default Products;
