import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { About, Home, Projects, ProjectDetails, Contact } from './pages'
import { Banner, ScrollToTop } from './components/appLevelComponents'
import './App.css';

function App() {
  return (
    <div>

      <Banner/>
      <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projectdetailpage/:slug" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
    </div>
  );
}

export default App
