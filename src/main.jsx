import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import { FilteredProvider } from './context/FilteredContext';
import { LoginProvider } from "./context/LoginContext";


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <FilteredProvider>   {/* ✅ Correct usage */}
          <LoginProvider>
            <App />
          </LoginProvider>
        </FilteredProvider>
       </CartProvider>
     </BrowserRouter>
  </React.StrictMode>
)



