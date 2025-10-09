import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import '../App.css'; 


// ----------------------------------------------------------------------
// 💥 1. STANDALONE HELPER COMPONENT (Fixes focus loss issue) 💥
// ----------------------------------------------------------------------

// Component for a single editable form row (Name, Theme, Material, Price, Description)
const EditableField = ({ label, name, type = 'text', formData, handleChange, editState, toggleEdit }) => (
  <div className="modal-form-row">
      <label className="modal-label">{label}</label>
      <div className="modal-input-group">
          {/* Use textarea for description, input for everything else */}
          {type === 'textarea' ? (
              <textarea
                  name={name}
                  value={formData[name] || ''}
                  onChange={handleChange}
                  disabled={!editState[name]} 
                  rows="3"
              />
          ) : (
              <input
                  type={type}
                  name={name}
                  value={formData[name] || ''}
                  onChange={handleChange}
                  disabled={!editState[name]} 
                  required={type !== 'textarea'}
              />
          )}
          <button 
              type="button" 
              className={`edit-switch ${editState[name] ? 'on' : 'off'}`}
              onClick={() => toggleEdit(name)}
              title={`Toggle edit for ${label}`}
          >
              {editState[name] ? 'Edit ON' : 'Edit OFF'}
          </button>
      </div>
  </div>
);

// Component for the combined Height and Width fields
const EditableSizeField = ({ formData, handleChange, editState, toggleEdit }) => {
    const isEditing = editState.size_h || editState.size_w;

    const handleToggleSize = () => {
        // Toggle both size fields simultaneously
        const newState = !isEditing;
        // We call toggleEdit for both fields
        toggleEdit('size_h');
        toggleEdit('size_w');
    };
    
    // Disable inputs if the combined switch is OFF
    const isDisabled = !isEditing;

    return (
        <div className="modal-form-row size-group">
            <label className="modal-label">Size (H x W)</label>
            <div className="modal-input-group size-inputs">
                <input
                    type="number"
                    name="size_h"
                    value={formData.size_h || ''}
                    onChange={handleChange}
                    disabled={isDisabled}
                    placeholder="Height"
                    required
                />
                <span className="size-separator">x</span>
                <input
                    type="number"
                    name="size_w"
                    value={formData.size_w || ''}
                    onChange={handleChange}
                    disabled={isDisabled}
                    placeholder="Width"
                    required
                />
                <button 
                    type="button" 
                    className={`edit-switch ${isEditing ? 'on' : 'off'}`}
                    onClick={handleToggleSize}
                    title="Toggle edit for Size"
                >
                    {isEditing ? 'Edit ON' : 'Edit OFF'}
                </button>
            </div>
        </div>
    );
};


// ----------------------------------------------------------------------
// 💥 2. MAIN COMPONENT 💥
// ----------------------------------------------------------------------

// The modal receives the product data and a function to close itself
export default function EditProductModal({ artifact, onClose, onUpdateSuccess }) {
  const [formData, setFormData] = useState({});
  const [editState, setEditState] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (artifact) {
      // Initialize form data, converting 'size' back into H and W for the form
      const [h = '', w = ''] = artifact.size ? artifact.size.split(' x ') : ['', ''];

      setFormData({
        id: artifact.id,
        name: artifact.name,
        description: artifact.description,
        theme: artifact.theme,
        material: artifact.material,
        price: artifact.price,
        size_h: h.trim(), 
        size_w: w.trim(),
      });
      // Initialize all edit switches to OFF (false)
      setEditState({ 
          name: false, description: false, theme: false, 
          material: false, price: false, size_h: false, size_w: false 
      });
    }
  }, [artifact]);

  const toggleEdit = (field) => {
    setEditState(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const anyFieldEdited = Object.values(editState).some(state => state === true);

    if (!anyFieldEdited) {
        setError("No fields were enabled for editing. Toggle a switch to make changes.");
        setLoading(false);
        return;
    }

    try {
        const sizeString = `${formData.size_h} x ${formData.size_w}`;
        const updatePayload = {};

        // Prepare the payload (only include fields that were marked as editable)
        if (editState.name) updatePayload.name = formData.name;
        if (editState.description) updatePayload.description = formData.description;
        if (editState.theme) updatePayload.theme = formData.theme;
        if (editState.material) updatePayload.material = formData.material;
        if (editState.price) updatePayload.price = parseFloat(formData.price) || 0;

        // Size field
        if (editState.size_h || editState.size_w) updatePayload.size = sizeString;

        if (Object.keys(updatePayload).length === 0) {
              setError("Please enable a field with its switch before submitting.");
              setLoading(false);
              return;
        }

        // Perform the Supabase update
        const { error: dbError } = await supabase
          .from('artifacts')
          .update(updatePayload)
          .eq('id', artifact.id);

        if (dbError) {
          throw new Error(dbError.message);
        }

        onUpdateSuccess();
        onClose(); 

    } catch (err) {
        console.error("Update Error:", err);
        setError(`Update Failed: ${err.message}`);
    } finally {
        setLoading(false);
    }
  };

  if (!artifact) return null;

  // Props bundle for cleaner JSX
  const fieldProps = { formData, handleChange, editState, toggleEdit };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Artifact: {artifact.name}</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
            {error && <p className="form-message error">{error}</p>}

            {/* Standard Fields */}
            <EditableField label="Name" name="name" {...fieldProps} />
            <EditableField label="Theme" name="theme" {...fieldProps} />
            <EditableField label="Material" name="material" {...fieldProps} />
            <EditableField label="Price" name="price" type="number" {...fieldProps} />

            {/* Size Fields */}
            <EditableSizeField {...fieldProps} />

            {/* Description Field */}
            <EditableField label="Description" name="description" type="textarea" {...fieldProps} />

            <button type="submit" className="submit-update-button" disabled={loading}>
                {loading ? 'Updating...' : 'Save Changes'}
            </button>
        </form>
      </div>
    </div>
  );
}