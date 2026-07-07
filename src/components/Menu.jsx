import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Wada Pav',
    category: 'snacks',
    badge: 'Snack',
    desc: 'Classic Mumbai-style spiced potato fritter in a soft bun',
    price: 30,
    img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80',
  },
  {
    id: 2,
    name: 'Pav Bhaji',
    category: 'snacks',
    badge: 'Snack',
    desc: 'Spiced vegetable curry served with buttered soft rolls',
    price: 60,
    img: 'https://i.pinimg.com/originals/64/3e/44/643e44bf9ce7d6db2501dcb6a4f9dac4.jpg',
  },
  {
    id: 3,
    name: 'Veg Momos (6 pcs)',
    category: 'snacks',
    badge: 'Snack',
    desc: 'Steamed vegetable dumplings (6 pcs) with spicy dip',
    price: 50,
    img: 'https://thumbs.dreamstime.com/b/veg-steam-momos-served-sauce-bamboo-steamer-over-rustic-wood-nepalese-traditional-dish-momo-stuffed-vegetables-delicious-367399978.jpg', // Using similar image
  },
  {
    id: 11,
    name: 'Chicken Momos (6 pcs)',
    category: 'snacks',
    badge: 'Snack',
    desc: 'Steamed chicken dumplings (6 pcs) with spicy dip',
    price: 70,
    img: 'https://img.freepik.com/premium-photo/veg-fried-momos-with-red-chutney-black-background-generative-ai_802140-414.jpg',
  },
  {
    id: 4,
    name: 'French Fries',
    category: 'snacks',
    badge: 'Snack',
    desc: 'Golden crispy fries seasoned to perfection',
    price: 50,
    img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80',
  },
  {
    id: 5,
    name: 'Chicken Sandwich',
    category: 'burgers',
    badge: 'Sandwich',
    desc: 'Grilled chicken with fresh veggies in toasted bread',
    price: 60,
    img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80',
  },
  {
    id: 6,
    name: 'Veg Burger',
    category: 'burgers',
    badge: 'Burger',
    desc: 'Crispy veggie patty with fresh lettuce and special sauce',
    price: 50,
    img: 'https://wallpapercave.com/wp/wp11267667.jpg',
  },
  {
    id: 7,
    name: 'Chicken Burger',
    category: 'burgers',
    badge: 'Burger',
    desc: 'Juicy chicken patty with premium toppings and sauces',
    price: 70,
    img: 'https://media.istockphoto.com/photos/chicken-burger-picture-id172449461?k=20&m=172449461&s=612x612&w=0&h=KFqAzob23hICxseUfoQwR08anP_zq1zCvVB8q4Ts-pA=',
  },
  {
    id: 8,
    name: 'KFC Chicken (200g)',
    category: 'burgers', // Added to burgers category based on HTML structure
    badge: 'Chicken',
    desc: 'Crispy fried chicken with our secret spice blend',
    price: 160,
    img: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80',
  },
  {
    id: 9,
    name: 'KFC Burger',
    category: 'burgers',
    badge: 'Burger',
    desc: 'Crispy fried chicken in a premium sesame bun',
    price: 90,
    img: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&q=80',
  },
  {
    id: 10,
    name: 'Mojito Blue Berry',
    category: 'drinks',
    badge: 'Drink',
    desc: 'Fresh blueberry mojito with mint and crushed ice',
    price: 60,
    img: 'https://inthekitch.net/wp-content/uploads/blueberry-mojito-mocktail-featured-image.jpg',
  }
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');
  const { addToCart } = useCart();


  const filteredItems = activeTab === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu">
      <div className="container">
        <div className="reveal visible">
          <div className="section-label">What We Serve</div>
          <h2 className="section-title">Our <span>Menu</span></h2>
          <div className="section-divider"></div>
        </div>

        <div className="menu-tabs reveal visible">
          <button
            className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >All Items</button>
          <button
            className={`tab-btn ${activeTab === 'snacks' ? 'active' : ''}`}
            onClick={() => setActiveTab('snacks')}
          >Snacks</button>
          <button
            className={`tab-btn ${activeTab === 'burgers' ? 'active' : ''}`}
            onClick={() => setActiveTab('burgers')}
          >Burgers & Sandwiches</button>
          <button
            className={`tab-btn ${activeTab === 'drinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('drinks')}
          >Drinks</button>
        </div>

        <div className="menu-cat active">
          {filteredItems.map(item => (
            <div key={item.id} className="food-card reveal visible">
              <div className="food-img-wrap">
                <img src={item.img} alt={item.name} loading="lazy" />
                <span className="food-badge">{item.badge}</span>
              </div>
              <div className="food-info">
                <div className="food-name">{item.name}</div>
                <div className="food-desc">{item.desc}</div>
                <div className="food-footer">
                  <div className="food-price"><span>₹</span>{item.price}</div>
                  <button
                    onClick={() => addToCart(item)}
                    className="order-btn"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
