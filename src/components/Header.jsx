import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../App.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="page-header">
      {/* Main Logo Container */}
      <div className="header-branding">

        {/* 💥 NEW: Logo Placeholder Box 💥 */}
        <div className="logo-placeholder">A</div>

        {/* Company Name and Tagline */}
        <div className="header-logo-text">
          <span className="logo-name">Ava's Creation</span>
          <span className="logo-tagline">| Wooden Masks, Wall Hangings, Home decor items</span>
        </div>
      </div>

      {/* Navigation Links (No change) */}
      <nav className={`header-nav ${isOpen ? 'open' : ''}`}>
        {/* Home Page Link */}
        <Link to="/" onClick={toggleMenu}>Home</Link>

        {/* Products Page Link */}
        <Link to="/products" onClick={toggleMenu}>Products</Link>

        {/* Placeholder links that still use the old hash system for now */}
        <a href="#about" onClick={toggleMenu}>About Us</a>
        <a href="#find" onClick={toggleMenu}>Find Us</a>

        {/* 💥 NEW: Admin Login Link 💥 */}
        <Link to="/admin/login" className="admin-nav-link" onClick={toggleMenu}>
        Admin
        </Link>
      </nav>

      {/* Mobile Menu Button (No change) */}
      <button className="menu-toggle" onClick={toggleMenu}>
        {isOpen ? '✕' : '☰'}
      </button>
    </header>
  );
}