// src/components/Navbar.js

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Use Link and useLocation
import { FaBars, FaTimes, FaHeart, FaDonate, FaFacebook, FaInstagram, FaWhatsapp, FaChevronDown, FaSearch, FaUtensils, FaUsers, FaHandsHelping } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const searchRef = React.useRef(null);
  
  // Use useLocation hook to get the current URL path
  const location = useLocation();

  // The menuItems now contain correct paths for React Router
  const menuItems = [
    { name: 'Home', path: '/' },
    { 
      name: 'About Us', 
      path: '/about',
    },
    { 
      name: 'Our Work', 
      path: '/work',

    },
    { name: 'Gallery', path: '/gallery' },
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false); // Close mobile menu after clicking a link
  };

  const isLinkActive = (path) => {
    return location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm py-2 px-4 text-center">
        <p>🌟 Currently serving 500+ meals monthly & regular ashram visits. Join our mission!</p>
      </div>

      {/* Main Navbar */}
      <nav className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out
        ${scrolled 
          ? 'bg-white/95 backdrop-blur-xl shadow-2xl py-2 border-b border-orange-100' 
          : 'bg-gradient-to-r from-orange-50 via-orange-100 to-orange-50 py-3 shadow-lg'
        }
      `}>
        <div className="container mx-auto px-4 max-w-7xl flex justify-between items-center relative">
          {/* Logo with Home link */}
          <div 
            className="flex items-center space-x-3 z-10 cursor-pointer"
          >
            <div className={`
              flex items-center justify-center rounded-full shadow-lg transition-all duration-500
              ${scrolled 
                ? 'w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600' 
                : 'w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 ring-2 ring-white ring-opacity-50'
              }
            `}>
              <FaHandsHelping className="text-white text-lg" />
            </div>
            <div className="flex flex-col">
              <h1 className={`
                font-bold transition-all duration-300
                ${scrolled ? 'text-gray-800 text-xl' : 'text-gray-800 text-2xl'}
              `}>
                Sonvitri
              </h1>
              <p className={`
                text-xs font-medium transition-all duration-300
                ${scrolled ? 'text-gray-600' : 'text-gray-600'}
              `}>
                Foundation
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <div 
                key={item.path}
                className="relative group"
                onMouseEnter={() => setDropdownOpen(item.path)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                <Link
                  to={item.path}
                  className={`
                    relative px-4 py-2.5 rounded-full transition-all duration-300 flex items-center
                    ${isLinkActive(item.path)
                      ? 'bg-white text-orange-600 scale-105 font-semibold shadow-lg ring-2 ring-orange-200' 
                      : 'text-gray-700 hover:bg-white hover:text-orange-600'
                    }
                  `}
                >
                  {item.name}
                  {item.dropdown && <FaChevronDown className="ml-1 text-xs transition-transform duration-300 group-hover:rotate-180" />}
                </Link>
                
                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className={`
                    absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl py-2 opacity-0 invisible transition-all duration-300 transform translate-y-2
                    ${dropdownOpen === item.path ? 'opacity-100 visible translate-y-0' : ''}
                  `}>
                    {item.dropdown.map(dropItem => (
                      <Link
                        key={dropItem.path}
                        to={dropItem.path}
                        onClick={handleLinkClick}
                        className={`flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors border-b border-gray-100 last:border-b-0 w-full text-left ${isLinkActive(dropItem.path) ? 'font-semibold text-orange-600' : ''}`}
                      >
                        {dropItem.icon}
                        <span>{dropItem.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side Actions & Mobile Toggle */}
          <div className="flex items-center space-x-3 z-10">
            {/* Search Button */}
            <div className="relative" ref={searchRef}>
              <button onClick={() => setSearchOpen(!searchOpen)} className={`p-2.5 rounded-full transition-all duration-300 ${scrolled ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' : 'bg-white text-orange-600 hover:bg-orange-100'}`}>
                <FaSearch />
              </button>
              {searchOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-lg w-80">
                  <input type="text" placeholder="Search..." className="w-full px-4 py-3 border-0 focus:ring-0 focus:outline-none" />
                </div>
              )}
            </div>
            
            <Link to="/donate" className={`hidden md:flex items-center space-x-2 px-5 py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md hover:from-orange-600 hover:to-orange-700 relative overflow-hidden group`}>
              <span className="relative z-10 flex items-center">
                <FaHeart className="text-sm mr-2" />
                <span>Support Our Work</span>
              </span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setIsOpen(true)} className={`lg:hidden p-3 rounded-full transition-all duration-300 ${scrolled ? 'bg-orange-100 text-orange-600 hover:bg-orange-200' : 'bg-white text-orange-600 hover:bg-orange-100 shadow-md'}`}>
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Menu Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-orange-50 to-orange-100 shadow-2xl z-50 transform transition-all duration-500 ease-out lg:hidden flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <Link to="/" onClick={handleLinkClick} className="flex items-center space-x-3">
              {/* Your logo markup */}
            </Link>
            <button onClick={() => setIsOpen(false)} className="p-2 text-gray-600 hover:text-red-500 transition-colors">
              <FaTimes className="text-xl" />
            </button>
          </div>
          
          {/* Menu Items */}
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <div key={item.path}>
                <Link
                  to={item.path}
                  className={`w-full text-left py-3 px-4 rounded-2xl transition-all duration-300 ${isLinkActive(item.path) ? 'bg-orange-100 text-orange-600 font-semibold shadow-md' : 'text-gray-700 hover:bg-orange-100 hover:text-orange-600'}`}
                  onClick={handleLinkClick}
                >
                  <div className="flex items-center justify-between">
                    <span>{item.name}</span>
                    {item.dropdown && <FaChevronDown className="text-xs" />}
                  </div>
                </Link>
                
                {/* Mobile Dropdown */}
                {item.dropdown && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.dropdown.map(dropItem => (
                      <Link
                        key={dropItem.path}
                        to={dropItem.path}
                        className={`flex items-center py-2 px-4 text-sm transition-colors w-full text-left ${isLinkActive(dropItem.path) ? 'text-orange-600 font-medium' : 'text-gray-600 hover:text-orange-600'}`}
                        onClick={handleLinkClick}
                      >
                        {dropItem.icon}
                        <span>{dropItem.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;