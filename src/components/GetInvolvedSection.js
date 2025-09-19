import React from "react";
import { FaHandsHelping, FaDonate, FaShareAlt, FaLightbulb, FaHeart, FaArrowRight } from "react-icons/fa";

const GetInvolvedSection = () => {
  return (
    <section
      id="get-involved"
      className="w-full bg-gradient-to-br from-orange-50 to-orange-100 py-20 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Join Our <span className="text-orange-500">Mission</span>
          </h2>
          <div className="w-24 h-1 bg-orange-300 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Together, we can create lasting change in our communities. Choose how you'd like to make a difference.
          </p>
        </div>

        {/* Involvement Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
          {/* Volunteer Card */}
          <div className="bg-white text-gray-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border border-orange-100">
            <div className="flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaHandsHelping className="text-orange-400 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Volunteer</h3>
              <p className="text-gray-600 mb-4 flex-grow">
                Join our team on the ground and make a direct impact through hands-on service.
              </p>
              <ul className="text-sm text-gray-500 mb-4 text-left w-full space-y-1">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Event support</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Skill-based volunteering</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Community outreach</span>
                </li>
              </ul>
              <a
                href="/volunteer"
                className="w-full py-3 bg-orange-100 text-orange-600 font-medium rounded-lg hover:bg-orange-200 transition-all duration-300 flex items-center justify-center group-hover:shadow-sm mt-auto"
              >
                <span className="mr-2">Join Now</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Donate Card */}
          <div className="bg-white text-gray-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border border-orange-100">
            <div className="flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaDonate className="text-orange-400 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Donate</h3>
              <p className="text-gray-600 mb-4 flex-grow">
                Support our programs financially and help sustain our community initiatives.
              </p>
              <ul className="text-sm text-gray-500 mb-4 text-left w-full space-y-1">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>One-time donations</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Monthly giving</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Corporate matching</span>
                </li>
              </ul>
              <a
                href="/donate"
                className="w-full py-3 bg-orange-100 text-orange-600 font-medium rounded-lg hover:bg-orange-200 transition-all duration-300 flex items-center justify-center group-hover:shadow-sm mt-auto"
              >
                <span className="mr-2">Donate Now</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Spread Awareness Card */}
          <div className="bg-white text-gray-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border border-orange-100">
            <div className="flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaShareAlt className="text-orange-400 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Spread Awareness</h3>
              <p className="text-gray-600 mb-4 flex-grow">
                Help us reach more people by sharing our mission with your network.
              </p>
              <ul className="text-sm text-gray-500 mb-4 text-left w-full space-y-1">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Social media sharing</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Community advocacy</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Event promotion</span>
                </li>
              </ul>
              <a
                href="/share"
                className="w-full py-3 bg-orange-100 text-orange-600 font-medium rounded-lg hover:bg-orange-200 transition-all duration-300 flex items-center justify-center group-hover:shadow-sm mt-auto"
              >
                <span className="mr-2">Share Now</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Partner Card */}
          <div className="bg-white text-gray-700 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 group border border-orange-100">
            <div className="flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FaLightbulb className="text-orange-400 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Partner With Us</h3>
              <p className="text-gray-600 mb-4 flex-grow">
                Explore collaboration opportunities for businesses and organizations.
              </p>
              <ul className="text-sm text-gray-500 mb-4 text-left w-full space-y-1">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Corporate partnerships</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Community collaborations</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-300 rounded-full mr-2"></div>
                  <span>Sponsorship opportunities</span>
                </li>
              </ul>
              <a
                href="/partner"
                className="w-full py-3 bg-orange-100 text-orange-600 font-medium rounded-lg hover:bg-orange-200 transition-all duration-300 flex items-center justify-center group-hover:shadow-sm mt-auto"
              >
                <span className="mr-2">Learn More</span>
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="bg-white rounded-2xl p-8 mb-12 shadow-sm border border-orange-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">50+</div>
              <div className="text-gray-600">Active Volunteers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-600">Meals Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">2</div>
              <div className="text-gray-600">Communities Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-orange-500 mb-2">100%</div>
              <div className="text-gray-600">Donor Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-orange-50 rounded-2xl p-8 md:p-12 shadow-sm border border-orange-100">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaHeart className="text-orange-400 text-4xl" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Make a Difference?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join hundreds of others who are already creating positive change in their communities. Every contribution matters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/volunteer"
              className="px-8 py-4 bg-orange-100 text-orange-600 font-semibold rounded-xl shadow-sm hover:bg-orange-200 transition-all duration-300 flex items-center justify-center"
            >
              <FaHandsHelping className="mr-2" />
              <span>Become a Volunteer</span>
            </a>
            <a
              href="/donate"
              className="px-8 py-4 bg-white text-orange-600 border border-orange-200 font-semibold rounded-xl shadow-sm hover:bg-orange-50 transition-all duration-300 flex items-center justify-center"
            >
              <FaDonate className="mr-2" />
              <span>Make a Donation</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;