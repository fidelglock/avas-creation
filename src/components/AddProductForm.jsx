import React, { useState } from 'react';
import { supabase } from '../services/supabase';
import { v4 as uuidv4 } from 'uuid'; // You need to install uuid for unique filenames

export default function AddProductForm() {
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    theme: '',
    material: '',
    price: '',
    size_h: '', 
    size_w: '', 
  });
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState(null); // 'success', 'error', 'loading'

  const handleChange = (e) => {
    setProductData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const uploadImage = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${uuidv4()}.${fileExt}`; // Create unique filename using UUID

    // Upload file to the 'artifact_images' bucket
    const { data, error } = await supabase.storage
      .from('artifact_images') // Use your bucket name
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      throw new Error('Image upload failed: ' + error.message);
    }

    // Return the public URL of the uploaded image
    const { data: publicUrlData } = supabase.storage
      .from('artifact_images')
      .getPublicUrl(data.path);

    return publicUrlData.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      if (!imageFile) {
        throw new Error('Please select an image file.');
      }

      // 1. Upload Image to Supabase Storage
      const imageUrl = await uploadImage(imageFile);

       // 💥 NEW: Construct the size string from separate inputs 💥
      const sizeString = `${productData.size_h} x ${productData.size_w}`;

      // 2. Insert Product Data (including the image URL) into the Database
      const { data, error: dbError } = await supabase
        .from('artifacts')
        .insert([{
          name: productData.name,
          description: productData.description,
          theme: productData.theme,
          material: productData.material,
          price: productData.price || 0, // Ensure price is numeric
          image_url: imageUrl, // Save the public URL
          size: sizeString,
        }])
        .select();

      if (dbError) {
        // If DB insertion fails, you might want to delete the uploaded image, but we'll skip that for simplicity.
        throw new Error('Database insertion failed: ' + dbError.message);
      }

      setStatus('success');
      // Reset form
      setProductData({ name: '', description: '', theme: '', material: '', price: '', size_h: '', size_w: '' });
      setImageFile(null);

    } catch (error) {
      console.error("Product Creation Error:", error.message);
      setStatus('error');
    } finally {
      setTimeout(() => setStatus(null), 5000);
    }
  };

  // IMPORTANT: The uuid library must be installed.
  if (typeof uuidv4 === 'undefined') {
      console.warn("UUID library not found. Run: npm install uuid");
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      {/* Status Message */}
      {status === 'loading' && <p className="form-message loading">Processing request, please wait...</p>}
      {status === 'success' && <p className="form-message success">🎉 Product added successfully!</p>}
      {status === 'error' && <p className="form-message error">❌ Failed to add product. Check console for details.</p>}

      <h3 className="form-title">Enter New Artifact Details</h3>

      {/* Form Fields */}
      <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={productData.name} onChange={handleChange} required />
      </div>

      <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={productData.description} onChange={handleChange} required />
      </div>

      <div className="form-group-row">
          <div className="form-group">
              <label>Theme</label>
              <input type="text" name="theme" value={productData.theme} onChange={handleChange} required />
          </div>
          <div className="form-group">
              <label>Material</label>
              <input type="text" name="material" value={productData.material} onChange={handleChange} required />
          </div>
      </div>
       {/* 💥 NEW: Size Row (Two separate inputs) 💥 */}
      <div className="form-group-row size-row">
          <div className="form-group">
              <label>Size (Height in inches)</label>
              <input type="number" name="size_h" value={productData.size_h} onChange={handleChange} required placeholder="e.g., 12" />
          </div>
          <div className="form-group">
              <label>Size (Width in inches)</label>
              <input type="number" name="size_w" value={productData.size_w} onChange={handleChange} required placeholder="e.g., 6" />
          </div>
      </div>
      
      <div className="form-group-row">
          <div className="form-group">
              <label>Price (Numeric)</label>
              <input type="number" name="price" value={productData.price} onChange={handleChange} placeholder="0.00" />
          </div>
           {/* 💥 NEW: File input wrapper for styling 💥 */}
          <div className="form-group file-group">
              <label htmlFor="file-upload-input">Artifact Image (JPEG/PNG)</label>
              <input 
                  type="file" 
                  id="file-upload-input"
                  onChange={handleFileChange} 
                  accept="image/*" 
                  required 
                  className="file-input-hidden"
              />
              {/* Custom button/span to replace the default file input look */}
              <span className="file-input-display">
                  {imageFile ? imageFile.name : 'Choose File...'}
              </span>
          </div>
      </div>

      <button type="submit" disabled={status === 'loading'} className="submit-product-button">
        {status === 'loading' ? 'Saving...' : 'Add Artifact to Database'}
      </button>
    </form>
  );
}