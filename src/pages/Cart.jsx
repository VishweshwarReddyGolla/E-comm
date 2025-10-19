// src/pages/Cart.jsx
// import React from 'react';
// import { useCart } from '../context/CartContext';
// import './Cart.css'; // Make sure to create and import this CSS file

// const Cart = () => {
//   const { cartItems, addToCart, removeFromCart, clearCart } = useCart();

//   const getTotal = () =>
//     cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

//   if (cartItems.length === 0) {
//     return <h2 className="cart-empty">🛒 Your cart is empty</h2>;
//   }

//   return (
//     <div className="cart-container">
//       <h2 className="cart-title">🛍️ Your Cart</h2>

//       <div className="cart-items">
//         {cartItems.map((item) => (
//           <div key={item.id} className="cart-item">
//             <div className="cart-details">
//               <h3>{item.name}</h3>
//               <p>₹{Math.round(item.price * 85)}</p>
//               <p>Quantity: {item.quantity}</p>
//               <div className="cart-actions">
//                 <button onClick={() => addToCart(item)}>➕</button>
//                 <button onClick={() => removeFromCart(item.id)}>➖</button>
//               </div>
//             </div>
//             <img src={item.image} alt={item.name} className="cart-image" />
//           </div>
//         ))}
//       </div>

//       <div className="cart-footer">
//         <h3>Total: ₹{Math.round(getTotal() * 85)}</h3>
//         <button onClick={clearCart} className="clear-cart-btn">Clear Cart 🧹</button>
//       </div>
//     </div>
//   );
// };

// export default Cart;



import React from 'react';
import { useCart } from '../context/CartContext';

import BillSection from './BillSection';

import './Cart.css';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, deleteFromCart, clearCart } = useCart();

  const getTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return <h2 className="cart-empty">🛒 Your cart is empty</h2>;
  }

  const handleDelete = (id, name) => {
    deleteFromCart(id);
    
  };

  const handleClear = () => {
    clearCart();
    
  };

  return (
  <div className="cart-page">
    <h2 className="cart-title">🛍️ Your Cart</h2>

    <div className="cart-container">
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="cart-details">
              <h3>{item.name}</h3>
              <p>₹{Math.round(item.price * 85)}</p>
              <p>Quantity: {item.quantity}</p>
              <div className="cart-actions">
                <button onClick={() => addToCart(item)}>➕</button>
                <button onClick={() => removeFromCart(item.id)}>➖</button>
                <button
                  className="delete-btn"
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this item?")) {
                      handleDelete(item.id, item.name);
                    }
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
            <img src={item.image} alt={item.name} className="cart-image" />
          </div>
        ))}
      </div>

      <div className="bill-section">
        <BillSection />
      </div>
    </div>
  </div>
);

};

export default Cart;
