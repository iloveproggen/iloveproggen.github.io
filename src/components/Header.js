import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header>
      <nav className="container">
        <a href="/" className="logo">michelle gerwald</a>
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><a href="/apps">apps</a></li>
          <li><a href="/about">about me</a></li>
          <li><a href="/contact">contact</a></li>
        </ul>
        <div className={`burger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
