import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import OurWorkPage from "./pages/Ourwork";
import GalleryPage from "./pages/Gallery";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />}/>
        <Route path="/work" element={<OurWorkPage />}/>
        <Route path="/gallery" element={<GalleryPage />}/>
        {/* Redirect any unknown routes to home */}
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </Router>
  );
}