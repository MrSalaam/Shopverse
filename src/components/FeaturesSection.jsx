// src/components/FeaturesSection.jsx
import React from "react";
import { Truck, Shield, RefreshCw } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: <Truck className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />,
      title: "Free Shipping",
      description: "Complimentary shipping on all orders over $50. Fast delivery nationwide with premium packaging."
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />,
      title: "Secure Payment",
      description: "Bank-level security with 256-bit SSL encryption. Your payment information is always protected."
    },
    {
      icon: <RefreshCw className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10" />,
      title: "Easy Returns",
      description: "Hassle-free 30-day return policy. No questions asked, full refund guarantee on all purchases."
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-[#E6D5B8]/8 to-transparent rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-tl from-[#C2A67E]/8 to-transparent rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
      <div className="absolute top-1/2 left-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-gradient-to-r from-[#B8956A]/5 to-transparent rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <span className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 sm:mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
              Premium Experience
            </span>
          </h2>
          <div className="w-16 h-1 sm:w-20 sm:h-1 md:w-24 md:h-1.5 lg:w-32 bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] mx-auto rounded-full mb-4 sm:mb-6 md:mb-8"></div>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            We're committed to providing exceptional service and peace of mind with every purchase.
          </p>
        </div>

        {/* Features Flow Layout */}
        <div className="max-w-7xl mx-auto">
          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group flex flex-col items-center text-center sm:text-left sm:flex-row ${
                  index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                } gap-6 sm:gap-8 md:gap-12 lg:gap-20`}
              >
                {/* Icon Side */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    {/* Large Background Circle */}
                    <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-40 xl:h-40 bg-gradient-to-br from-[#E6D5B8]/20 via-[#C2A67E]/15 to-[#B8956A]/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-700 ease-out">
                      {/* Inner Gradient Ring */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 bg-gradient-to-br from-[#E6D5B8]/30 to-[#C2A67E]/25 rounded-full flex items-center justify-center group-hover:rotate-12 transition-all duration-700 ease-out">
                        <div className="text-gray-700 group-hover:text-gray-900 transition-colors duration-500">
                          {feature.icon}
                        </div>
                      </div>
                    </div>
                    
                    {/* Floating Particles */}
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500"></div>
                    <div className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded-full opacity-40 group-hover:opacity-80 group-hover:scale-150 transition-all duration-700"></div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 min-w-0">
                  <div className="space-y-3 sm:space-y-4 md:space-y-6">
                    {/* Title with Number */}
                    <div className="flex flex-col items-center sm:flex-row sm:items-center gap-2 sm:gap-4">
                      <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-br from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                        0{index + 1}
                      </span>
                      <div className="flex flex-col items-center sm:items-start">
                        <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-[#E6D5B8] group-hover:via-[#C2A67E] group-hover:to-[#B8956A] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500">
                          {feature.title}
                        </h3>
                        <div className="w-8 h-0.5 sm:w-12 sm:h-0.5 md:w-16 md:h-1 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full mt-2 sm:mt-3 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-full sm:max-w-md md:max-w-lg lg:max-w-2xl group-hover:text-gray-800 transition-colors duration-300 px-4 sm:px-0">
                      {feature.description}
                    </p>

                    {/* Decorative Line */}
                    <div className="flex items-center justify-center sm:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
                      <div className="flex-1 max-w-[100px] sm:max-w-none h-px bg-gradient-to-r from-[#E6D5B8]/50 via-[#C2A67E]/30 to-transparent"></div>
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="text-center mt-12 sm:mt-16 md:mt-20 lg:mt-24">
          <div className="inline-flex flex-col items-center space-y-3 sm:space-y-4">
            {/* Main Badge */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl px-4 py-3 sm:px-6 sm:py-3 md:px-8 md:py-4 shadow-lg border border-[#E6D5B8]/20 max-w-xs sm:max-w-none">
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-semibold text-sm sm:text-base md:text-lg text-center sm:text-left">
                  Trusted by over 50,000+ customers worldwide
                </span>
                <div className="hidden sm:block w-3 h-3 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded-full animate-pulse"></div>
              </div>
            </div>
            
            {/* Rating Stars */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-sm transform rotate-45"
                    style={{
                      clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
                      transform: 'rotate(0deg)'
                    }}
                  ></div>
                ))}
              </div>
              <span className="text-gray-600 font-medium text-xs sm:text-sm md:text-base">4.9/5 average rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;