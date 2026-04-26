import React from 'react';
import { Link } from 'react-router-dom';
import './styles/productDetails.css';

const P3 = () => {
  const handleAddCart = () => {
    alert("Headphones added to cart");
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
        <img src="p3.jpeg" alt="Wireless Headphones" />

        <div className="details">
          <h2>Wireless Headphones</h2>

          <p>
            Enjoy immersive sound quality with these premium wireless headphones.
            Designed with noise-cancellation technology and comfortable ear cushions,
            they are perfect for music lovers, gamers, and professionals.
          </p>

          <ul>
            <li>Active Noise Cancellation</li>
            <li>30 Hour Battery Life</li>
            <li>Bluetooth 5.2</li>
            <li>Deep Bass Audio</li>
            <li>Lightweight & Comfortable</li>
          </ul>

          <p className="price">₹2,999</p>

          <button onClick={handleAddCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default P3;
