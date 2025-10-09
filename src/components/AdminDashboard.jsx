import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import AddProductForm from './AddProductForm';
import UpdateDeleteProducts from './UpdateDeleteProducts';
import EditProductModal from './EditProductModal'; 
import '../App.css'; 

export default function AdminDashboard() {
  // 1. Check Auth Status on load
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('add'); // 'add' or 'update'
  const [artifactToEdit, setArtifactToEdit] = useState(null); // Holds data of artifact being edited
  const [refreshToggle, setRefreshToggle] = useState(false); // Used to force refresh of the list

   // Function passed to the card list to open the modal
  // 💥 ADD THIS MISSING HANDLER 💥
  const handleEditRequest = (artifact) => {
      setArtifactToEdit(artifact);
  };
  
  // 💥 ADD THIS MISSING HANDLER 💥
  const handleCloseModal = () => {
      setArtifactToEdit(null);
  };
  
  // 💥 ADD THIS MISSING HANDLER 💥
  const handleUpdateSuccess = () => {
      // Flip the toggle to force the UpdateDeleteProducts component to re-fetch data
      setRefreshToggle(prev => !prev); 
  };     

  // Future: You would add a useEffect here to check if the user is authenticated
  // If not authenticated, redirect to /admin/login
  // For now, we assume the user is logged in after the successful login alert.

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      navigate('/admin/login');
    } else {
      console.error("Logout Error:", error.message);
      alert('Logout failed. Please try again.');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <header className="admin-header">
        <h1>🎨 Ava's Creation Admin Panel</h1>
        <div className="admin-controls">
            <button onClick={handleLogout} className="logout-button">
                Logout
            </button>
        </div>
      </header>

      <div className="admin-content-area">
        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            Add New Product
          </button>
          <button 
            className={`tab-button ${activeTab === 'update' ? 'active' : ''}`}
            onClick={() => setActiveTab('update')}
          >
            Update / Delete Products (Coming Soon)
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'add' && <AddProductForm />}
          {activeTab === 'update' && <UpdateDeleteProducts 
                key={refreshToggle} // Change key to force component re-render/re-fetch
                onEdit={handleEditRequest} 
            />}
        </div>
      </div>
       {/* 💥 NEW: Edit Modal Component 💥 */}
      {artifactToEdit && (
        <EditProductModal 
          artifact={artifactToEdit} 
          onClose={handleCloseModal} 
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}
    </div>
  );
}