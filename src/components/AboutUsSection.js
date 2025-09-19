import React from "react";
import { FaLeaf, FaHandsHelping, FaHeart, FaUsers, FaArrowRight } from "react-icons/fa";

const AboutUsSection = () => {
  return (
    <section
      id="about-us"
      className="w-full bg-gradient-to-b from-white to-orange-50 py-20 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-600">Sonvitri Foundation</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Founded with compassion and driven by purpose, we're making a tangible difference in communities through focused initiatives and dedicated service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Text Content */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                <FaLeaf className="text-orange-600 text-xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Our Origin Story</h3>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed">
              Sonvitri Foundation was founded by two classmates who shared a vision to bring hope and support to communities in need. What started as a small initiative between friends has grown into a movement dedicated to creating lasting change.
            </p>
            
            <p className="text-gray-700 text-lg leading-relaxed">
              We focus on <span className="text-orange-600 font-medium">food distribution</span>, <span className="text-orange-600 font-medium">elder care</span>, and providing <span className="text-orange-600 font-medium">essential supplies</span> to those who need them most. Our work is guided by the principle that everyone deserves dignity, care, and support.
            </p>

            {/* Impact Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                <div className="flex items-center">
                  <div className="bg-orange-100 p-2 rounded-lg mr-3">
                    <FaHandsHelping className="text-orange-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-orange-600">50+</div>
                    <div className="text-sm text-gray-600">Volunteers</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                <div className="flex items-center">
                  <div className="bg-orange-100 p-2 rounded-lg mr-3">
                    <FaHeart className="text-orange-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-orange-600">500+</div>
                    <div className="text-sm text-gray-600">Lives Impacted</div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-xl shadow-lg hover:bg-orange-600 transition-all duration-300 mt-6 group max-w-xs"
            >
              <span className="mr-2">Our Full Story</span>
              <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right Visual Content */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-orange-100 to-orange-200 h-96 flex items-center justify-center">
                <div className="text-center p-8">
                  <FaUsers className="text-orange-300 text-6xl mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-orange-800">Community Focused</h3>
                  <p className="text-orange-700 mt-2">People helping people</p>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-200 rounded-2xl -z-10 opacity-70"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-orange-100 rounded-2xl -z-10 opacity-70"></div>
            
            {/* Floating Testimonial */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg max-w-xs border border-orange-200 transform rotate-3">
              <p className="text-sm text-gray-700 italic">"Their work has transformed our community with compassion and care."</p>
              <p className="text-xs text-orange-600 font-medium mt-2">- Local Resident</p>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <FaHandsHelping className="text-orange-600 text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Compassion in Action</h3>
            <p className="text-gray-600">We believe in showing empathy through tangible support that makes a real difference in people's lives.</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <FaUsers className="text-orange-600 text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Community First</h3>
            <p className="text-gray-600">Our initiatives are designed with and for the community, ensuring we address real needs effectively.</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition-shadow duration-300">
            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <FaHeart className="text-orange-600 text-2xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainable Impact</h3>
            <p className="text-gray-600">We're committed to creating programs that provide long-term benefits and foster self-reliance.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;