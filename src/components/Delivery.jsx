export default function Delivery() {
  return (
    <section id="delivery">
      <div className="container">
        <div className="delivery-grid">
          <div className="reveal visible">
            <div className="delivery-badge">🚚 Delivery Available</div>
            <div className="section-label">Order at Your Door</div>
            <h2 className="section-title">We Deliver to <span>Your Home</span></h2>
            <div className="section-divider"></div>
            <ul className="delivery-features">
              <li><span className="icon">⚡</span> Lightning-fast delivery</li>
              <li><span className="icon">📦</span> Fresh, hygienic packaging</li>
              <li><span className="icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.115.552 4.103 1.528 5.867L.203 23.084l5.362-1.406A11.96 11.96 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm3.433 17.297c-.152.427-.885.836-1.258.877-.354.041-.836.124-2.859-.714-2.427-1.008-3.984-3.517-4.103-3.676-.119-.159-.979-1.303-.979-2.483s.614-1.745.836-1.986c.222-.24.484-.301.644-.301.159 0 .317.002.457.009.151.007.354-.059.544.4.198.477.675 1.648.734 1.767.059.119.099.258.02.417-.08.159-.119.258-.238.397-.119.14-.249.3-.356.406-.119.119-.244.25-.109.484.135.234.601 1.006 1.301 1.631.905.808 1.666 1.056 1.895 1.175.23.119.363.099.498-.059.135-.159.582-.676.741-.908.159-.232.317-.192.525-.113.208.079 1.317.621 1.545.741.228.119.379.179.435.278.056.099.056.577-.096 1.004z"/></svg>
              </span> Easy WhatsApp ordering</li>
              <li><span className="icon">📞</span> Phone ordering available</li>
              <li><span className="icon">🕓</span> Available 4:00 PM – 10:00 PM</li>
            </ul>
            <div className="delivery-btns">
              <a href="https://wa.me/916380697419?text=Hello%20Break%20Time!%20%F0%9F%8D%94%E2%9C%A8%0A%0AI'd%20like%20to%20check%20if%20delivery%20is%20available%20in%20my%20area%20and%20place%20an%20order!%20%F0%9F%9B%B5%F0%9F%8D%95%0A%0AThank%20you!%20%F0%9F%99%8C" className="btn-gold" target="_blank" rel="noreferrer">
                <svg style={{marginRight: '6px', verticalAlign: 'middle'}} xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.115.552 4.103 1.528 5.867L.203 23.084l5.362-1.406A11.96 11.96 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm3.433 17.297c-.152.427-.885.836-1.258.877-.354.041-.836.124-2.859-.714-2.427-1.008-3.984-3.517-4.103-3.676-.119-.159-.979-1.303-.979-2.483s.614-1.745.836-1.986c.222-.24.484-.301.644-.301.159 0 .317.002.457.009.151.007.354-.059.544.4.198.477.675 1.648.734 1.767.059.119.099.258.02.417-.08.159-.119.258-.238.397-.119.14-.249.3-.356.406-.119.119-.244.25-.109.484.135.234.601 1.006 1.301 1.631.905.808 1.666 1.056 1.895 1.175.23.119.363.099.498-.059.135-.159.582-.676.741-.908.159-.232.317-.192.525-.113.208.079 1.317.621 1.545.741.228.119.379.179.435.278.056.099.056.577-.096 1.004z"/></svg>
                Order on WhatsApp
              </a>
              <a href="tel:6380697419" className="btn-outline">📞 Call Now</a>
            </div>
          </div>
          <div className="delivery-visual reveal visible">
            <div className="delivery-icon">🛵</div>
            <div className="delivery-time">
              Delivery
              <span>Order now, enjoy soon</span>
            </div>
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--gold)' }}>4 PM</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Opens</div>
                </div>
                <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--gold)' }}>10 PM</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Closes</div>
                </div>
                <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--gold)' }}>7 Days</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>A Week</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
