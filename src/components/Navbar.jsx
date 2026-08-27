import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Package, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center" style={{ position: 'relative' }}>
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <img src="/gopi.png" alt="Gopi Couriers Logo" />
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/track" className={({isActive}) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
              Tracking
            </NavLink>
          </li>
        </ul>
        
        <Link to="/track" className="btn btn-primary nav-btn-desktop">
          Track
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
