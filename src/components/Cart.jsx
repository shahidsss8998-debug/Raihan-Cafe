import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [deliveryZone, setDeliveryZone] = useState('within100');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    place: '',
    date: '',
    time: ''
  });

  const subtotal = getCartTotal();
  const deliveryFee = deliveryZone === 'within100' ? 0 : 20;
  const totalAmount = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGoWhatsApp = () => {
    if (cartItems.length === 0) return;

    let message = `🍽️ *NEW ORDER RECEIVED* 🍽️\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;

    message += `👤 *CUSTOMER DETAILS:*\n`;
    message += `▪️ *Name:* ${formData.name || 'N/A'}\n`;
    message += `▪️ *Email:* ${formData.email || 'N/A'}\n`;
    message += `▪️ *Phone:* ${formData.phone || 'N/A'}\n`;
    message += `▪️ *Location:* ${formData.place || 'N/A'}\n`;
    message += `▪️ *Date:* ${formData.date || 'N/A'}\n`;
    message += `▪️ *Time:* ${formData.time || 'N/A'}\n\n`;

    message += `🛍️ *ORDER ITEMS:*\n`;
    cartItems.forEach(item => {
      message += `🔸 ${item.name}\n`;
      message += `   ${item.quantity} x ₹${item.price} = *₹${item.price * item.quantity}*\n`;
    });

    message += `\n━━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *ORDER SUMMARY:*\n`;
    message += `▫️ Subtotal: ₹${subtotal}\n`;
    message += `▫️ Delivery: ${deliveryZone === 'within100' ? 'FREE (Within 100m)' : '₹20 (Beyond 100m)'}\n`;
    message += `💳 *TOTAL AMOUNT: ₹${totalAmount}*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `\n✨ _Thank you for ordering with us!_ ✨`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/916380697419?text=${encodedMessage}`, '_blank');

    // Clear cart and return to empty cart view after order is sent
    clearCart();
    setShowCheckoutForm(false);
  };

  const getDistanceFromLatLonInMeters = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Radius of the earth in m
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2); 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    return R * c; // Distance in meters
  };

  const handleAutoCalculateDelivery = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    
    alert("Getting your location... Please wait.");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        const cafeLat = 12.935970; // Lal Mosque Street Cafe Latitude
        const cafeLon = 78.723943; // Lal Mosque Street Cafe Longitude
        
        const distance = getDistanceFromLatLonInMeters(userLat, userLon, cafeLat, cafeLon);
        
        if (distance <= 100) {
          setDeliveryZone('within100');
          alert(`You are ${Math.round(distance)} meters away. Delivery is FREE!`);
        } else {
          setDeliveryZone('beyond100');
          alert(`You are ${Math.round(distance)} meters away. A ₹20 delivery fee applies.`);
        }
      },
      (error) => {
        console.error("Error obtaining location", error);
        alert("Unable to retrieve your location automatically. Please select your delivery zone manually.");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  // Shared styles for form
  const inputStyle = {
    width: '100%',
    padding: '8px 12px',
    background: '#2a2a2a',
    border: '1px solid #3d3d3d',
    borderRadius: '8px',
    color: '#fff',
    marginTop: '5px',
    marginBottom: '12px',
    outline: 'none',
    fontSize: '0.9rem',
    fontFamily: 'inherit'
  };

  const labelStyle = {
    fontSize: '0.85rem',
    color: '#ccc',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontWeight: '500'
  };

  return (
    <section id="cart" className="cart-section" style={{ minHeight: '80vh', paddingTop: '120px', paddingBottom: '60px', background: 'var(--black)' }}>
      <div className="container">
        <div className="reveal visible" style={{ marginBottom: '20px' }}>
          <h2 className="section-title" style={{ color: '#fff', fontSize: '2.5rem', textAlign: 'left', margin: 0, fontFamily: 'Playfair Display' }}>
            Your <span style={{ color: 'var(--gold)', fontStyle: 'italic', fontWeight: '400' }}>Selection</span>
          </h2>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart reveal visible" style={{ marginTop: '40px', fontSize: '1.2rem', color: '#888' }}>
            <p>Your cart is empty.</p>
            <Link to="/menu" className="order-btn" style={{ display: 'inline-block', marginTop: '20px' }}>Browse Menu</Link>
          </div>
        ) : (
          <div className="reveal visible">
            {!showCheckoutForm ? (
              <>
                <div className="cart-header-actions">
                  <span>{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your bag</span>
                  <button onClick={clearCart} className="cart-clear-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    Remove All
                  </button>
                </div>

                <div className="cart-grid">
                  {/* Left Column: Items */}
                  <div className="cart-items">
                    {cartItems.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-info">
                          <img src={item.img} alt={item.name} className="cart-item-image" />
                          <div>
                            <h4 className="cart-item-name">{item.name}</h4>
                            <div className="cart-item-price">₹{item.price}</div>
                          </div>
                        </div>

                        <div className="cart-item-actions">
                          <div className="quantity-controls">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="cart-remove-btn" title="Remove item">
                            <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Order Summary */}
                  <div className="order-summary-card">
                    <h3>Order Summary</h3>

                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="summary-row border-bottom">
                      <span>Delivery Fee</span>
                      {deliveryFee === 0 ? (
                        <span className="free-label">FREE</span>
                      ) : (
                        <span>₹{deliveryFee}</span>
                      )}
                    </div>

                    <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '-10px', marginBottom: '20px' }}>
                      * Delivery is free within 100 meters. Beyond 100m, a flat ₹20 charge applies.
                    </p>
                    <div className="summary-total">
                      <span>Total</span>
                      <span>₹{totalAmount}</span>
                    </div>

                    <button onClick={() => setShowCheckoutForm(true)} className="checkout-btn">
                      Proceed to Checkout <span>→</span>
                    </button>

                    <p className="checkout-secure-note">
                      Secure checkout powered by WhatsApp
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="checkout-wrapper">
                <div className="checkout-header-actions">
                  <button onClick={() => setShowCheckoutForm(false)} className="back-btn">
                    <span>←</span> Back to Cart
                  </button>
                </div>

                <div className="checkout-form-container">
                  <h3 className="checkout-form-title">
                    <span>👤</span> Customer Details
                  </h3>

                  <label style={labelStyle}>
                    <span>👤</span> Full Name
                  </label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" style={inputStyle} />

                  <div className="form-row">
                    <div style={{ flex: 1 }}>
                      <label style={labelStyle}><span>✉️</span> Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="email@ex.com" style={inputStyle} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={labelStyle}><span>📞</span> Phone Number</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 23456 78901" style={inputStyle} />
                    </div>
                  </div>

                  <label style={labelStyle}><span>📍</span> Place</label>
                  <input type="text" name="place" value={formData.place} onChange={handleInputChange} placeholder="Enter your location" style={inputStyle} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={labelStyle}><span>🛵</span> Delivery Zone</label>
                    <button type="button" onClick={handleAutoCalculateDelivery} style={{ background: 'none', border: '1px solid var(--gold)', color: 'var(--gold)', borderRadius: '15px', padding: '4px 10px', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
                      Auto Detect Location
                    </button>
                  </div>
                  <select
                    value={deliveryZone}
                    onChange={(e) => setDeliveryZone(e.target.value)}
                    style={{ ...inputStyle, appearance: 'auto' }}
                  >
                    <option value="within100">Within 100 meters (Free)</option>
                    <option value="beyond100">Beyond 100 meters (₹20 charge)</option>
                  </select>

                  <div className="form-row">
                    <div style={{ flex: 1 }}>
                      <label style={labelStyle}><span>📅</span> Date</label>
                      <input type="date" name="date" value={formData.date} onChange={handleInputChange} style={inputStyle} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={labelStyle}><span>⏰</span> Time</label>
                      <input type="time" name="time" value={formData.time} onChange={handleInputChange} style={inputStyle} />
                    </div>
                  </div>

                  <div className="checkout-summary-box">
                    <h4>
                      <span>💳</span> Order Summary
                    </h4>
                    <div className="summary-row-mini">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="summary-row-mini border-bottom-mini">
                      <span>Delivery Fee</span>
                      {deliveryFee === 0 ? (
                        <span style={{ color: 'var(--gold)', fontWeight: '600', fontStyle: 'italic' }}>FREE</span>
                      ) : (
                        <span>₹{deliveryFee}</span>
                      )}
                    </div>
                    <div className="summary-total-mini">
                      <span>Total Amount</span>
                      <span>₹{totalAmount}</span>
                    </div>
                  </div>

                  <div style={{ marginTop: '20px' }}>
                    <button onClick={handleGoWhatsApp} className="checkout-submit-btn">
                      Confirm <span>→</span>
                    </button>
                  </div>

                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
