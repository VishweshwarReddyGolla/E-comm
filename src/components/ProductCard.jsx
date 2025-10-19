import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-img" />
      <h3 className="product-title">{product.title.slice(0, 30)}...</h3>
      <p className="product-price">₹{Math.round(product.price * 85)}</p>
      <p className="product-rating">⭐ {product.rating?.rate ?? 'N/A'}</p>
      <div className="product-btns">
        <button onClick={() => addToCart(product)} className="btn add-btn">
          Add to Cart
        </button>
        <Link to={`/products/${product.id}`} className="btn detail-btn">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;

