import { Menu as MenuIcon, Phone } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo">
          <span className="logo-text">K2 Khao Daba Ke</span>
        </div>
        
        <div className="navbar-links">
          <a href="#hero" className="nav-link">Home</a>
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#footer" className="nav-link">Contact</a>
        </div>

        <div className="navbar-actions">
          <a href="tel:09839011062" className="btn btn-primary nav-phone-btn">
            <Phone size={18} style={{ marginRight: '8px' }} />
            09839011062
          </a>
          <button className="mobile-menu-btn" aria-label="Menu">
            <MenuIcon size={24} color="var(--on-background)" />
          </button>
        </div>
      </div>
    </nav>
  );
}
