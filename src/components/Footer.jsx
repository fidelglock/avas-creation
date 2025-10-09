import React from 'react';
import '../App.css';

// 💥 NEW: Import the actual logo files 💥
import viteLogo from '../assets/logos/vite.png'; 
import reactLogo from '../assets/logos/react.svg';
import gemLogo from '../assets/logos/gemini.png';
import supaLogo from '../assets/logos/supabase.png';
import vercelLogo from '../assets/logos/vercel.svg';

// Logo Placeholder component is no longer needed, but we'll leave 
// the structure for future additions (like a PostgreSQL logo).
const TechLogo = ({ src, alt }) => (
  <img src={src} alt={alt} className="tech-logo-image" />
);

export default function Footer() {
  return (
    <footer className="page-footer-container">
      {/* Announcement Marquee Area */}
      <div className="footer-announcement">
        <marquee behavior="scroll" direction="left" scrollamount="6">
          **NEW ARRIVALS!** Discover the "Agni Series" of wall hangings inspired by the Vedic Fire. | **LIMITED STOCK!** Free shipping on all orders over ₹4999. | 🛠️ Handcrafted quality guaranteed. **NEW ARRIVALS!** Discover the "Agni Series" of wall hangings inspired by the Vedic Fire. | **LIMITED STOCK!** Free shipping on all orders over ₹4999.
        </marquee>
      </div>

      {/* Bottom Footer Area */}
      <div className="page-footer">
        <div className="footer-left">
          <p>&copy; 2025 Ava's Creation. All rights reserved.</p>
        </div>

        <div className="footer-credits">
          <span style={{ marginRight: '10px' }}>Built using:</span>

          {/* 💥 REPLACED: Use actual logo components 💥 */}
          <TechLogo src={viteLogo} alt="Vite" />
          <TechLogo src={reactLogo} alt="React" />
          <TechLogo src={gemLogo} alt="Gemini" />
          <TechLogo src={supaLogo} alt="Supabase" />
          <TechLogo src={vercelLogo} alt="Vercel" />
          {/* Future Logos like 'Postgres', 'AWS' will be added here */}
        </div>
      </div>
    </footer>
  );
}