export default function Location() {
  return (
    <section id="location">
      <div className="container">
        <div className="reveal visible" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-label">Find Us</div>
          <h2 className="section-title">Our <span>Location</span></h2>
          <div className="section-divider" style={{ margin: '1.5rem auto' }}></div>
        </div>
        <div className="map-grid reveal visible">
          <div>
            <div className="address-card">
              <div className="address-line">
                <span className="icon">📍</span>
                <div><strong>Address</strong>Lal Mosque Street<br />Down First Right<br />Near Raiyan Store</div>
              </div>
              <div className="address-line">
                <span className="icon">🕓</span>
                <div><strong>Business Hours</strong>Every Day: 4:00 PM – 10:00 PM</div>
              </div>
              <div className="address-line">
                <span className="icon">📞</span>
                <div><strong>Phone</strong>6380697419<br />9940050797</div>
              </div>
            </div>
            <div className="map-btns">
              <a href="https://www.google.com/maps/place/12%C2%B056'09.5%22N+78%C2%B043'26.2%22E/@12.9359085,78.7237796,20.5z/data=!4m4!3m3!8m2!3d12.93597!4d78.7239433?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" className="btn-gold" target="_blank" rel="noreferrer">Get Directions</a>
              <a href="https://www.google.com/maps/place/12%C2%B056'09.5%22N+78%C2%B043'26.2%22E/@12.9359085,78.7237796,20.5z/data=!4m4!3m3!8m2!3d12.93597!4d78.7239433?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" className="btn-outline" target="_blank" rel="noreferrer">Open in Maps</a>
            </div>
          </div>
          <div className="map-embed">
            {/* Using a placeholder map embed. In a real app, you would use an iframe with Google Maps embed URL */}
            <iframe 
              src="https://www.google.com/maps/place/12%C2%B056'09.5%22N+78%C2%B043'26.2%22E/@12.9359085,78.7237796,20.5z/data=!4m4!3m3!8m2!3d12.93597!4d78.7239433?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" 
              width="100%" 
              height="380" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              title="Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
