import React, { useState, useEffect } from "react";
import { FaQuoteLeft, FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    name: "Ramesh Kumar",
    role: "Community Member",
    quote: "Sonvitri's work has brought smiles to so many faces in our community. Their volunteers are dedicated and caring.",
    image: "👨🏽", // You can replace with actual images
    rating: 5,
    location: "New Delhi"
  },
  {
    name: "Anita Sharma",
    role: "Volunteer",
    quote: "Being part of Sonvitri Foundation has been life-changing. The opportunity to help others while growing personally is incredibly fulfilling.",
    image: "👩🏽", // You can replace with actual images
    rating: 5,
    location: "Gurgaon"
  },
  {
    name: "Vikram Singh",
    role: "Donor",
    quote: "I trust Sonvitri Foundation to use donations wisely. Their transparency and commitment to the community are truly inspiring.",
    image: "👨🏽‍💼", // You can replace with actual images
    rating: 5,
    location: "Noida"
  },
  {
    name: "Priya Mehta",
    role: "Community Elder",
    quote: "The elder care program has been a blessing. The volunteers treat us with such respect and kindness - they feel like family.",
    image: "👵🏽", // You can replace with actual images
    rating: 5,
    location: "Faridabad"
  },
  {
    name: "Arjun Patel",
    role: "Local Business Owner",
    quote: "Partnering with Sonvitri for our CSR initiatives has been rewarding. Their impact in the community is visible and measurable.",
    image: "👨🏽‍💻", // You can replace with actual images
    rating: 5,
    location: "New Delhi"
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-gradient-to-b from-orange-50 to-white py-20 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Voices of <span className="text-orange-600">Impact</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Hear from the people whose lives we've touched and those who make our work possible.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Testimonial Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-lg md:text-xl mr-1" />
                ))}
              </div>
              
              <FaQuoteLeft className="text-orange-300 text-3xl mb-6" />
              
              <p className="text-xl md:text-2xl text-gray-800 italic mb-8 leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </p>
              
              <div>
                <h4 className="font-semibold text-gray-900 text-lg md:text-xl">{testimonials[currentIndex].name}</h4>
                <p className="text-orange-600 mb-1">{testimonials[currentIndex].role}</p>
                <p className="text-gray-500 text-sm">{testimonials[currentIndex].location}</p>
              </div>
            </div>
            
            {/* Testimonial Image/Visual */}
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-12 flex flex-col items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-orange-300 flex items-center justify-center text-5xl mb-6">
                {testimonials[currentIndex].image}
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-orange-900 mb-2">Making a Difference</h3>
                <p className="text-orange-800">Together we create impact</p>
              </div>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-orange-600 hover:bg-orange-50 transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <FaArrowLeft />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-orange-600 hover:bg-orange-50 transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <FaArrowRight />
          </button>
        </div>

        {/* Testimonial Indicators */}
        <div className="flex justify-center space-x-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-orange-500 scale-125" : "bg-orange-200"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Additional Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border border-orange-100"
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm mr-1" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-4 italic">"{testimonial.quote.slice(0, 100)}..."</p>
              
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-orange-200 flex items-center justify-center text-xl mr-4">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{testimonial.name}</h4>
                  <p className="text-orange-600 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-orange-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Share Your Experience</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Have you volunteered with us or benefited from our programs? We'd love to hear your story.
          </p>
          <button className="px-8 py-3 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300 mr-4">
            Share Your Story
          </button>
          <button className="px-8 py-3 bg-white text-orange-500 border border-orange-300 font-semibold rounded-lg shadow-md hover:bg-orange-50 transition-all duration-300">
            Read More Testimonials
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;