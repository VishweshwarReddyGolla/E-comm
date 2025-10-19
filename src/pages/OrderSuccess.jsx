// import { useNavigate } from 'react-router-dom';
// import { useCart } from '../context/CartContext';

// const OrderSuccess = () => {

//   const navigate = useNavigate();

//   const handleBackToHome = () => {
    
//     navigate('/'); // Navigate to Home
//   };

//   return (
//     <div>
//       <h1>Order Placed Successfully!</h1>
//       <button onClick={handleBackToHome}>Back to Home</button>
//     </div>
//   );
// };

// export default OrderSuccess;


import { useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const OrderSuccess = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const hasCleared = useRef(false);  // ✅ Prevent multiple clears

  const orderId = Math.floor(Math.random() * 1000000);

  useEffect(() => {
    if (location.state?.fromCheckout && !hasCleared.current) {
      if (cartItems.length > 0) {
        const existingOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];

        const newOrder = {
          orderId,
          items: [...cartItems],
          date: new Date().toLocaleString(),
        };

        const updatedOrders = [...existingOrders, newOrder];
        localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));

        clearCart();  // 🟢 Clear AFTER saving
        hasCleared.current = true;  // 🛑 Prevent Re-run
      }
    }
  }, [location.state, cartItems, clearCart, orderId]);

  return (
    <div>
      <h1>Order Placed Successfully!</h1>
      <p>Your Order ID: #{orderId}</p>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
};

export default OrderSuccess;
