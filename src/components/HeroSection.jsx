import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Star, ArrowRight } from "lucide-react";

const slides = [
  {
    title: "New Season. New Style.",
    desc: "Discover the latest clothing & footwear collections crafted for comfort and elegance.",
    img: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=1600",
    cta: "Shop New Arrivals",
    badge: "NEW",
    highlight: "Up to 40% Off"
  },
  {
    title: "Elevate Your Everyday",
    desc: "From sneakers to smartwear, explore outfits designed for modern living.",
    img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1600",
    cta: "Shop Collection",
    badge: "TRENDING",
    highlight: "Premium Quality"
  },
  {
    title: "Streetwear Essentials",
    desc: "Keep it casual, stylish, and bold with our latest streetwear drops.",
    img: "https://images.pexels.com/photos/5325913/pexels-photo-5325913.jpeg?auto=compress&cs=tinysrgb&w=1600",
    cta: "Shop Streetwear",
    badge: "LIMITED",
    highlight: "Exclusive Drops"
  },
  {
    title: "Step Into Comfort",
    desc: "Shoes that blend fashion and function for every occasion.",
    img: "https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=1600",
    cta: "Shop Shoes",
    badge: "BESTSELLER",
    highlight: "Free Shipping"
  },
];

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const currentSlide = slides[index];

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden group" id="home">
      {/* Background Image with Ken Burns Effect */}"
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={slide.img}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.img}
              alt="Hero Background"
              className="w-full h-full object-cover scale-110 animate-pulse"
              style={{
                animation: i === index ? 'kenBurns 6s ease-out infinite alternate' : 'none'
              }}
            />
          </div>
        ))}
      </div>

      {/* Multi-layered Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5DC]/60 via-[#F5EAD6]/40 to-[#E8DCC3]/60"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>

      {/* Navigation Arrows - Responsive positioning */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
      >
        <ChevronLeft size={20} className="text-white sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-95"
      >
        <ChevronRight size={20} className="text-white sm:w-6 sm:h-6" />
      </button>

      {/* Main Content - Responsive layout */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4 sm:px-6 lg:px-8 max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto">
        
        {/* Badge - Responsive sizing */}
        <div className="mb-4 sm:mb-6">
          <span className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 text-xs sm:text-sm font-bold rounded-full shadow-lg backdrop-blur-sm">
            <Star size={12} className="fill-current sm:w-3.5 sm:h-3.5" />
            {currentSlide.badge}
          </span>
        </div>

        {/* Title - Responsive typography */}
        <h1 
          key={`title-${index}`}
          className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2"
          style={{
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            animation: 'fadeInUp 0.8s ease-out'
          }}
        >
          {currentSlide.title}
        </h1>

        {/* Highlight Badge - Responsive sizing */}
        <div className="mb-3 sm:mb-4">
          <span className="px-4 sm:px-6 py-1.5 sm:py-2 bg-white/90 backdrop-blur-sm text-gray-900 text-sm sm:text-base font-semibold rounded-full shadow-lg">
            {currentSlide.highlight}
          </span>
        </div>

        {/* Description - Responsive typography */}
        <p 
          key={`desc-${index}`}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 max-w-xs sm:max-w-xl md:max-w-2xl lg:max-w-3xl mb-6 sm:mb-8 lg:mb-10 leading-relaxed font-light px-2"
          style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
            animation: 'fadeInUp 0.8s ease-out 0.2s both'
          }}
        >
          {currentSlide.desc}
        </p>

        {/* CTA Buttons - Responsive layout and sizing */}
        <div 
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center w-full max-w-sm sm:max-w-none mb-16 sm:mb-20 lg:mb-24"
          style={{ animation: 'fadeInUp 0.8s ease-out 0.4s both' }}
        >
          <button className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 text-sm sm:text-base font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span className="truncate">{currentSlide.cta}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300 sm:w-4 sm:h-4 flex-shrink-0" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>

          <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/20 backdrop-blur-md text-white text-sm sm:text-base font-semibold rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 hover:scale-105 active:scale-95">
            Learn More
          </button>
        </div>
      </div>

     

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-0.5 sm:h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] transition-all duration-300"
          style={{ 
            width: `${((index + 1) / slides.length) * 100}%`
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes kenBurns {
          0% {
            transform: scale(1.1) translate(0, 0);
          }
          100% {
            transform: scale(1.2) translate(-2%, -1%);
          }
        }

        /* Custom breakpoint for extra small devices */
        @media (min-width: 475px) {
          .xs/:text-4xl {
            font-size: 2.25rem;
            line-height: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;