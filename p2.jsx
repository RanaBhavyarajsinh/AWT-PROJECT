import React from 'react';
import { Link } from 'react-router-dom';
import './styles/productDetails.css';

const P2 = () => {
  const handleAddCart = () => {
    alert("Laptop added to cart");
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
        <img src="p2.jpeg" alt="Laptop" />

        <div className="details">
          <h2>Laptop</h2>

          <p>
            This high-performance laptop is perfect for students, developers, and professionals.
            It delivers fast processing, smooth multitasking, and a sleek portable design.
            Ideal for coding, office work, streaming, and gaming.
          </p>

          <ul>
            <li>Intel Core i7 Processor</li>
            <li>16GB RAM</li>
            <li>512GB SSD Storage</li>
            <li>15.6 inch Full HD Display</li>
            <li>Lightweight Aluminum Body</li>
          </ul>

          <p className="price">₹55,000</p>

          <button onClick={handleAddCart}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default P2;
