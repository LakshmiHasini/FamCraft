import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/CartPage.css';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate network request
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      setOrderComplete(true);
    }, 1500);
  };

  if (orderComplete) {
    return (
      <div className="cart-page section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <CheckCircle size={80} color="var(--color-primary)" style={{ margin: '0 auto 1.5rem auto' }} />
            <h1 className="shop-title" style={{ marginBottom: '1rem' }}>Order Confirmed!</h1>
            <p className="text-secondary" style={{ marginBottom: '2rem' }}>
              Thank you for supporting independent creators. Your beautifully handcrafted items will be prepared for shipping shortly.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page section">
      <div className="container">
        <h1 className="shop-title">Your Cart</h1>
        
        {cartItems.length === 0 ? (
          <motion.div 
            className="empty-cart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="empty-cart-icon">
              <ShoppingBag size={48} strokeWidth={1.5} />
            </div>
            <h2>Your cart is empty</h2>
            <p className="text-secondary" style={{ marginBottom: '2rem' }}>Looks like you haven't added any handcrafted items to your cart yet.</p>
            <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
          </motion.div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div 
                    key={item.id} 
                    className="cart-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    layout
                  >
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.title} />
                    </div>
                    
                    <div className="cart-item-details">
                      <div>
                        <p className="product-creator">{item.creator}</p>
                        <h3 className="cart-item-title">{item.title}</h3>
                        <p className="cart-item-price">${item.price.toFixed(2)}</p>
                      </div>
                      
                      <div className="cart-item-actions">
                        <div className="quantity-control">
                          <button 
                            className="qty-btn" 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button 
                            className="qty-btn" 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="cart-summary">
              <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
              
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? (
                  'Processing...'
                ) : (
                  <>Checkout <ArrowRight size={18} /></>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
