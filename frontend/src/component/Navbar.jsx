import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" className="logo-text">Food Item</Link>
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/About" className="nav-item">About</Link>
        <Link to="/Contact" className="nav-item">Contact</Link>
        <Link to="/Cart" className="nav-item">Cart</Link>
        <Link to="/Details" className="nav-item">Details</Link>
        <Link to="/addproduct" className="nav-item">Add Product</Link>
      </div>

      <div className="nav-indicator"></div>
    </nav>
  );
}

export default Navbar;
