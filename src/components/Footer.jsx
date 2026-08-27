import React from 'react';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>Gopi Couriers</h3>
            <p>Fast, reliable, and secure courier services across the country. Your parcel is our priority.</p>
          </div>
          <div>
            <h3>Quick Links</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><Link to="/" style={{ color: '#94A3B8' }}>Home</Link></li>
              <li><Link to="/about" style={{ color: '#94A3B8' }}>About Us</Link></li>
              <li><Link to="/track" style={{ color: '#94A3B8' }}>Track Package</Link></li>
              <li><Link to="/faq" style={{ color: '#94A3B8' }}>FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><Link to="/terms" style={{ color: '#94A3B8' }}>Terms & Conditions</Link></li>
              <li><Link to="/privacy" style={{ color: '#94A3B8' }}>Privacy Policy</Link></li>
              <li><Link to="/policy" style={{ color: '#94A3B8' }}>Refund & Shipping Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3>Contact Us</h3>
            <p><MapPin size={18} /> Janakpuri, New Delhi</p>
            <p>
              <Mail size={18} /> 
              <a href="mailto:support@gopicouriers.store" style={{ color: 'var(--accent)' }}>
                support@gopicouriers.store
              </a>
            </p>
            <p><Clock size={18} /> Mon - Sat: 9:00 AM - 8:00 PM</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Gopi Couriers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
