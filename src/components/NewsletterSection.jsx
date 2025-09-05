// src/components/NewsletterSection.jsx

import React, { useState } from "react";
import { Mail, Check, Sparkles } from "lucide-react";

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden" id="contact">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E6D5B8]/50 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C2A67E]/50 to-transparent"></div>
      
      {/* Floating Decorative Elements */}
      <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/10 rounded-full blur-xl"></div>
      <div className="absolute top-10 right-10 sm:top-20 sm:right-20 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-bl from-[#C2A67E]/20 to-[#B8956A]/10 rounded-full blur-lg"></div>
      <div className="absolute bottom-8 left-1/4 sm:bottom-16 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#B8956A]/20 to-[#E6D5B8]/10 rounded-full blur-md"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            {/* Icon */}
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#E6D5B8]/30 to-[#C2A67E]/20 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 md:mb-8 transform hover:scale-110 hover:rotate-3 transition-all duration-500">
              <Mail className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-gray-700" />
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                Stay Updated
              </span>
            </h2>
            
            {/* Subtitle */}
            <p className="text-gray-600 text-base sm:text-lg md:text-xl lg:text-2xl max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed mb-3 sm:mb-4 px-4 sm:px-0">
              Subscribe to our newsletter and get exclusive deals and updates
            </p>
            
            {/* Trust Elements */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4 md:space-x-6 text-xs sm:text-sm text-gray-500 mb-8 sm:mb-10 md:mb-12">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-[#E6D5B8]" />
                <span>Exclusive offers</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-300 rounded-full"></div>
              <div className="flex items-center space-x-2">
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#C2A67E]" />
                <span>No spam ever</span>
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-300 rounded-full"></div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-[#B8956A]" />
                <span>Weekly updates</span>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="relative">
            {isSubscribed ? (
              <div className="text-center py-8 sm:py-12 md:py-16 transform transition-all duration-500 scale-105">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full mb-4 sm:mb-6">
                  <Check className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-green-600" />
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">Thank you for subscribing!</h3>
                <p className="text-gray-600 text-sm sm:text-base md:text-lg">You'll receive our first newsletter soon.</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
                  <div className="relative group">
                    {/* Input Container */}
                    <div className="relative bg-white rounded-xl sm:rounded-2xl p-1.5 sm:p-2 shadow-lg border border-[#E6D5B8]/20 group-hover:border-[#C2A67E]/40 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="flex-1 relative">
                          <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 sm:px-6 sm:py-4 text-gray-800 bg-transparent focus:outline-none text-sm sm:text-base md:text-lg placeholder-gray-400"
                            required
                          />
                          {/* Floating Icon */}
                          <Mail className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        </div>
                        <button 
                          onClick={handleSubscribe}
                          className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base md:text-lg hover:from-[#C2A67E] hover:via-[#B8956A] hover:to-[#E6D5B8] transition-all duration-300 transform hover:scale-105 hover:shadow-lg group-hover:shadow-xl"
                        >
                          Subscribe
                        </button>
                      </div>
                    </div>
                    
                    {/* Gradient Border Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10 blur-sm"></div>
                  </div>
                </div>

                {/* Privacy Note */}
                <p className="text-gray-500 text-xs sm:text-sm mt-4 sm:mt-6 max-w-xs sm:max-w-md mx-auto px-4 sm:px-0">
                  By subscribing, you agree to our privacy policy. Unsubscribe at any time with one click.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16 md:mt-20 max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl mx-auto">
            {[
              { number: "50K+", label: "Happy Subscribers" },
              { number: "4.9★", label: "Average Rating" },
              { number: "Weekly", label: "Fresh Content" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent mb-1 sm:mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium text-sm sm:text-base">{stat.label}</div>
                <div className="w-6 h-px sm:w-8 sm:h-px bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] mx-auto mt-1 sm:mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;