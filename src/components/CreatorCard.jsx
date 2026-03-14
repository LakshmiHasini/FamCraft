import React from 'react';
import { motion } from 'framer-motion';
import '../styles/CreatorCard.css';

const CreatorCard = ({ creator }) => {
  return (
    <motion.div 
      className="creator-card"
      whileHover={{ y: -5 }}
    >
      <div className="creator-image-container">
        <img src={creator.image} alt={creator.name} className="creator-image" />
      </div>
      <div className="creator-info">
        <h3 className="creator-name">{creator.name}</h3>
        <p className="creator-hobby">{creator.hobby}</p>
        <p className="creator-story">"{creator.story}"</p>
      </div>
    </motion.div>
  );
};

export default CreatorCard;
