import React from 'react';
// 💥 NEW: Import components for routing 💥
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import BookingForm from './components/BookingForm'; // 💥 NEW: Form Component 💥
import './App.css';

// The MainLayout wraps components that appear on every page (Header/Footer)
const MainLayout = ({ children }) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the Home Page */}
        <Route path="/" element={<MainLayout><MainContent /></MainLayout>} />

        {/* 💥 NEW: Route for the Booking Form 💥 */}
        <Route path="/book" element={<MainLayout><BookingForm /></MainLayout>} />
      </Routes>
    </Router>
  );
}

export default App;