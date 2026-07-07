export default function Instagram() {
  const instaImages = [
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
    'https://images.unsplash.com/photo-1550547660-d9450f859349',
    'https://images.unsplash.com/photo-1576107232684-1279f390859f',
    'https://images.unsplash.com/photo-1628294895950-9805252327bc',
    'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b',
    'https://images.unsplash.com/photo-1606491956689-2ea866880c84'
  ];

  return (
    <section id="instagram">
      <div className="container">
        <div className="insta-card reveal visible">
          <div className="insta-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </div>
          <h3>Follow Us on Instagram</h3>
          <p>Get updates on new menu items and special offers!</p>
          <a href="https://www.instagram.com/break_time_008?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" className="follow-btn" target="_blank" rel="noreferrer">
            @break_time_008
          </a>
        </div>
        
        <div className="insta-grid reveal visible">
          {instaImages.map((img, idx) => (
            <div key={idx} className="insta-post">
              <img src={`${img}?w=300&q=80`} alt="Instagram post" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
