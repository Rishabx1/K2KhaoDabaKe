import './Footer.css';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="footer-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">K2 Khao Daba Ke</h2>
            <p className="footer-desc">
              Experience the authentic taste of Indo-Chinese cuisine in the heart of Lucknow. 
              We bring fiery woks and aromatic spices together.
            </p>
          </div>
          
          <div className="footer-contact">
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="contact-list">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>10/10, Sector 10, Indira Nagar, near Arvindo Park Road, Police Chowki, Lucknow, Uttar Pradesh 226016</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <a href="tel:09839011062">09839011062</a>
              </li>
              <li>
                <Clock size={20} className="contact-icon" />
                <span>Open Daily: 11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h3 className="footer-heading">Quick Links</h3>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="https://www.zomato.com/" target="_blank" rel="noopener noreferrer">Order on Zomato</a></li>
              <li><a href="https://www.swiggy.com/" target="_blank" rel="noopener noreferrer">Order on Swiggy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} K2 Khao Daba Ke. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
