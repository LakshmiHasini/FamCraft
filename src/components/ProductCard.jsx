import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div 
      className="product-card"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        <div className="product-overlay">
          <button className="overlay-btn"><Eye size={18} /> Quick View</button>
          <button 
            className={`overlay-btn icon-only ${added ? 'added' : ''}`} 
            aria-label="Add to cart"
            onClick={handleAddToCart}
            style={{ 
              backgroundColor: added ? 'var(--color-primary)' : 'white',
              color: added ? 'white' : 'var(--color-text)',
              borderColor: added ? 'var(--color-primary)' : 'white'
            }}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Check size={18} />
                </motion.div>
              ) : (
                <motion.div
                  key="bag"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <ShoppingBag size={18} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
      <div className="product-info">
        <p className="product-creator">{product.creator}</p>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
