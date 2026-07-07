export default function Hero() {
  return (
    <section id="home" style={{ padding: 0 }}>
      <div className="hero-float" style={{ top: '15%', left: '5%', animationDelay: '0s' }}>🍔</div>
      <div className="hero-float" style={{ top: '25%', right: '8%', animationDelay: '1.5s' }}>🍟</div>
      <div className="hero-float" style={{ bottom: '25%', left: '10%', animationDelay: '3s' }}>🥤</div>
      <div className="hero-float" style={{ bottom: '30%', right: '5%', animationDelay: '2s' }}>🥪</div>
      
      <div className="hero-content">
        <div className="hero-badge">Est. in Your Neighbourhood</div>
        <h1 className="hero-title">BREAK TIME</h1>
        <p className="hero-sub">Good Food &nbsp;•&nbsp; Great Taste &nbsp;•&nbsp; Good Time</p>
        <div className="hero-delivery">🚚 Delivery Available &nbsp;|&nbsp; Open 4PM – 10PM Daily</div>
        <div className="hero-btns">
          <a href="#menu" className="btn-gold">View Menu</a>
          <a href="https://wa.me/916380697419?text=Hello%20Break%20Time!%20%F0%9F%8D%94%E2%9C%A8%0A%0AI'd%20like%20to%20place%20an%20order!%20Please%20share%20today's%20specials%20or%20take%20my%20order.%20%F0%9F%93%9D%F0%9F%8D%95%0A%0AThank%20you!%20%F0%9F%99%8C" className="btn-outline" target="_blank" rel="noreferrer">Order Now</a>
        </div>
      </div>
      
      <div className="hero-scroll">
        <div className="arrow"></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
