import React from "react";
import { X, Star, Heart, ShoppingCart, Eye, Check, Zap, Shield } from "lucide-react";

const ComparisonModal = ({ products, isOpen, onClose, onRemoveFromComparison }) => {
  if (!isOpen || products.length === 0) return null;

  const getWinner = (field) => {
    if (field === 'price') {
      return products.reduce((min, product) => product.price < min.price ? product : min);
    }
    if (field === 'rating') {
      return products.reduce((max, product) => product.rating > max.rating ? product : max);
    }
    if (field === 'reviews') {
      return products.reduce((max, product) => product.reviews > max.reviews ? product : max);
    }
    return null;
  };

  const comparisonData = [
    {
      label: "Price",
      key: "price",
      icon: <Zap size={18} className="text-emerald-600" />,
      winner: getWinner('price')
    },
    {
      label: "Rating",
      key: "rating", 
      icon: <Star size={18} className="text-yellow-500" />,
      winner: getWinner('rating')
    },
    {
      label: "Reviews",
      key: "reviews",
      icon: <Shield size={18} className="text-blue-600" />,
      winner: getWinner('reviews')
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-gray-100">
        
        {/* Premium Header */}
        <div className="relative bg-gradient-to-r from-[#F5F5DC] via-[#F0E6D2] to-[#E8DCC3] px-8 py-6">
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10"></div>
          
          <div className="relative flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
                <Eye size={28} className="text-[#C2A67E]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-1">Product Comparison</h2>
                <p className="text-gray-700 font-medium">Compare {products.length} selected items</p>
              </div>
            </div>
            
            <button 
              onClick={onClose} 
              className="p-3 hover:bg-white/30 rounded-2xl transition-all duration-300 hover:scale-110 active:scale-95 group"
            >
              <X size={26} className="text-gray-700 group-hover:text-gray-900 transition-colors" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8 overflow-y-auto max-h-[calc(95vh-120px)]">
          
          {/* Product Cards Row */}
          <div className="grid gap-6 mb-10" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
            {products.map((product, index) => (
              <div key={product.id} className="relative group">
                
                {/* Winner Badge */}
                {(getWinner('price')?.id === product.id || getWinner('rating')?.id === product.id || getWinner('reviews')?.id === product.id) && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                      <Check size={12} />
                      BEST VALUE
                    </div>
                  </div>
                )}

                <div className="bg-gradient-to-br from-white to-gray-50/50 rounded-3xl p-6 border-2 border-gray-100 hover:border-[#C2A67E]/30 transition-all duration-500 hover:shadow-xl group relative overflow-hidden">
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveFromComparison(product.id)}
                    className="absolute top-4 right-4 z-10 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 opacity-0 group-hover:opacity-100"
                  >
                    <X size={16} />
                  </button>

                  {/* Product Image */}
                  <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Product Info */}
                  <div className="text-center space-y-4">
                    <h3 className="font-bold text-xl text-gray-900 leading-tight min-h-[3rem] flex items-center justify-center">
                      {product.name}
                    </h3>
                    
                    {/* Category Badge */}
                    <div className="flex justify-center">
                      <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#E6D5B8]/30 to-[#C2A67E]/30 text-[#B8956A] text-sm font-semibold rounded-full border border-[#C2A67E]/20">
                        {product.category}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="relative">
                      <span className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                        ${product.price}
                      </span>
                      {getWinner('price')?.id === product.id && (
                        <div className="absolute -top-1 -right-2">
                          <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
                        </div>
                      )}
                    </div>

                    {/* Rating */}
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex justify-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={18}
                            className={`transition-all duration-200 ${
                              i < product.rating 
                                ? 'text-yellow-400 fill-current drop-shadow-sm' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-800">{product.rating}/5</span>
                        <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                        {getWinner('rating')?.id === product.id && (
                          <Check size={14} className="text-green-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Comparison Section */}
          <div className="bg-gradient-to-br from-gray-50/50 to-white rounded-3xl border-2 border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-[#F5F5DC]/50 to-[#E8DCC3]/50 px-6 py-4 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Shield size={20} className="text-[#C2A67E]" />
                Detailed Comparison
              </h3>
            </div>

            <div className="divide-y divide-gray-100">
              {comparisonData.map((row, rowIndex) => (
                <div key={row.key} className="grid gap-6 py-6" style={{ gridTemplateColumns: `200px repeat(${products.length}, 1fr)` }}>
                  
                  {/* Row Header */}
                  <div className="flex items-center gap-3 px-6 font-bold text-gray-800">
                    {row.icon}
                    <span className="text-lg">{row.label}</span>
                  </div>

                  {/* Product Values */}
                  {products.map((product) => (
                    <div key={`${product.id}-${row.key}`} className="px-6 flex items-center justify-center">
                      <div className={`relative p-4 rounded-2xl transition-all duration-300 ${
                        row.winner?.id === product.id 
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 shadow-lg transform scale-105' 
                          : 'bg-gray-50/50 hover:bg-gray-100/50'
                      }`}>
                        
                        {row.key === 'price' && (
                          <div className="text-center">
                            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
                            {row.winner?.id === product.id && (
                              <div className="mt-1 text-xs font-bold text-green-600 flex items-center gap-1 justify-center">
                                <Check size={12} />
                                BEST PRICE
                              </div>
                            )}
                          </div>
                        )}

                        {row.key === 'rating' && (
                          <div className="text-center space-y-2">
                            <div className="flex justify-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={16}
                                  className={i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                                />
                              ))}
                            </div>
                            <div className="font-bold text-gray-800">{product.rating}/5</div>
                            {row.winner?.id === product.id && (
                              <div className="text-xs font-bold text-green-600 flex items-center gap-1 justify-center">
                                <Check size={12} />
                                HIGHEST RATED
                              </div>
                            )}
                          </div>
                        )}

                        {row.key === 'reviews' && (
                          <div className="text-center">
                            <div className="text-xl font-bold text-gray-800">{product.reviews}</div>
                            <div className="text-sm text-gray-600">reviews</div>
                            {row.winner?.id === product.id && (
                              <div className="mt-1 text-xs font-bold text-green-600 flex items-center gap-1 justify-center">
                                <Check size={12} />
                                MOST REVIEWED
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 grid gap-6" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
            {products.map((product) => (
              <div key={`actions-${product.id}`} className="space-y-3">
                <button className="w-full py-4 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 font-bold rounded-2xl hover:from-[#C2A67E] hover:to-[#B8956A] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group">
                  <ShoppingCart size={18} className="group-hover:scale-110 transition-transform" />
                  Add to Cart
                </button>
                
                <div className="grid grid-cols-2 gap-2">
                  <button className="py-3 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-1">
                    <Heart size={14} />
                    Save
                  </button>
                  <button className="py-3 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-1">
                    <Eye size={14} />
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Cards */}
          <div className="mt-10 bg-gradient-to-r from-[#F5F5DC]/30 via-[#F0E6D2]/30 to-[#E8DCC3]/30 rounded-2xl p-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Check size={18} className="text-green-600" />
              Comparison Summary
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-emerald-600 mb-1">
                  ${Math.min(...products.map(p => p.price))}
                </div>
                <div className="text-sm text-gray-600">Lowest Price</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600 mb-1 flex items-center justify-center gap-1">
                  {Math.max(...products.map(p => p.rating))}
                  <Star size={16} className="fill-current" />
                </div>
                <div className="text-sm text-gray-600">Highest Rating</div>
              </div>
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {Math.max(...products.map(p => p.reviews))}
                </div>
                <div className="text-sm text-gray-600">Most Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;