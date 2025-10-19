import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();
  navigate('/success', { state: { fromCheckout: true } });
 // Navigate to Success page
};





  return (
    <div className="checkout-container">
      <h2>Order Summary</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input type="text" required />
        </div>
        <div className="form-group">
          <label>Address:</label>
          <textarea required />
        </div>
        <div className="form-group">
          <label>Phone:</label>
          <input type="tel" pattern="[0-9]{10}" required />
        </div>
        <div className="form-group">
          <label>Payment Method:</label>
          <select required>
            <option value="">Select</option>
            <option value="cod">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
          </select>
        </div>
        <button className="confirm-btn" type="submit">Confirm Order</button>
      </form>
    </div>
  );
};

export default Checkout;
