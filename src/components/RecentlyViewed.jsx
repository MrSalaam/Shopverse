import React from "react";
import { Clock, Star, Eye, ChevronLeft, ChevronRight } from "lucide-react";

const RecentlyViewed = ({ products, onProductClick }) => {
  if (products.length === 0) return null;

  const scrollContainer = React.useRef(null);

  const scroll = (direction) => {
    if (scrollContainer.current) {
      const scrollAmount = 300;
      scrollContainer.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-12 bg-gradient-to-br from-[#F5F5DC]/30 via-white to-[#F0E6D2]/20 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0,0,0,0.15) 1px, transparent 0)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-2xl shadow-lg">
              <Clock size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">Recently Viewed</h3>
              <p className="text-gray-600 font-medium">Items you've looked at recently</p>
            </div>
          </div>

          {/* Navigation arrows for desktop */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#C2A67E] hover:bg-[#F5F5DC]/20 transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 bg-white border-2 border-gray-200 rounded-2xl hover:border-[#C2A67E] hover:bg-[#F5F5DC]/20 transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Products Container */}
        <div className="relative group">
          <div
            ref={scrollContainer}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide scroll-smooth"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitScrollbar: { display: 'none' }
            }}
          >
            {products.slice(0, 8).map((product, index) => (
              <div
                key={product.id}
                onClick={() => onProductClick(product)}
                className="flex-shrink-0 w-48 bg-white rounded-3xl p-5 shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 hover:border-[#C2A67E]/30 group/item"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Product Image */}
                <div className="relative mb-4 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover/item:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg transform scale-0 group-hover/item:scale-100 transition-transform duration-300">
                      <Eye size={16} className="text-gray-700" />
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-3">
                  {/* Product Name */}
                  <h4 className="font-bold text-gray-900 leading-tight line-clamp-2 min-h-[2.5rem] group-hover/item:text-[#C2A67E] transition-colors duration-300">
                    {product.name}
                  </h4>

                  {/* Rating (if available) */}
                  {product.rating && (
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 ml-1">
                        ({product.reviews || 0})
                      </span>
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-xl font-bold text-gray-900">${product.price}</span>
                      {product.originalPrice && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                          <span className="text-xs bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                            Save ${(product.originalPrice - product.price).toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Category */}
                  {product.category && (
                    <div className="pt-2">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#E6D5B8]/20 to-[#C2A67E]/20 text-[#B8956A] text-xs font-semibold uppercase tracking-wide rounded-full border border-[#C2A67E]/20">
                        {product.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Hover Action Button */}
                <div className="mt-4 opacity-0 group-hover/item:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/item:translate-y-0">
                  <button className="w-full py-2.5 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 font-semibold rounded-xl hover:from-[#C2A67E] hover:to-[#B8956A] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                    <Eye size={14} />
                    View Again
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile scroll indicators */}
          <div className="md:hidden flex justify-center mt-4 gap-2">
            {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-gray-300 rounded-full"
              ></div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        {products.length > 6 && (
          <div className="text-center mt-8">
            <button className="px-8 py-4 bg-white border-2 border-[#C2A67E] text-[#C2A67E] font-bold rounded-2xl hover:bg-gradient-to-r hover:from-[#E6D5B8] hover:to-[#C2A67E] hover:text-gray-900 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
              View All Recently Viewed ({products.length})
            </button>
          </div>
        )}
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

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default RecentlyViewed;