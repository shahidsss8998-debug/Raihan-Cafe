import { useState } from 'react';
import { Link } from 'react-router-dom';

const GALLERY_IMAGES = [
  { img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', title: 'Chicken Burger' },
  { img: 'https://wallpapercave.com/wp/wp11267667.jpg', title: 'Veg Burger' },
  { img: 'https://i.pinimg.com/originals/64/3e/44/643e44bf9ce7d6db2501dcb6a4f9dac4.jpg', title: 'Pav Bhaji' },
  { img: 'https://img.freepik.com/premium-photo/veg-fried-momos-with-red-chutney-black-background-generative-ai_802140-414.jpg', title: 'Chicken Momos' },
  { img: 'https://thumbs.dreamstime.com/b/veg-steam-momos-served-sauce-bamboo-steamer-over-rustic-wood-nepalese-traditional-dish-momo-stuffed-vegetables-delicious-367399978.jpg', title: 'Veg Momos' },
  { img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f', title: 'French Fries' },
  { img: 'https://inthekitch.net/wp-content/uploads/blueberry-mojito-mocktail-featured-image.jpg', title: 'Mojito Blue Berry' },
  { img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84', title: 'Wada Pav' },
];

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <>
      <section id="gallery">
        <div className="container">
          <div className="reveal visible" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label">Sneak Peek</div>
            <h2 className="section-title">Food <span>Gallery</span></h2>
            <div className="section-divider" style={{ margin: '1.5rem auto' }}></div>
          </div>
          <div className="gallery-grid reveal visible">
            {GALLERY_IMAGES.map((item, idx) => (
              <div 
                key={idx} 
                className="gallery-item" 
                onClick={() => setLightboxImg(`${item.img}?w=800&q=80`)}
              >
                <img 
                  src={item.large ? `${item.img}?w=600&q=80` : `${item.img}?w=400&q=80`} 
                  alt={item.title} 
                />
                <div className="gallery-overlay"><span>{item.title}</span></div>
              </div>
            ))}
          </div>
          <div className="reveal visible" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/menu" className="btn-gold">Explore Full Menu</Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <div className={`lightbox ${lightboxImg ? 'open' : ''}`} onClick={() => setLightboxImg(null)}>
        {lightboxImg && (
          <>
            <button className="lb-close" onClick={() => setLightboxImg(null)}>×</button>
            <img src={lightboxImg} alt="Enlarged food item" onClick={e => e.stopPropagation()} />
          </>
        )}
      </div>
    </>
  );
}
