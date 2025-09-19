import React from "react";
import Hero from "../components/Hero";
import AboutUsSection from "../components/AboutUsSection";
import OurWorkSection from "../components/OurWorkSection";
import EventsGallerySection from "../components/EventsGallerySection";
import TestimonialsSection from "../components/TestimonialsSection";
import GetInvolvedSection from "../components/GetInvolvedSection";

const Home = () => {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>
      
      {/* About Us Section */}
      <section id="about">
        <AboutUsSection />
      </section>
      
      {/* Our Work Section */}
      <section id="work">
        <OurWorkSection />
      </section>
      
      {/* Gallery Section */}
      <section id="gallery">
        <EventsGallerySection />
      </section>
      
      {/* Impact Section */}
      <section id="impact">
        <TestimonialsSection />
      </section>
      
      {/* Get Involved Section */}
      <section id="involve">
        <GetInvolvedSection />
      </section>
      
      {/* Contact Section - You might want to add this later */}
      <section id="contact" className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-600">This section is coming soon...</p>
        </div>
      </section>
    </div>
  );
};

export default Home;