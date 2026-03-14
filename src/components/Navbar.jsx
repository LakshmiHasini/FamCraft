import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { getCartCount } = useCart();
  const itemCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">FamCraft</Link>
        
        <div className="nav-links">
          <Link to="/work-with-us" className="nav-link">Work With Us</Link>
          <Link to="/shop" className="nav-link">Buy Products</Link>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="icon-btn" aria-label="Cart" style={{ position: 'relative' }}>
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="cart-badge">
                {itemCount}
              </span>
            )}
          </Link>
          <button className="icon-btn mobile-menu" aria-label="Menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
