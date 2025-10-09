import React, { useState, useEffect } from 'react';
import ProductCardSmall from './ProductCardSmall';
import '../App.css';

// 💥 IMPORTANT: We import the fetching function and the constants from artifacts.js
// This ensures we use the same constants defined in the data layer for consistency.
import { fetchArtifacts, ITEMS_PER_PAGE_PC, ITEMS_PER_PAGE_MOBILE } from '../data/artifacts'; 

export default function ProductsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  
  // State to hold fetched data, total count, and loading status
  const [currentProducts, setCurrentProducts] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  // Determine items per page based on screen size
  const itemsPerPage = isMobile ? ITEMS_PER_PAGE_MOBILE : ITEMS_PER_PAGE_PC;

  // Effect to update screen size on resize
  useEffect(() => {
    const handleResize = () => {
      // Sets isMobile state if screen width is 768px or less
      setIsMobile(window.innerWidth <= 768);
      // When the screen size changes and the layout shifts (e.g., from 16 to 8 items per page),
      // we reset the page to 1 to prevent being stranded on an empty page.
      setCurrentPage(1); 
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // *** Data Fetching Effect ***
  useEffect(() => {
    async function loadArtifacts() {
      setLoading(true);
      
      // Call the Supabase fetching function with current page and itemsPerPage
      const { data, count } = await fetchArtifacts({ page: currentPage, itemsPerPage });
      
      setCurrentProducts(data);
      setTotalItems(count);
      setLoading(false);
    }
    
    // Call the async function
    loadArtifacts();
    
  }, [currentPage, itemsPerPage]); // Re-run when page or screen size changes

  // Dynamic calculation of totalPages based on fetched totalItems
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleNext = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const handlePrev = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };
  
  // --- Render Logic with Loading/Empty State ---
  if (loading) {
    return <div className="products-page-container loading-state"><p>Loading Artifacts...</p></div>;
  }
  
  if (currentProducts.length === 0 && !loading) {
     return <div className="products-page-container loading-state"><p>No artifacts found. Please add data to your Supabase table.</p></div>;
  }

  return (
    <div className="products-page-container">
      <h1 className="page-header-title">Our Collection ({totalItems} Artifacts)</h1>

      <div className="product-grid">
        {currentProducts.map(artifact => (
          <ProductCardSmall key={artifact.id} artifact={artifact} /> 
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="pagination-controls">
        <button 
          onClick={handlePrev} 
          disabled={currentPage === 1}
          className="pagination-button"
        >
          Previous Page
        </button>

        <span className="page-info">
          Page {currentPage} of {totalPages}
        </span>

        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages || totalPages === 0}
          className="pagination-button"
        >
          Next Page
        </button>
      </div>
    </div>
  );
}