import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../assets/data';
import '../styles/ShopPage.css';

const ShopPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Expand mock products to fill the page
  const displayProducts = [...mockProducts, ...mockProducts.map(p => ({...p, id: p.id + 10}))];

  return (
    <div className="shop-page section">
      <div className="container">
        
        {/* Shop Header */}
        <div className="shop-header">
          <div>
            <h1 className="shop-title">Curated Collection</h1>
            <p className="text-secondary">Discover unique, handcrafted pieces from independent creators.</p>
          </div>
        </div>

        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="filter-group">
              <h4 className="filter-title"><Filter size={16} /> Categories</h4>
              <ul className="filter-list">
                <li><label><input type="checkbox" defaultChecked /> All Categories</label></li>
                <li><label><input type="checkbox" /> Ceramics & Pottery</label></li>
                <li><label><input type="checkbox" /> Home Decor</label></li>
                <li><label><input type="checkbox" /> Textiles & Weaving</label></li>
                <li><label><input type="checkbox" /> Woodworking</label></li>
                <li><label><input type="checkbox" /> Art & Print</label></li>
              </ul>
            </div>

            <div className="filter-group">
              <h4 className="filter-title">Price Range</h4>
              <ul className="filter-list">
                <li><label><input type="radio" name="price" defaultChecked /> Any Price</label></li>
                <li><label><input type="radio" name="price" /> Under $50</label></li>
                <li><label><input type="radio" name="price" /> $50 to $100</label></li>
                <li><label><input type="radio" name="price" /> Over $100</label></li>
              </ul>
            </div>
            
            <div className="filter-group">
              <h4 className="filter-title">Availability</h4>
              <ul className="filter-list">
                <li><label><input type="checkbox" defaultChecked /> Ready to Ship</label></li>
                <li><label><input type="checkbox" /> Made to Order</label></li>
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="shop-main">
            {/* Toolbar */}
            <div className="shop-toolbar">
              <div className="search-bar">
                <Search size={18} className="text-secondary" />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="sort-bar">
                <span className="text-secondary" style={{fontSize: '0.9rem'}}><SlidersHorizontal size={14} style={{marginRight: '4px', verticalAlign: 'middle'}}/> Sort by:</span>
                <select className="sort-select" defaultValue="Featured">
                  <option value="Featured">Featured</option>
                  <option value="Newest">Newest Arrivals</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <motion.div 
              className="shop-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
