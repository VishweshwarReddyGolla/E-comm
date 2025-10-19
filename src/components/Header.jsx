// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import './Header.css';

// const Header = () => {
//   const { cartItems } = useCart();
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <header className="header">
//       <div className="logo">
//         <h1>E-comm</h1>
//       </div>

//       <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//         <span className="bar"></span>
//         <span className="bar"></span>
//         <span className="bar"></span>
//       </button>

//       <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
//         <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
//         <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
//         <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart ({cartItems.length})</Link>
//         <Link to="/orders">Order History</Link>
//       </nav>
//     </header>
//   );
// };

// export default Header;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLogin } from "../context/LoginContext";
import "./Header.css";

const Header = () => {
  const { cartItems } = useCart();
  const { user, logout } = useLogin();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="logo">
        <h1>E-comm</h1>
      </div>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart ({cartItems.length})</Link>
        <Link to="/orders" onClick={() => setMenuOpen(false)}>Order History</Link>

        {user ? (
  <>
    <span className="user-name">Hi, {user.name}</span>
    <button className="logout-btn" onClick={handleLogout}>Logout</button>
  </>
) : (
  <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
)}

      </nav>
    </header>
  );
};

export default Header;
