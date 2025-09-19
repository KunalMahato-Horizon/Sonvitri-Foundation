import React, { useState } from "react";
import { FaSearchPlus, FaCalendarAlt, FaMapMarkerAlt, FaUsers, FaArrowRight } from "react-icons/fa";

// Import sample images (reuse your Hero images or add more)
import img1 from "../assets/images/events/food-distribution/food-distribution-2025-01.jpg";
import img2 from "../assets/images/events/food-distribution/food-distribution-2025-02.jpg";
import img3 from "../assets/images/events/food-distribution/food-distribution-2025-03.jpg";
import img4 from "../assets/images/events/food-distribution/food-distribution-2025-04.jpg";
import img5 from "../assets/images/events/food-distribution/food-distribution-2025-05.jpg";
import img6 from "../assets/images/events/food-distribution/food-distribution-2025-06.jpg";
import img7 from "../assets/images/events/food-distribution/food-distribution-2025-07.jpg";
import img8 from "../assets/images/events/food-distribution/food-distribution-2025-08.jpg";

const galleryImages = [
  { 
    src: img1, 
    alt: "Community Food Distribution",
    title: "Community Food Distribution",
    date: "March 15, 2025",
    location: "Downtown Community Center",
    attendees: "50+ families served"
  },
  { 
    src: img2, 
    alt: "Volunteer Team Gathering",
    title: "Volunteer Team Gathering",
    date: "February 28, 2025",
    location: "Sonvitri Foundation HQ",
    attendees: "25 volunteers"
  },
  { 
    src: img3, 
    alt: "Elder Care Program",
    title: "Elder Care Program",
    date: "March 5, 2025",
    location: "Sunset Senior Home",
    attendees: "30 elders attended"
  },
  { 
    src: img4, 
    alt: "School Supplies Drive",
    title: "School Supplies Drive",
    date: "January 20, 2025",
    location: "Westside Elementary",
    attendees: "100+ students benefited"
  },
  { 
    src: img5, 
    alt: "Holiday Meal Service",
    title: "Holiday Meal Service",
    date: "December 25, 2024",
    location: "Community Hall",
    attendees: "75+ meals served"
  },
  { 
    src: img6, 
    alt: "Food Packing Event",
    title: "Food Packing Event",
    date: "November 12, 2024",
    location: "Central Warehouse",
    attendees: "40 volunteers"
  },
  { 
    src: img7, 
    alt: "Community Garden Initiative",
    title: "Community Garden Initiative",
    date: "October 5, 2024",
    location: "Northside Neighborhood",
    attendees: "Community collaboration"
  },
  { 
    src: img8, 
    alt: "Winter Clothing Drive",
    title: "Winter Clothing Drive",
    date: "January 8, 2025",
    location: "City Shelter",
    attendees: "200+ items donated"
  },
];

const EventsGallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  // Filter events by category (you could expand this with actual categories)
  const filteredImages = filter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.title.toLowerCase().includes(filter));

  return (
    <section id="events-gallery" className="w-full bg-gradient-to-b from-white to-orange-50 py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Events Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our journey through these captured moments of impact, community, and transformation.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === "all" ? "bg-orange-500 text-white" : "bg-white text-gray-700 border border-orange-200 hover:bg-orange-50"}`}
            onClick={() => setFilter("all")}
          >
            All Events
          </button>
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === "food" ? "bg-orange-500 text-white" : "bg-white text-gray-700 border border-orange-200 hover:bg-orange-50"}`}
            onClick={() => setFilter("food")}
          >
            Food Distribution
          </button>
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === "community" ? "bg-orange-500 text-white" : "bg-white text-gray-700 border border-orange-200 hover:bg-orange-50"}`}
            onClick={() => setFilter("community")}
          >
            Community Support
          </button>
          <button 
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === "volunteer" ? "bg-orange-500 text-white" : "bg-white text-gray-700 border border-orange-200 hover:bg-orange-50"}`}
            onClick={() => setFilter("volunteer")}
          >
            Volunteering
          </button>
        </div>

        {/* Asymmetric Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[120px] md:auto-rows-[150px] gap-4 md:gap-5 mb-12">
          {filteredImages.map((img, index) => {
            const spanClasses = (() => {
              // Create a more dynamic pattern
              const patterns = [
                "col-span-2 row-span-2",
                "col-span-1 row-span-1",
                "col-span-1 row-span-2",
                "col-span-2 row-span-1",
                "col-span-1 row-span-1",
                "col-span-1 row-span-1",
                "col-span-2 row-span-2",
                "col-span-2 row-span-1",
              ];
              return patterns[index % patterns.length];
            })();

            return (
              <div
                key={index}
                className={`${spanClasses} relative overflow-hidden rounded-xl shadow-md transition-all duration-500 hover:scale-105 hover:shadow-xl hover:z-10 group cursor-pointer`}
                onClick={() => openModal(img)}
              >
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  loading={index < 4 ? "eager" : "lazy"}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-sm md:text-base mb-1 truncate">{img.title}</h3>
                  <div className="flex items-center text-xs text-orange-200 mb-1">
                    <FaCalendarAlt className="mr-1" />
                    <span>{img.date}</span>
                  </div>
                  <div className="flex items-center text-xs text-white opacity-90">
                    <FaMapMarkerAlt className="mr-1" />
                    <span className="truncate">{img.location}</span>
                  </div>
                </div>
                
                {/* Zoom Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaSearchPlus className="text-white text-sm" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">25+</div>
              <div className="text-gray-600">Events Hosted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-600">Volunteer Hours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">1000+</div>
              <div className="text-gray-600">Lives Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">5</div>
              <div className="text-gray-600">Communities Served</div>
            </div>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center">
          <a
            href="/events"
            className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-xl shadow-lg hover:bg-orange-600 transition-all duration-300 group"
          >
            <span className="mr-2">Explore All Events</span>
            <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Modal for Image Details */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={closeModal}>
          <div className="relative max-w-4xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <button 
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors duration-300"
              onClick={closeModal}
            >
              &times;
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-full">
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.alt} 
                  className="object-cover w-full h-full"
                />
              </div>
              
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{selectedImage.title}</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-orange-600 mr-3" />
                    <span className="text-gray-700">{selectedImage.date}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="text-orange-600 mr-3" />
                    <span className="text-gray-700">{selectedImage.location}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <FaUsers className="text-orange-600 mr-3" />
                    <span className="text-gray-700">{selectedImage.attendees}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                </p>
                
                <button className="w-full py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-colors duration-300">
                  Share This Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default EventsGallerySection;