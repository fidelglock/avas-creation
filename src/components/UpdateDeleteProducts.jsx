import React, { useState, useEffect } from 'react';
import { fetchArtifacts } from '../data/artifacts';
import { supabase } from '../services/supabase';
import AdminArtifactCard from './AdminArtifactCard';
import '../App.css'; 

export default function UpdateDeleteProducts({ onEdit }) {
  const [artifacts, setArtifacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch ALL artifacts for the admin view
  const fetchAllArtifacts = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch a large number of items (or modify fetchArtifacts to ignore pagination)
      const { data, count } = await fetchArtifacts({ page: 1, itemsPerPage: 1000 }); 
      setArtifacts(data);
    } catch (err) {
      console.error("Error fetching artifacts for admin:", err);
      setError("Failed to load products for management. Check Supabase connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllArtifacts();
  }, []);

  // --- DELETE LOGIC ---
  const handleDelete = async (artifact) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${artifact.name}"? This cannot be undone.`)) {
      return;
    }

    try {
      // 1. Determine the image path from the full URL
      // The image URL format is: [SUPABASE_URL]/storage/v1/object/public/artifact_images/[PATH]
      const imagePathSegments = artifact.image_url.split('/');
      const imageName = imagePathSegments[imagePathSegments.length - 1];
      const storagePath = imageName; // Since we stored directly in the root of the bucket

      // 2. Delete Image from Supabase Storage
      const { error: storageError } = await supabase.storage
        .from('artifact_images')
        .remove([storagePath]);

      if (storageError) {
         // Log error but proceed, as deleting the DB record is more critical
         console.error("Storage Deletion Error (Continuing with DB deletion):", storageError);
      }

      // 3. Delete Record from Supabase Database
      const { error: dbError } = await supabase
        .from('artifacts')
        .delete()
        .eq('id', artifact.id);

      if (dbError) {
        throw new Error('Database Deletion Failed: ' + dbError.message);
      }

      // 4. Update local state to reflect deletion
      setArtifacts(prev => prev.filter(a => a.id !== artifact.id));
      alert(`Successfully deleted ${artifact.name}.`);

    } catch (error) {
      console.error("Full Deletion Process Error:", error.message);
      alert(`Deletion failed: ${error.message}`);
    }
  };

  if (loading) {
    return <p>Loading product list...</p>;
  }

  if (error) {
    return <p className="form-message error">{error}</p>;
  }

  if (artifacts.length === 0) {
      return <p>No products found in the database. Add one in the "Add New Product" tab!</p>;
  }

  return (
    <div className="admin-product-list-container">
      <h2>Inventory ({artifacts.length} Items)</h2>
      <div className="admin-product-grid">
        {artifacts.map(artifact => (
          <AdminArtifactCard 
            key={artifact.id} 
            artifact={artifact} 
            onDelete={handleDelete}
            onEdit={onEdit}  
          />
        ))}
      </div>
    </div>
  );
}