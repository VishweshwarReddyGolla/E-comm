import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext'; 
import { useEffect, useState } from 'react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p className="loading">Loading...</p>;

  return (
    <div className="product-detail">
      <div className="product-detail-img">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-detail-info">
        <h2>{product.title}</h2>
        <p className="price">₹{Math.round(product.price * 85)}</p>
        <p className="category">Category: {product.category}</p>
        <p className="description">{product.description}</p>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetail;


