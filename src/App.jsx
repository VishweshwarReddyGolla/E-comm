// import { Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import Products from './pages/Products';
// import ProductDetail from './pages/ProductDetail';
// import Cart from './pages/Cart';

// import Header from './components/Header';
// import Checkout from './pages/Checkout';
// import OrderSuccess from './pages/OrderSuccess';
// import OrderHistory from './pages/OrderHistory';



// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";


// function App() {
//   return (
//     <div className="app">

//       <Header />
//       <ToastContainer position="top-right" autoClose={2000} />
   
//       <Routes>
//         <Route path="/" element={<Home />} />                      {/* Default Page */}
//         <Route path="/products" element={<Products />} />          {/* Product Listing */}
//         <Route path="/products/:id" element={<ProductDetail />} /> {/* Product Detail */}
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/checkout" element={<Checkout />} />
//         <Route path="/success" element={<OrderSuccess />} />
//         <Route path="/orders" element={<OrderHistory />} />
        
        
//       </Routes>
//     </div>
//   );
// }

// export default App;



import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Header from "./components/Header";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";
import Login from "./pages/Login"; // ✅ New Login Page
import PrivateRoute from "./components/PrivateRoute"; // ✅ Protect Routes

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <div className="app">
      <Header />
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>
        <Route path="/" element={<Home />} /> {/* Default Page */}
        <Route path="/products" element={<Products />} /> {/* Product Listing */}
        <Route path="/products/:id" element={<ProductDetail />} /> {/* Product Detail */}
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route path="/success" element={<OrderSuccess />} />
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} /> {/* ✅ Login Page */}
      </Routes>
    </div>
  );
}

export default App;
