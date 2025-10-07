import React, { useState } from 'react'; // 💥 Import useState 💥
import { useNavigate } from 'react-router-dom';
import '../App.css';

// 💥 NEW: Dynamically import all 6 images 💥
import img1 from '../assets/img/1.jpg';
import img2 from '../assets/img/2.jpg';
import img3 from '../assets/img/3.jpg';
import img4 from '../assets/img/4.jpg';
import img5 from '../assets/img/5.jpg';
import img6 from '../assets/img/6.jpg';

// Map the imported images to an array for easy access
const images = [img1, img2, img3, img4, img5, img6];

// Placeholder image for the product
//const PRODUCT_IMAGE_PLACEHOLDER = 'https://via.placeholder.com/300x350/250042/ff33cc?text=ARTIFACT+IMAGE';

// Base details for all artifacts
const BASE_DETAILS = {
  material: "Original Gamari Wood",
  availability: "Contact for Availability (Hand-Crafted)",
  cta: "Book Now"
};

// Generate dummy data for 6 artifacts
const artifactsData = [
  { id: 0, name: "Artifact 1: Tribal Face Mask", description: "A beautifully hand-carved piece representing ancient tribal motifs of the Deccan plateau.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 1, name: "Artifact 2: Egyptian Princess", description: "Intricate depiction of ancient Egyptian era artifacts, symbolizing immortality and beauty.", theme: "Fusion Global Art", ...BASE_DETAILS },
  { id: 2, name: "Artifact 3: Ancient Tribal Chief", description: "Inspired by the ancient African tribal culture, a wooden carving of the face of elder tribals.", theme: "Fusion Global Art", ...BASE_DETAILS },
  { id: 3, name: "Artifact 4: Ganesha Relief", description: "The Remover of Obstacles, carved in low relief, perfect for an entryway.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 4, name: "Artifact 5: Godess Mother", description: "The wish-fulfilling divine mother, a symbol of abundance and prosperity.", theme: "Traditional Indian Heritage", ...BASE_DETAILS },
  { id: 5, name: "Artifact 6: Mayan Tribal Chief", description: "A fluidic carving of a Tribal chieftain lord, inspired by ancient Mayan civilization sculptures.", theme: "Fusion Global Art", ...BASE_DETAILS },
];


export default function MainContent() {
  // 💥 State to track the current artifact index 💥
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const currentArtifact = artifactsData[currentIndex];
  const totalArtifacts = artifactsData.length;

    // 💥 NEW: Get the current image path using the index 💥
  const currentImage = images[currentIndex]; 

  // Logic to move to the next artifact
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalArtifacts);
  };

  // Logic to move to the previous artifact
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalArtifacts) % totalArtifacts);
  };

  // --- Product Card Component (Now nested within MainContent) ---
const ProductCard = () => (
  // We wrap the product card with the navigation arrows container
  <div className="product-card-container">

    {/* 💥 LEFT ARROW BUTTON 💥 */}
    <div className="nav-arrow-button nav-left" onClick={handlePrev} title="Previous Artifact">
      <span>&lt;</span>
    </div>

    {/* The actual Product Card */}
    <div className="product-card">
      <div className="product-image-container">
        {/* 💥 REMOVE the old nav-zone divs from here 💥 */}
        {/* <img src={PRODUCT_IMAGE_PLACEHOLDER} alt={currentArtifact.name} className="product-image" /> */}
        <img src={currentImage} alt={currentArtifact.name} className="product-image" />
      </div>

      <div className="product-details">
        <h3 className="product-name">{currentArtifact.name}</h3>
        <p className="product-description">{currentArtifact.description}</p>

        <div className="product-specs">
            <p><strong>Material:</strong> {currentArtifact.material}</p>
            <p><strong>Theme:</strong> {currentArtifact.theme}</p>
            <p className="availability-status">{currentArtifact.availability}</p>
        </div>

        <button className="cta-button" onClick={handleBookNow}>{currentArtifact.cta}</button>
      </div>
    </div>

    {/* 💥 RIGHT ARROW BUTTON 💥 */}
    <div className="nav-arrow-button nav-right" onClick={handleNext} title="Next Artifact">
      <span>&gt;</span>
    </div>

  </div>
);

// Function to handle the Book Now click
  const handleBookNow = () => {
    // 💥 Key Requirement: Navigate and pass the current product data in the 'state' 💥
    navigate('/book', { state: { product: { 
        name: currentArtifact.name,
        description: currentArtifact.description,
        material: currentArtifact.material,
        theme: currentArtifact.theme,
        image: currentImage, // Pass the image path
    }}});
  };

// --- End Product Card Component ---
  
  return (
    <main className="page-body">

      {/* 1. Hero/Introductory Banner */}
      <section className="hero-section">
        <h2 className="hero-title">Where Art, History and Culture Adorn Your Walls</h2>
        <p className="hero-subtitle">Bringing the soul of ancient Indian handicraft into the modern homes.</p>
      </section>

      {/* 2. Product Showcase - The Slider */}
      <section className="product-showcase">
        <h2 className="showcase-heading">Featured Items ({currentIndex + 1} / {totalArtifacts})</h2>
        <ProductCard />
      </section>

    </main>
  );
}