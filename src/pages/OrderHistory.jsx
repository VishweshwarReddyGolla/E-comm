import { useEffect, useState } from 'react';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];
    setOrders(storedOrders);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>📜 Order History</h2>
      {orders.length === 0 ? (
        <p>No past orders found.</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
            <h3>Order ID: #{order.orderId}</h3>
            <p>Date: {order.date}</p>
            <h4>Items:</h4>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.quantity} - ₹{Math.round(item.price * 85)}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderHistory;
