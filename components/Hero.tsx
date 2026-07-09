import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-container animate-fade-in">
        <h1 className="hero-title">
          Authentic Indo-Chinese <br />
          <span className="hero-highlight">Flavors of Lucknow</span>
        </h1>
        <p className="hero-subtitle">
          Experience the best of both worlds with our signature Momos, fiery Noodles, and rich Indian Curries at K2 Khao Daba Ke.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn btn-primary hero-btn">Explore Menu</a>
          <a href="https://www.zomato.com/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary hero-btn">
            Order on Zomato
          </a>
          <a href="https://www.swiggy.com/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary hero-btn">
            Order on Swiggy
          </a>
        </div>
        <div className="hero-info">
          <div className="info-badge">
            <span className="label">Dine-in</span>
          </div>
          <div className="info-badge">
            <span className="label">Takeaway</span>
          </div>
          <div className="info-badge">
            <span className="label">Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
