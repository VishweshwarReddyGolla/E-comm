import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

const BillSection = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = subtotal > 1000 ? 100 : 0; // Example: ₹100 off over ₹1000
  const delivery = subtotal > 0 ? 50 : 0;     // Delivery fee logic
  const total = subtotal - discount + delivery;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.warn('Your cart is empty!');
      return;
    }
    toast.success('Order placed successfully!');
    clearCart();
  };

  return (
    <div className="bill-card">
      <h3>🧾 Bill Summary</h3>
      <div className="bill-line">Subtotal: ₹{subtotal.toFixed(2)}</div>
      <div className="bill-line discount">Discount: ₹{discount}</div>
      <div className="bill-line">Delivery Charges: ₹{delivery}</div>
      <hr />
      <div className="bill-line total">Total: ₹{total.toFixed(2)}</div>
      <button className="checkout-btn" onClick={() => navigate("/checkout")}>
  Checkout
</button>
    </div>
  );
};

export default BillSection;
