import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { getCartCount, toast } = useCart();
  const cartCount = getCartCount();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down: hide navbar immediately (only if mobile menu is closed)
        if (!menuOpen) {
          setVisible(false);
        }
      } else {
        // Scrolling up: show immediately
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [menuOpen]);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Show navbar automatically when an item is added to the cart
  useEffect(() => {
    if (cartCount > 0) {
      setVisible(true);
    }
  }, [cartCount]);

  return (
    <>
      <nav id="navbar" className={`${scrolled ? 'scrolled' : ''} ${visible ? '' : 'nav-hidden'}`}>
        <Link to="/" className="nav-logo">BREAK TIME</Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/delivery">Delivery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="nav-right">
          <Link to="/cart" className="nav-icon cart-icon" style={{ position: 'relative' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
          <a href="tel:6380697419" className="nav-cta">Call Now</a>
          <div className={`hamburger ${menuOpen ? 'open' : ''}`} id="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span><span></span>
          </div>
        </div>
      </nav>

      {/* Global Toast Notification */}
      <div 
        style={{
          position: 'fixed',
          bottom: '30px',
          left: '50%',
          transform: `translateX(-50%) ${toast?.show ? 'translateY(0)' : 'translateY(100px)'}`,
          opacity: toast?.show ? 1 : 0,
          background: 'var(--gold)',
          color: '#000',
          padding: '10px 22px',
          borderRadius: '50px',
          fontWeight: 'bold',
          fontSize: '0.88rem',
          boxShadow: '0 10px 25px rgba(212, 175, 55, 0.4)',
          transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          zIndex: 9999,
          display: 'block',
          whiteSpace: 'nowrap',
          maxWidth: '90vw',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          pointerEvents: 'none',
          textAlign: 'center'
        }}
      >
        <span>your <strong style={{ fontWeight: '900' }}>{toast?.name}</strong> added to cart</span>
      </div>
    </>
  );
}
