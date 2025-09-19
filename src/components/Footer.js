import React from 'react';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaHeart,
  FaHandsHelping,
  FaArrowRight
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-200 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
                <FaHandsHelping className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold text-white">Sonvitri Foundation</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Bringing hope and nourishment to communities in need through food distribution, 
              elder care, and essential supplies. Founded by classmates with a vision to make a difference.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-200 hover:bg-orange-500 hover:text-white transition-all duration-300">
                <FaFacebookF className="text-sm" />
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-200 hover:bg-orange-500 hover:text-white transition-all duration-300">
                <FaTwitter className="text-sm" />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-200 hover:bg-orange-500 hover:text-white transition-all duration-300">
                <FaInstagram className="text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white pb-2 border-b border-gray-700">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                <FaArrowRight className="text-orange-500 text-xs mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                Home
              </a></li>
              <li><a href="/about" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                <FaArrowRight className="text-orange-500 text-xs mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                About Us
              </a></li>
              <li><a href="/events" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                <FaArrowRight className="text-orange-500 text-xs mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                Events
              </a></li>
              <li><a href="/gallery" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                <FaArrowRight className="text-orange-500 text-xs mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                Gallery
              </a></li>
              <li><a href="/get-involved" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                <FaArrowRight className="text-orange-500 text-xs mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                Get Involved
              </a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white pb-2 border-b border-gray-700">Our Programs</h3>
            <ul className="space-y-3">
              <li><a href="/food-distribution" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Food Distribution</a></li>
              <li><a href="/elder-care" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Elder Care</a></li>
              <li><a href="/essential-supplies" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Essential Supplies</a></li>
              <li><a href="/community-support" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Community Support</a></li>
              <li><a href="/volunteer-program" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">Volunteer Program</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white pb-2 border-b border-gray-700">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-orange-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123 NGO Street, Community Area, New Delhi, India - 110001</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-orange-500 flex-shrink-0" /> 
                <span className="text-gray-400 text-sm">info@sonvitri.org</span>
              </div>
              <div className="flex items-center">
                <FaPhoneAlt className="mr-3 text-orange-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+91 12345 67890</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3 text-white">Stay Updated</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email address"
                  className="flex-grow px-4 py-2 bg-gray-800 text-sm text-white placeholder-gray-500 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-r-lg hover:bg-orange-600 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-t border-gray-800">
          <div>
            <h4 className="text-sm font-semibold mb-3 text-white">Legal</h4>
            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
              <a href="/privacy-policy" className="hover:text-orange-400 transition-colors duration-300">Privacy Policy</a>
              <a href="/terms-conditions" className="hover:text-orange-400 transition-colors duration-300">Terms & Conditions</a>
              <a href="/disclaimer" className="hover:text-orange-400 transition-colors duration-300">Disclaimer</a>
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center px-4 py-2 bg-gray-800 rounded-lg">
              <FaHeart className="text-orange-500 mr-2" />
              <span className="text-xs text-gray-400">Registered NGO under Indian Trust Act</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center pt-8 border-t border-gray-800">
          <p className="text-sm text-gray-500">
            &copy; 2024 Sonvitri Foundation. All rights reserved. | Made with <FaHeart className="inline text-orange-500 text-xs" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;