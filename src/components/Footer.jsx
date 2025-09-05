// src/components/Footer.jsx
import React from "react";
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E6D5B8]/30 to-transparent"></div>
      <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-[#E6D5B8]/5 to-transparent rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-tl from-[#C2A67E]/8 to-transparent rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Main Footer Content */}
        <div className="py-8 sm:py-12 md:py-16">
          {/* Brand Section */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                Shopverse
              </span>
            </h3>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto leading-relaxed mb-4 sm:mb-6 md:mb-8 px-4 sm:px-0">
              Your one-stop destination for modern lifestyle products.
            </p>
            
            {/* Social Media */}
            <div className="flex justify-center space-x-3 sm:space-x-4 md:space-x-6">
              {[
                { icon: <Facebook size={16} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />, label: "Facebook" },
                { icon: <Twitter size={16} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />, label: "Twitter" },
                { icon: <Instagram size={16} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />, label: "Instagram" }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="group w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/10 rounded-xl sm:rounded-2xl flex items-center justify-center hover:from-[#E6D5B8]/30 hover:to-[#C2A67E]/20 transition-all duration-300 hover:scale-110 hover:rotate-3"
                  aria-label={social.label}
                >
                  <div className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Sections */}
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 lg:gap-20 mb-8 sm:mb-12 md:mb-16">
              {/* Quick Links */}
              <div className="text-center sm:text-left">
                <h4 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-gray-200">Quick Links</h4>
                <div className="space-y-2 sm:space-y-3">
                  {['Home', 'Shop', 'About', 'Contact'].map((link, index) => (
                    <div key={index}>
                      <a 
                        href="#" 
                        className="group flex items-center justify-center sm:justify-start text-gray-400 hover:text-white transition-all duration-300"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300 text-sm sm:text-base">{link}</span>
                        <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="text-center sm:text-left">
                <h4 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-gray-200">Categories</h4>
                <div className="space-y-2 sm:space-y-3">
                  {['Electronics', 'Fashion', 'Home & Garden', 'Sports'].map((category, index) => (
                    <div key={index}>
                      <a 
                        href="#" 
                        className="group flex items-center justify-center sm:justify-start text-gray-400 hover:text-white transition-all duration-300"
                      >
                        <span className="group-hover:translate-x-1 transition-transform duration-300 text-sm sm:text-base">{category}</span>
                        <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5 ml-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="text-center sm:text-left sm:col-span-2 lg:col-span-1">
                <h4 className="font-bold text-base sm:text-lg mb-4 sm:mb-6 text-gray-200">Get In Touch</h4>
                <div className="space-y-3 sm:space-y-4">
                  {[
                    { icon: <MapPin size={14} className="sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />, text: "123 Commerce St, City, State 12345" },
                    { icon: <Phone size={14} className="sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />, text: "(555) 123-4567" },
                    { icon: <Mail size={14} className="sm:w-4 sm:h-4 md:w-4.5 md:h-4.5" />, text: "support@shopverse.com" }
                  ].map((contact, index) => (
                    <div key={index} className="group flex items-center justify-center sm:justify-start text-gray-400 hover:text-white transition-all duration-300">
                      <div className="mr-2 sm:mr-3 p-1.5 sm:p-2 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/10 rounded-md sm:rounded-lg group-hover:from-[#E6D5B8]/30 group-hover:to-[#C2A67E]/20 transition-all duration-300 flex-shrink-0">
                        {contact.icon}
                      </div>
                      <span className="text-xs sm:text-sm group-hover:translate-x-1 transition-transform duration-300 text-left">{contact.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700/50 pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-3 sm:space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-gray-400 text-xs sm:text-sm">
                &copy; 2025 
                <span className="bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] bg-clip-text text-transparent font-semibold mx-1 sm:mx-2">
                  Shopverse
                </span>
                All rights reserved.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 md:space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full animate-pulse"></div>
                <span className="text-gray-400 text-xs sm:text-sm">SSL Secured</span>
              </div>
              <div className="hidden sm:block w-px h-3 sm:h-4 bg-gray-600"></div>
              <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded-full animate-pulse"></div>
                <span className="text-gray-400 text-xs sm:text-sm">Privacy Protected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;