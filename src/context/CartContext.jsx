

import { toast } from 'react-toastify';

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // 🟢 Load from localStorage ONLY ONCE at mount
  useEffect(() => {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      setCartItems(JSON.parse(saved));
    }
  }, []);

  

  // 🟢 Save to localStorage WHENEVER cartItems change (after loading)
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems]);

  

  const addToCart = (product) => {
  const exists = cartItems.find((item) => item.id === product.id);
  if (exists) {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    toast.info(`${product.title.slice(0, 20)} quantity increased`, {
      icon: '🛒',
    });
  } else {
    setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success(`${product.title.slice(0, 20)} added to cart`, {
      icon: '🛍️',
    });
  }
};

  const removeFromCart = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

 const deleteFromCart = (id) => {
  const deletedItem = cartItems.find((item) => item.id === id);
  setCartItems((prev) => prev.filter((item) => item.id !== id));
  if (deletedItem) {
    toast.error(`${deletedItem.title.slice(0, 20)} removed from cart`, {
      icon: '❌',
    });
  }
};

const clearCart = () => {
  setCartItems([]);
  toast.warn('Cart cleared');
};

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, deleteFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
