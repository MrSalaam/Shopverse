// src/components/DealsSection.jsx
import React, { useState, useEffect } from "react";
import { Zap, Clock, ShoppingCart, Heart, Eye, Star, Timer } from "lucide-react";

const DealsSection = ({ products = [], onAddToCart, onToggleWishlist, onQuickView }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 45
  });

  // Timer countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mock products for demonstration
  const mockProducts = [
    { 
      id: 1, 
      name: "Wireless Headphones", 
      price: 89.99, 
      originalPrice: 129.99, 
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", 
      rating: 5, 
      reviews: 124, 
      discount: 30, 
      isWishlisted: false, 
      category: "Electronics"
    },
    {
      id: 3,
      name: "Laptop Backpack",
      price: 49.99,
      originalPrice: 79.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
      rating: 4,
      reviews: 156,
      discount: 37,
      isWishlisted: false,
      category: "Fashion"
    },
    {
      id: 5,
      name: "Fitness Tracker",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=300&fit=crop",
      rating: 4,
      reviews: 67,
      discount: 20,
      isWishlisted: false,
      category: "Sports"
    },
    {
      id: 9,
      name: "Designer Sunglasses",
      price: 149.99,
      originalPrice: 199.99,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      rating: 5,
      reviews: 95,
      discount: 25,
      isWishlisted: false,
      category: "Fashion"
    }
  ];

  const flashDeals = (products.length > 0 ? products : mockProducts)
    .filter(p => p.discount && p.discount >= 20)
    .slice(0, 4);


  const ProductCard = ({ product }) => (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Discount Badge */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 md:top-4 md:left-4">
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs sm:text-sm font-bold px-2 py-1 sm:px-3 sm:py-2 rounded-full shadow-lg flex items-center">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            -{product.discount}%
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 flex flex-col space-y-1 sm:space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist?.(product.id);
            }}
            className={`p-1.5 sm:p-2 md:p-2.5 rounded-full backdrop-blur-sm transition-all duration-300 ${
              product.isWishlisted 
                ? 'bg-red-500/90 text-white' 
                : 'bg-white/90 text-gray-600 hover:bg-red-500/90 hover:text-white'
            }`}
          >
            <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="p-1.5 sm:p-2 md:p-2.5 rounded-full bg-white/90 text-gray-600 hover:bg-yellow-600/90 hover:text-white backdrop-blur-sm transition-all duration-300"
          >
            <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3 md:inset-x-4 md:bottom-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAddToCart?.(product);
            }}
            className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white py-2 sm:py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm flex items-center justify-center space-x-1 sm:space-x-2 text-xs sm:text-sm"
          >
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4 md:p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {product.category}
          </span>
          <div className="flex items-center">
            <div className="flex text-yellow-400 mr-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-2 h-2 sm:w-3 sm:h-3 ${i < product.rating ? 'fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="text-gray-500 text-xs">({product.reviews})</span>
          </div>
        </div>
        
        <h3 className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-2 sm:mb-3 group-hover:text-gray-700 transition-colors line-clamp-2">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-yellow-600">${product.price}</span>
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm sm:text-base md:text-lg">${product.originalPrice}</span>
            )}
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">You save</div>
            <div className="text-xs sm:text-sm font-bold text-green-600">
              ${(product.originalPrice - product.price).toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (flashDeals.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden" id="deals">
      {/* Dynamic Gold Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-700"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-yellow-300/30 to-yellow-600/20"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-yellow-300/30 to-transparent rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 sm:bottom-20 sm:right-20 w-20 h-20 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-gradient-to-bl from-yellow-400/30 to-transparent rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/3 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 bg-gradient-to-r from-yellow-300/20 to-yellow-500/20 rounded-full blur-xl animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-block">
            {/* Flash Icon with Animation */}
            <div className="relative mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" />
              </div>
              <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full blur-lg opacity-50 animate-ping"></div>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
                Flash Deals
              </span>
            </h2>
            <div className="w-16 h-0.5 sm:w-20 sm:h-0.5 md:w-24 md:h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto rounded-full mb-4 sm:mb-6 md:mb-8"></div>
            <p className="text-gray-100 text-sm sm:text-base md:text-lg max-w-xs sm:max-w-md md:max-w-2xl mx-auto leading-relaxed px-4">
              Exclusive limited-time offers on premium products. These deals won't last long!
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex justify-center mb-8 sm:mb-12 md:mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-6 border border-white/20">
              <div className="flex items-center justify-center space-x-1 sm:space-x-2 mb-2 sm:mb-3">
                <Timer className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300" />
                <span className="text-white font-semibold text-xs sm:text-sm md:text-base">Deal ends in:</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-lg sm:text-xl md:text-2xl font-bold py-2 px-2 sm:py-3 sm:px-3 md:py-3 md:px-4 rounded-lg sm:rounded-xl min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-gray-200 text-xs sm:text-sm mt-1">Hours</div>
                </div>
                <div className="text-white text-lg sm:text-xl md:text-2xl font-bold">:</div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-lg sm:text-xl md:text-2xl font-bold py-2 px-2 sm:py-3 sm:px-3 md:py-3 md:px-4 rounded-lg sm:rounded-xl min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-gray-200 text-xs sm:text-sm mt-1">Minutes</div>
                </div>
                <div className="text-white text-lg sm:text-xl md:text-2xl font-bold">:</div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-lg sm:text-xl md:text-2xl font-bold py-2 px-2 sm:py-3 sm:px-3 md:py-3 md:px-4 rounded-lg sm:rounded-xl min-w-[40px] sm:min-w-[50px] md:min-w-[60px]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-gray-200 text-xs sm:text-sm mt-1">Seconds</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {/* Products Layout */}
<div className="flex gap-4 sm:gap-6 md:gap-8 overflow-x-auto lg:grid lg:grid-cols-4 lg:gap-8 scrollbar-hide">
  {flashDeals.map((product, index) => (
    <div key={product.id} className="flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-auto">
      <ProductCard 
        product={product} 
        index={index}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        onQuickView={onQuickView}
      />
    </div>
  ))}
</div>


        {/* Bottom CTA */}
        {flashDeals.length > 0 && (
          <div className="text-center mt-8 sm:mt-12 md:mt-16">
            <div className="inline-flex flex-col items-center">
              <button className="group relative bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-6 py-3 sm:px-8 sm:py-3 md:px-10 md:py-4 rounded-xl font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 overflow-hidden text-sm sm:text-base">
                <span className="relative z-10 flex items-center">
                  View All Flash Deals
                  <Zap className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
                </span>
                
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
              
              <p className="text-gray-100 text-xs sm:text-sm mt-2 sm:mt-3">
                {flashDeals.length} amazing deals available now
              </p>
            </div>
          </div>
        )}
      </div>

     
    </section>
  );
};

export default DealsSection;