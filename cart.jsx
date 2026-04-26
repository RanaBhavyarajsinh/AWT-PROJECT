import React from 'react';
import { Link } from 'react-router-dom';
import './styles/cart.css';

const Cart = () => {
  return (
    <div className="cart-body">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <div className="container">
        <h2>Your Shopping Cart</h2>

        <p className="empty">Your cart is empty.</p>

        <br />

        <Link to="/products">
          <button className="continue-btn">
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
