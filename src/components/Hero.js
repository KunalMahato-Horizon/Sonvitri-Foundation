import React, { useState, useEffect } from "react";
import { FaHeart, FaHandsHelping, FaUtensils, FaUsers, FaArrowRight } from "react-icons/fa";

// Import all images
import img1 from "../assets/images/events/food-distribution/food-distribution-2025-01.jpg";
import img2 from "../assets/images/events/food-distribution/food-distribution-2025-02.jpg";
import img3 from "../assets/images/events/food-distribution/food-distribution-2025-03.jpg";
import img4 from "../assets/images/events/food-distribution/food-distribution-2025-04.jpg";
import img5 from "../assets/images/events/food-distribution/food-distribution-2025-05.jpg";
import img6 from "../assets/images/events/food-distribution/food-distribution-2025-06.jpg";
import img7 from "../assets/images/events/food-distribution/food-distribution-2025-07.jpg";
import img8 from "../assets/images/events/food-distribution/food-distribution-2025-08.jpg";

const images = [
  { src: img1, alt: "Food Distribution 1" },
  { src: img2, alt: "Food Distribution 2" },
  { src: img3, alt: "Food Distribution 3" },
  { src: img4, alt: "Food Distribution 4" },
  { src: img5, alt: "Food Distribution 5" },
  { src: img6, alt: "Food Distribution 6" },
  { src: img7, alt: "Food Distribution 7" },
  { src: img8, alt: "Food Distribution 8" },
];

// Impact statistics
const impactStats = [
  { icon: <FaUtensils className="text-orange-600" />, number: "500+", label: "Meals Served" },
  { icon: <FaHandsHelping className="text-orange-600" />, number: "50+", label: "Volunteers" },
  { icon: <FaUsers className="text-orange-600" />, number: "2", label: "Communities Served" },
  { icon: <FaHeart className="text-orange-600" />, number: "100%", label: "Donor Satisfaction" },
];

const Hero = () => {
  const [currentStat, setCurrentStat] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % impactStats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full min-h-screen bg-white overflow-hidden">
      <section
        id="hero"
        className="grid grid-cols-1 md:grid-cols-2 min-h-screen scroll-mt-24 relative bg-gradient-to-br from-orange-50 via-white to-orange-50"
      >
        {/* Left Text Content */}
        <div
          className={`flex flex-col justify-center items-start p-8 md:p-12 lg:p-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="mb-6">
            <span className="text-orange-500 font-semibold text-lg bg-orange-100 px-4 py-2 rounded-full">
              Sonvitri Foundation
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-orange-600">Helping Hands,</span>
            <br />
            <span className="text-gray-800">Healing Hearts</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl leading-relaxed">
            Founded by two classmates with a vision to make a difference, Sonvitri Foundation brings hope and nourishment to communities in need through food distribution, elder care, and essential supplies.
          </p>

          {/* Impact Stats */}
          <div className="mb-8 grid grid-cols-2 gap-4 w-full max-w-md">
            {impactStats.map((stat, index) => (
              <div
                key={index}
                className={`bg-white p-4 rounded-xl shadow-md border border-orange-100 transition-all duration-500 ${
                  currentStat === index ? "scale-105 shadow-lg border-orange-300" : "scale-100"
                }`}
              >
                <div className="flex items-center">
                  <div className="bg-orange-100 p-3 rounded-lg mr-3">
                    <div className="text-xl">{stat.icon}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <a
              href="#get-involved"
              className="flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 hover:bg-orange-600 group"
              aria-label="Get involved in supporting the community"
            >
              <span className="mr-2">Join Our Mission</span>
              <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#our-work"
              className="flex items-center justify-center px-8 py-4 bg-white text-orange-500 border border-orange-300 font-semibold rounded-xl shadow-md transform hover:scale-105 transition-all duration-300 hover:bg-orange-50"
              aria-label="Learn about our work"
            >
              <span>See Our Impact</span>
            </a>
          </div>
        </div>

        {/* Right Image Grid */}
        <div className="relative flex items-center justify-center p-4 md:p-6 lg:p-8">
          {/* Floating elements */}
          <div className="absolute top-10 right-10 w-16 h-16 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-8 w-12 h-12 bg-orange-300 rounded-full opacity-30 animate-bounce"></div>

          <div className="relative max-w-lg w-full overflow-hidden">
            <div className="grid grid-cols-4 auto-rows-[150px] gap-3 p-4 md:p-6 z-10 relative bg-gradient-to-br from-white via-orange-50 to-white rounded-2xl shadow-xl border border-orange-100">
              {images.map((img, index) => {
                const spanClasses = (() => {
                  switch (index) {
                    case 0:
                      return "col-span-2 row-span-2";
                    case 1:
                      return "col-span-2 row-span-1";
                    case 2:
                      return "col-span-1 row-span-2";
                    case 3:
                      return "col-span-1 row-span-1";
                    case 4:
                      return "col-span-2 row-span-1";
                    case 5:
                      return "col-span-1 row-span-1";
                    case 6:
                      return "col-span-1 row-span-2";
                    case 7:
                      return "col-span-2 row-span-1";
                    default:
                      return "col-span-1 row-span-1";
                  }
                })();

                return (
                  <div
                    key={index}
                    className={`${spanClasses} relative overflow-hidden rounded-xl shadow-md transition-all duration-700 hover:scale-105 hover:shadow-lg hover:z-20`}
                    style={{ transitionDelay: `${index * 0.1}s` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
                      <p className="text-white text-xs font-medium">View More</p>
                    </div>
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="object-cover w-full h-full"
                      loading={index < 4 ? "eager" : "lazy"}
                    />
                  </div>
                );
              })}
            </div>

            {/* Decorative */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-orange-100 rounded-2xl -z-10"></div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-200 rounded-2xl -z-10"></div>
          </div>

          {/* Testimonial */}
          <div className="absolute bottom-10 left-4 md:left-10 bg-white p-4 rounded-xl shadow-lg max-w-xs border border-orange-200 transform rotate-2 z-20 md:block hidden">
            <p className="text-sm text-gray-700 italic">
              "Sonvitri's work has brought smiles to so many faces in our community."
            </p>
            <p className="text-xs text-orange-600 font-medium mt-2">- Community Member</p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center">
            <p className="text-xs text-gray-500 mb-1">Scroll to explore</p>
            <svg
              className="w-6 h-6 text-orange-500"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
