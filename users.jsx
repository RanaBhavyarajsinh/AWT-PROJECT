import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './styles/users.css';

const Users = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    alert('Logged out successfully!');
  };

  return (

    <div className="users-container">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        
        {user ? (
          <>
            <span style={{ color: 'white', marginRight: '10px' }}>Welcome, {user.name}!</span>
            <button 
              onClick={handleLogout}
              style={{
                backgroundColor: '#e74c3c',
                color: 'white',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>

      <div className="banner">
        Welcome to RB E-Commerce
      </div>

      <div className="container">
        <h1>Your One-Stop Online Shopping Destination</h1>

        <p>
          RB E-Commerce offers a convenient and secure way to shop for the latest
          electronics and digital products from the comfort of your home. Customers
          can explore a wide range of high-quality items including smartphones,
          laptops, and wireless accessories. Our platform provides an easy browsing
          experience, detailed product information, and a smooth shopping process
          from product selection to checkout. With a focus on reliability,
          affordable pricing, and customer satisfaction, RB E-Commerce makes
          online shopping simple, fast, and enjoyable.
        </p>

        <Link to="/products">
          <button>Start Shopping</button>
        </Link>
      </div>
    </div>
  );
};

export default Users;
