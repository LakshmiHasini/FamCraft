import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Sparkles, CreditCard } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import CreatorCard from '../components/CreatorCard';
import MagneticButton from '../components/MagneticButton';
import { mockProducts, mockCreators } from '../assets/data';
import '../styles/LandingPage.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section text-center">
        <div className="container hero-container">
          <motion.h1 
            className="hero-title"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Turn Your <span className="text-accent">Hobby</span> Into Income
          </motion.h1>
          <motion.p 
            className="hero-subtitle text-secondary"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Join a movement of students, hobbyists, and creators. Share your handcrafted art, decor, and accessories with buyers who value authentic passion.
          </motion.p>
          <motion.div 
            className="hero-ctas"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <Link to="/work-with-us">
              <MagneticButton className="btn-primary">Work With Us</MagneticButton>
            </Link>
            <Link to="/shop">
              <MagneticButton className="btn-secondary">Start Shopping</MagneticButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section section bg-secondary">
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <div className="steps-container">
            {[
              { step: '01', title: 'Reach Out', desc: 'Creators contact us with their portfolio.' },
              { step: '02', title: 'Review & Onboard', desc: 'We review and curate the best local products.' },
              { step: '03', title: 'Go Live', desc: 'Your products are beautifully displayed on our platform.' },
              { step: '04', title: 'Buyers Purchase', desc: 'Customers easily discover and buy your work.' }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                className="step-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="step-number">{item.step}</div>
                <h3 className="step-title">{item.title}</h3>
                <p className="step-desc text-secondary">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <h2 className="section-title text-center">Why FamCraft?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <Heart className="feature-icon" />
              <h4>Fair Exposure</h4>
              <p className="text-secondary">We prioritize genuine creators over mass-produced goods, ensuring your work gets seen.</p>
            </div>
            <div className="feature-item">
              <ShieldCheck className="feature-icon" />
              <h4>Verified Handcrafted</h4>
              <p className="text-secondary">Every item is verified to guarantee authenticity and human touch.</p>
            </div>
            <div className="feature-item">
              <CreditCard className="feature-icon" />
              <h4>Secure Payments</h4>
              <p className="text-secondary">Easy, reliable, and secure transactions so you can focus on creating.</p>
            </div>
            <div className="feature-item">
              <Sparkles className="feature-icon" />
              <h4>Passion to Profession</h4>
              <p className="text-secondary">We provide the platform, you provide the art. Together, we build your brand.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section className="products-preview-section section bg-secondary">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Latest Artistry</h2>
            <Link to="/shop" className="view-all-link">View All Products →</Link>
          </div>
          <motion.div 
            className="products-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {mockProducts.slice(0, 4).map(product => (
              <motion.div key={product.id} variants={fadeUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Creator Stories Section */}
      <section className="creators-section section">
        <div className="container">
          <h2 className="section-title text-center">Stories That Inspire</h2>
          <p className="section-subtitle text-center text-secondary">Real people turning their free-time craft into full-time success.</p>
          <motion.div 
            className="creators-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {mockCreators.map(creator => (
              <motion.div key={creator.id} variants={fadeUp}>
                <CreatorCard creator={creator} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
