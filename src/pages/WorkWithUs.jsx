import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, CheckCircle } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import '../styles/WorkWithUs.css';

const WorkWithUs = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="work-page section">
      <div className="container work-container">
        <motion.div 
          className="work-info"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="work-title">Join The FamCraft Family</h1>
          <p className="work-desc text-secondary">
            We are always looking for passionate creators. Whether you make pottery on weekends, weave textiles, or craft jewelry, we want to help you share it with the world.
          </p>
          
          <div className="perks-list">
            <div className="perk-item">
              <CheckCircle className="perk-icon" />
              <div>
                <h4>Zero Upfront Fees</h4>
                <p className="text-secondary">We only succeed when you do.</p>
              </div>
            </div>
            <div className="perk-item">
              <CheckCircle className="perk-icon" />
              <div>
                <h4>Marketing Handled</h4>
                <p className="text-secondary">Focus on creating, we handle the selling.</p>
              </div>
            </div>
            <div className="perk-item">
              <CheckCircle className="perk-icon" />
              <div>
                <h4>Global Audience</h4>
                <p className="text-secondary">Reach buyers who value handcrafted quality.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="work-form-wrapper"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {submitted ? (
            <div className="success-message text-center">
              <div className="success-icon-wrapper">
                <CheckCircle size={48} className="text-accent" />
              </div>
              <h3 className="section-title" style={{marginBottom: '1rem'}}>Application Sent!</h3>
              <p className="text-secondary">Thank you for sharing your passion. Our curation team will review your work and get back to you within 48 hours.</p>
            </div>
          ) : (
            <form className="work-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" placeholder="Jane Doe" required />
                </div>
                <div className="form-group">
                  <label>Age *</label>
                  <input type="number" placeholder="25" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City / Location *</label>
                  <input type="text" placeholder="New York, NY" required />
                </div>
                <div className="form-group">
                  <label>Hobby Type *</label>
                  <select required defaultValue="">
                    <option value="" disabled>Select your craft</option>
                    <option value="ceramics">Ceramics / Pottery</option>
                    <option value="textiles">Textiles / Knitting</option>
                    <option value="jewelry">Handmade Jewelry</option>
                    <option value="woodworking">Woodworking</option>
                    <option value="art">Painting / Visual Art</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Tell Us Your Story *</label>
                <textarea rows="4" placeholder="How did you start your hobby? What inspires you?" required></textarea>
              </div>

              <div className="form-group">
                <label>Product Photos (Portfolio) *</label>
                <div className="upload-area">
                  <UploadCloud size={32} className="text-secondary" style={{marginBottom: '0.5rem'}} />
                  <p>Drag & drop photos or <span className="text-accent" style={{cursor: 'pointer', textDecoration: 'underline'}}>browse files</span></p>
                  <p className="text-secondary" style={{fontSize: '0.85rem'}}>Max 5MB per image (JPG, PNG)</p>
                </div>
              </div>

              <MagneticButton className="btn-primary" style={{width: '100%', marginTop: '1rem'}}>Submit Application</MagneticButton>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default WorkWithUs;
