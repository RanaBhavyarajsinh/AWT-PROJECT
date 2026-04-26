import React from 'react';
import { Link } from 'react-router-dom';
import './styles/products.css';

const Products = () => {

  const products = [
    {
      id: 1,
      name: 'Smartphone',
      image: 'p1.jpeg',
      description: 'A modern smartphone with a powerful processor, high-resolution camera, long battery life, and sleek design. Perfect for gaming, photography, and everyday communication.',
      price: '₹18,999',
      link: '/p1'
    },
    {
      id: 2,
      name: 'Laptop',
      image: 'p2.jpeg',
      description: 'High-performance laptop designed for productivity, programming, and entertainment. Features fast SSD storage, powerful processor, and a lightweight design for portability.',
      price: '₹55,000',
      link: '/p2'
    },
    {
      id: 3,
      name: 'Wireless Headphones',
      image: 'p3.jpeg',
      description: 'Experience crystal-clear sound with these wireless headphones. Includes noise cancellation, long battery life, and a comfortable design for music, calls, and gaming.',
      price: '₹2,999',
      link: '/p3'
    }
  ];

  return (
    <div className="products-body">
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <div className="container">
        <h2>Our Products</h2>

        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="price">{product.price}</div>
              <Link to={product.link}>
                <button>View</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
