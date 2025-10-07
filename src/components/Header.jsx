import React, { useState } from 'react';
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
        <a href="#home">Home</a>
        <a href="#about">About Us</a>
        <a href="#find">Find Us</a>
      </nav>

      {/* Mobile Menu Button (No change) */}
      <button className="menu-toggle" onClick={toggleMenu}>
        {isOpen ? '✕' : '☰'}
      </button>
    </header>
  );
}