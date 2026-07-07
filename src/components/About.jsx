export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal visible">
            <div className="section-label">Our Story</div>
            <h2 className="section-title">Welcome to <span>Break Time</span></h2>
            <div className="section-divider"></div>
            <p>We believe every break deserves great food. At Break Time, we serve delicious burgers, crispy sandwiches, golden fries, flavourful momos, snacks, juicy fried chicken, and refreshing drinks — all made with the freshest ingredients.</p>
            <p>From the first bite to the last sip, we're dedicated to giving you a premium dining experience that's fast, hygienic, and always affordable.</p>
            <div className="features-grid">
              <div className="feature-chip"><span className="icon">🌿</span> Fresh Ingredients</div>
              <div className="feature-chip"><span className="icon">⭐</span> Premium Quality</div>
              <div className="feature-chip"><span className="icon">🧼</span> Hygienic Preparation</div>
              <div className="feature-chip"><span className="icon">💰</span> Affordable Prices</div>
              <div className="feature-chip"><span className="icon">⚡</span> Fast Service</div>
              <div className="feature-chip"><span className="icon">🚚</span> Delivery</div>
            </div>
          </div>
          <div className="about-visual reveal visible">
            <div className="stat-card"><div className="num">10+</div><div className="lbl">Menu Items</div></div>
            <div className="stat-card"><div className="num">100%</div><div className="lbl">Fresh Daily</div></div>
            <div className="stat-card"><div className="num">4 PM</div><div className="lbl">Opens Everyday</div></div>
            <div className="stat-card"><div className="num">⭐⭐⭐⭐⭐</div><div className="lbl">Customer Love</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
