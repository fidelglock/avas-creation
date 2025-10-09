import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import '../App.css';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY; 

export default function BookingForm() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get the product data passed from the 'Book Now' button
  const product = location.state?.product;

  // State for form fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '', // Stores only the 10 digits
    whatsappContact: false,
  });

  // State for UI feedback
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [error, setError] = useState('');

  // Redirect if no product data is found (user navigated directly)
  useEffect(() => {
    if (!product) {
      navigate('/', { replace: true }); // Go home, replace history entry
    }
  }, [product, navigate]);

  if (!product) {
    return null; // Don't render while redirecting
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'phone') {
      // 1. Strip non-digits
      const digitsOnly = value.replace(/\D/g, '');
      // 2. Limit to 10 digits
      const limitedDigits = digitsOnly.substring(0, 10);
      
      setFormData(prev => ({ ...prev, phone: limitedDigits }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const { name, phone } = formData;

    // --- 1. Robust Name Validation ---
    // Checks: 
    // 1. If length is less than 3
    // 2. If it contains mostly spaces or non-alphabetic characters (requires at least 3 letters)
    if (name.trim().length < 3 || name.replace(/[^a-zA-Z]/g, '').length < 3) {
        setError('Please enter a valid name (at least 3 meaningful characters).');
        return;
    }

    // --- 2. Phone Validation ---
    if (phone.length !== 10) {
        setError('Please enter a valid 10-digit Indian phone number.');
        return;
    }

    // 💥 ACTUAL EMAIL SENDING LOGIC 💥
    const RECIPIENT_EMAIL = import.meta.env.VITE_RECIPIENT_EMAIL;
    if (!RECIPIENT_EMAIL) {
            setError('System configuration error: Recipient email is missing.');
            console.error("VITE_RECIPIENT_EMAIL is not set.");
            return;
        }
    const templateParams = {
        to_email: RECIPIENT_EMAIL,
        user_name: name,
        user_phone: `+91 - ${phone}`,
        whatsapp_status: whatsappContact ? 'YES - Please contact via WhatsApp' : 'NO - Use standard call/SMS',

        // Artifact Details
        artifact_name: product.name,
        artifact_theme: product.theme,
        artifact_image: product.image, // URL of the image placeholder/actual image
        // You can add more artifact details here if needed
    };

     emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
        .then((response) => {
            console.log('SUCCESS! Email Sent:', response.status, response.text);
            setSubmissionStatus('success');

            // Set the company's notification email address here:
            // emailjs will deliver the template to the "To" email configured in your template/service.

            // Redirect logic
            setTimeout(() => {
                setSubmissionStatus(null);
                setFormData({ name: '', phone: '', whatsappContact: false });
                navigate('/', { replace: true }); 
            }, 5000);

        }, (err) => {
            console.log('FAILED! Email Error:', err);
            setError('Failed to send request. Please try again later.');
        });

    // --- Simulated Request Handling ---
    console.log("Booking Request Sent:", { 
        product, 
        user: { ...formData, phone: `+91 - ${phone}` } // Send the formatted number
    });
    
    setSubmissionStatus('success');
    
    // Reset form and UI after 5 seconds, then redirect home
    setTimeout(() => {
      setSubmissionStatus(null);
      setFormData({ name: '', phone: '', whatsappContact: false });
      navigate('/', { replace: true }); 
    }, 4000);
  };

  return (
    <div className="booking-page-layout">
      
      {/* 💥 LEFT COLUMN: RESTORED PRODUCT DETAILS 💥 */}
      <div className="booking-details-column">
        <h2 className="detail-header">Booking Artifact:</h2>
        <div className="detail-image-container">
          <img src={product.image} alt={product.name} className="detail-image" />
        </div>
        <h3 className="detail-name">{product.name}</h3>
        <p className="detail-description">{product.description}</p>
        <div className="detail-specs">
          <p><strong>Material:</strong> {product.material}</p>
          <p><strong>Theme:</strong> {product.theme}</p>
        </div>
      </div>

      {/* RIGHT COLUMN: THE FORM (with Validation Fixes) */}
      <div className="booking-form-column">
        {submissionStatus === 'success' ? (
          <div className="success-message">
            <h1>We have received your request!</h1>
            <p>We will be contacting you shortly to confirm the details and production timeline.</p>
          </div>
        ) : (
          <>
            <h2 className="form-header">Secure Your Handcrafted Artifact</h2>
            <form onSubmit={handleSubmit} className="booking-form">
              <label htmlFor="name">Full Name</label>
              {/* 💥 NEW: Wrap the Name input with the standard wrapper 💥 */}
            <div className="form-input-wrapper">
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

              <label>Phone Number</label>
              {/* 💥 NEW: Phone Input Group for prefix 💥 */}
              {/* 💥 UPDATE: Phone input already uses the wrapper (now renamed/unified) 💥 */}
                <div className="form-input-wrapper phone-input-group">
                <span className="phone-prefix">(India) +91 -</span>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength="10"
                    placeholder="e.g., 9876543210"
                    required
                />
                </div>

              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="whatsappContact"
                  name="whatsappContact"
                  checked={formData.whatsappContact}
                  onChange={handleChange}
                />
                <label htmlFor="whatsappContact">Can we contact you on WhatsApp?</label>
              </div>

              {error && <p className="form-error">{error}</p>}

              <button type="submit" className="form-submit-button">Send Booking Request</button>
            </form>

            <p className="trust-message">
              **No payment is required now.** Due to the handcrafted nature of our artifacts, production timelines vary. After submitting your request, we will contact you, **preferably via WhatsApp**, to discuss the creation timeline, final price, and delivery, ensuring transparency and trust throughout the process.
            </p>
          </>
        )}
      </div>
    </div>
  );
}