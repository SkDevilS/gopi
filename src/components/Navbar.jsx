import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Package } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <Link to="/" className="nav-logo">
          <img src="/gopi.png" alt="Gopi Couriers Logo" />

        </Link>
        
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/track" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
              Tracking
            </NavLink>
          </li>
        </ul>
        
        <Link to="/track" className="btn btn-primary" style={{ display: 'none' }} id="mobile-track-btn">
          Track
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
