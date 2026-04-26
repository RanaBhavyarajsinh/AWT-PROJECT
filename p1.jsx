import React from 'react';
import { Link } from 'react-router-dom';
import './styles/productDetails.css';

const P1 = () => {
  const handleAddCart = () => {
    alert("Smartphone added to cart");
  };

  return (
    <div className="product-details-body">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <div className="container">
        <img src="p1.jpeg" alt="Smartphone" />

        <div className="details">
          <h2>Smartphone</h2>

          <p>
            A powerful smartphone designed for modern users. It features a high-resolution display,
            advanced camera system, fast processor, and long-lasting battery. Ideal for gaming,
            photography, video streaming, and everyday communication.
          </p>

          <ul>
            <li>6.5 inch Full HD Display</li>
            <li>128GB Storage</li>
            <li>5000mAh Battery</li>
            <li>48MP Camera</li>
            <li>5G Connectivity</li>
          </ul>

          <p className="price">₹18,999</p>

          <button onClick={handleAddCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default P1;
