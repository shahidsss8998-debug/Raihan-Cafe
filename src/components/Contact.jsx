export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="reveal visible" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">Contact <span>Us</span></h2>
          <div className="section-divider" style={{ margin: '1.5rem auto' }}></div>
        </div>
        <div className="contact-cards reveal visible">
          <div className="contact-card">
            <div className="big-icon">📞</div>
            <h3>Phone Order</h3>
            <p>Call us to place an order</p>
            <span className="number">6380697419</span>
            <span className="number">9940050797</span>
          </div>
          <div className="contact-card">
            <div className="big-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.115.552 4.103 1.528 5.867L.203 23.084l5.362-1.406A11.96 11.96 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm3.433 17.297c-.152.427-.885.836-1.258.877-.354.041-.836.124-2.859-.714-2.427-1.008-3.984-3.517-4.103-3.676-.119-.159-.979-1.303-.979-2.483s.614-1.745.836-1.986c.222-.24.484-.301.644-.301.159 0 .317.002.457.009.151.007.354-.059.544.4.198.477.675 1.648.734 1.767.059.119.099.258.02.417-.08.159-.119.258-.238.397-.119.14-.249.3-.356.406-.119.119-.244.25-.109.484.135.234.601 1.006 1.301 1.631.905.808 1.666 1.056 1.895 1.175.23.119.363.099.498-.059.135-.159.582-.676.741-.908.159-.232.317-.192.525-.113.208.079 1.317.621 1.545.741.228.119.379.179.435.278.056.099.056.577-.096 1.004z"/></svg>
            </div>
            <h3>WhatsApp</h3>
            <p>Message us anytime to order</p>
            <a href="https://wa.me/916380697419?text=Hello%20Break%20Time!%20%F0%9F%8D%94%E2%9C%A8%0A%0AI%20have%20a%20question%20or%20inquiry.%20I'd%20love%20to%20get%20in%20touch%20with%20you!%20%F0%9F%93%A9%0A%0AThank%20you!%20%F0%9F%99%8C" className="btn-outline" target="_blank" rel="noreferrer" style={{ padding: '0.5rem 1.5rem' }}>Message Now</a>
          </div>
          <div className="contact-card">
            <div className="big-icon">🕒</div>
            <h3>Opening Hours</h3>
            <p>Open 7 Days a Week</p>
            <div className="hours-badge">4:00 PM – 10:00 PM</div>
          </div>
        </div>
      </div>
    </section>
  );
}
