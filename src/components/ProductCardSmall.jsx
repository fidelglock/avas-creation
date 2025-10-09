import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function ProductCardSmall({ artifact }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    // Pass the full artifact data for the booking form
    navigate('/book', { 
        state: { 
            product: {
                name: artifact.name,
                description: artifact.description,
                material: artifact.material,
                theme: artifact.theme,
                image: artifact.image_url,
                size: artifact.size,
                price: artifact.price,
            }
        }
    });
  };

  return (
    <div className="product-card-small">
      <div className="small-image-container">
        <img src={artifact.image_url} alt={artifact.name} className="small-product-image" />
      </div>
      <div className="small-details">
        <h4 className="small-name">{artifact.name}</h4>
        <p className="small-theme">Theme: {artifact.theme}</p>
        <p className="small-theme">Size: {artifact.size}</p>
        <p className="small-price-placeholder">Price: {artifact.price} ₹</p>
      </div>
      <button className="small-cta-button" onClick={handleBookNow}>
        Book Now
      </button>
    </div>
  );
}