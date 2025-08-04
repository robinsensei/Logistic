import React from 'react';
import '../styles/PieCard.css'; // Assuming you have some styles for the card

const PieCard = ({ title, children }) => {
  return (
    <div className="pie-card">
      <h3>{title}</h3>
      <div className="pie-card-content">
        {children}
      </div>
    </div>
  );
};

export default PieCard;