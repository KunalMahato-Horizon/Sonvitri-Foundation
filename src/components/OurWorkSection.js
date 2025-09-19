import React, { useState } from "react";
import { FaUtensils, FaHandsHelping, FaGift, FaUsers, FaArrowRight } from "react-icons/fa";

const workItems = [
  {
    icon: <FaUtensils className="text-orange-600 text-4xl" />,
    title: "Food Distribution",
    description: "Providing nutritious meals to communities in need, ensuring no one goes hungry.",
    extendedDescription: "Our food distribution programs serve hundreds of meals each week, focusing on nutritional balance and cultural preferences. We partner with local restaurants and grocery stores to reduce food waste while addressing hunger.",
    stats: "500+ meals served monthly",
    imageClass: "bg-gradient-to-br from-orange-100 to-orange-200"
  },
  {
    icon: <FaHandsHelping className="text-orange-600 text-4xl" />,
    title: "Volunteering",
    description: "Organizing volunteers to support events and help communities directly.",
    extendedDescription: "We mobilize a dedicated team of volunteers who contribute their time and skills across all our initiatives. Our volunteer program includes training, team-building, and recognition events.",
    stats: "50+ active volunteers",
    imageClass: "bg-gradient-to-br from-yellow-100 to-orange-200"
  },
  {
    icon: <FaGift className="text-orange-600 text-4xl" />,
    title: "Donations & Supplies",
    description: "Collecting and distributing essential items to the people who need them most.",
    extendedDescription: "We coordinate donation drives for clothing, hygiene products, school supplies, and household essentials. Our transparent distribution system ensures items reach those most in need.",
    stats: "1000+ items distributed quarterly",
    imageClass: "bg-gradient-to-br from-amber-100 to-orange-200"
  },
  {
    icon: <FaUsers className="text-orange-600 text-4xl" />,
    title: "Community Support",
    description: "Engaging with communities to understand their needs and provide sustainable help.",
    extendedDescription: "We work directly with community leaders to identify needs and develop sustainable solutions. Our approach focuses on empowerment rather than dependency, creating lasting positive change.",
    stats: "2 communities actively supported",
    imageClass: "bg-gradient-to-br from-red-100 to-orange-200"
  },
];

const OurWorkSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedCard, setExpandedCard] = useState(null);

  return (
    <section id="our-work" className="w-full bg-gradient-to-b from-orange-50 to-white py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Initiatives</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Through focused programs and dedicated efforts, we're creating tangible impact in communities that need it most.
          </p>
        </div>

        {/* Initiative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {workItems.map((item, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer ${
                activeIndex === index ? "ring-2 ring-orange-500 shadow-xl" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Card Header with Icon */}
              <div className="p-6 pb-4 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
              
              {/* Stats Bar */}
              <div className="px-6 pb-4">
                <div className="text-xs font-medium text-orange-600 bg-orange-50 py-2 px-4 rounded-full inline-block">
                  {item.stats}
                </div>
              </div>
              
              {/* Hover/Active Expand Button */}
              <div className={`px-6 pb-6 transition-all duration-300 ${activeIndex === index ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                <button 
                  className="w-full py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors duration-300 flex items-center justify-center"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedCard(expandedCard === index ? null : index);
                  }}
                >
                  <span className="mr-2">{expandedCard === index ? "Show Less" : "Learn More"}</span>
                  <FaArrowRight className={`w-3 h-3 transition-transform duration-300 ${expandedCard === index ? "rotate-90" : ""}`} />
                </button>
              </div>
              
              {/* Expanded Content */}
              <div className={`overflow-hidden transition-all duration-500 ${expandedCard === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="p-6 pt-0 border-t border-orange-100">
                  <p className="text-gray-700 mb-4">{item.extendedDescription}</p>
                  <button className="text-orange-600 font-medium text-sm hover:text-orange-700 transition-colors duration-300">
                    See impact stories →
                  </button>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-orange-500 ${activeIndex === index ? "opacity-100" : "opacity-0"}`}></div>
            </div>
          ))}
        </div>

        {/* Detailed View */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image/Visual Area */}
            <div className={`p-12 flex items-center justify-center ${workItems[activeIndex].imageClass}`}>
              <div className="text-center">
                {workItems[activeIndex].icon}
                <h3 className="text-2xl font-bold text-orange-800 mt-4">{workItems[activeIndex].title}</h3>
                <p className="text-orange-700 mt-2">{workItems[activeIndex].stats}</p>
              </div>
            </div>
            
            {/* Content Area */}
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">How We Make an Impact</h3>
              <p className="text-gray-700 mb-6">{workItems[activeIndex].extendedDescription}</p>
              
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 mb-6">
                <h4 className="font-semibold text-orange-800 mb-2">Current Focus</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Expanding to serve 3 additional communities</li>
                  <li>Launching a weekend meals program for children</li>
                  <li>Developing skills training for volunteers</li>
                </ul>
              </div>
              
              <button className="inline-flex items-center px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300 group">
                <span className="mr-2">Support This Initiative</span>
                <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to get involved?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">Join our mission to create lasting change in communities through direct action and sustainable support.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-orange-500 text-white font-semibold rounded-lg shadow-md hover:bg-orange-600 transition-all duration-300">
              Volunteer With Us
            </button>
            <button className="px-8 py-3 bg-white text-orange-500 border border-orange-300 font-semibold rounded-lg shadow-md hover:bg-orange-50 transition-all duration-300">
              Make a Donation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWorkSection;