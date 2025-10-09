import React from 'react';
import '../App.css';

export default function AdminArtifactCard({ artifact, onDelete, onEdit }) {
  const { id, name, image_url, size, price } = artifact;

  return (
    <div className="artifact-card-admin">
      <div className="artifact-image-wrapper">
        <img src={image_url} alt={name} className="artifact-thumbnail" />
      </div>
      <div className="artifact-details-admin">
        <h4 className="artifact-name-admin">{name}</h4>
        <p><strong>Size:</strong> {size}</p>
        <p><strong>Price:</strong> ${price}</p>
      </div>
      <div className="artifact-actions-admin">
        <button className="update-button" onClick={() => onEdit(artifact)}>
          Update
        </button>
        <button 
          className="delete-button" 
          onClick={() => onDelete(artifact)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}