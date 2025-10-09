import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase'; // Import the configured Supabase client
import '../App.css'; 

export default function AdminLoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { email, password } = formData;

    if (!email || !password) {
        setError('Please enter both email (Admin ID) and password.');
        setLoading(false);
        return;
    }

    try {
      // Use Supabase's signInWithPassword method
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (authError) {
        setError('Login failed. Check your Admin ID (Email) and Password.');
        console.error('Supabase Auth Error:', authError.message);
      } else if (data.user) {
        // SUCCESS: Remove the alert and navigate immediately
        // Check if a user object was returned upon successful login
        navigate('/admin/dashboard'); 
      } else {
        // Handle unexpected successful response without user data (shouldn't happen with email/password)
        setError('Login response was successful but user data is missing. Please check Supabase logs.');
      }
      
    } catch (err) {
      setError('An unexpected error occurred during login.');
      console.error('Login Exception:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page-layout">
      <div className="login-card">
        <h2 className="login-header">Admin Control Panel</h2>
        <p className="login-subtext">Secure access for product management.</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="email">Admin ID (Email)</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="admin@yourdomain.com"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="login-submit-button" disabled={loading}>
            {loading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
      </div>
    </div>
  );
}