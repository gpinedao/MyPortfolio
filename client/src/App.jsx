import React from "react";

// Importing routing components from react-router-dom
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importing shared layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importing page components
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Services from './pages/Services';
import Contact from './pages/Contact';

function App() {
  return (
      // Wrapping the entire app in Router to enable routing
    <Router>
      {/* Navbar displayed on all pages */}
      <Navbar />
      
      {/* Defining routes for each page */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
       {/* Footer displayed on all pages */}
      <Footer />
    </Router>
  );
}

export default App;

