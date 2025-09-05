// src/components/ProductQuickView.jsx
import React, { useState, useEffect, useCallback } from "react";
import { 
  X, Star, Minus, Plus, Heart, Share2, ShoppingCart, Eye, Package, 
  Truck, Shield, ArrowRight, CheckCircle, AlertCircle, XCircle,
  Zap, Award, Clock, ChevronDown, TrendingUp
} from "lucide-react";

/* eslint-disable */
console.log('debug'); // all ESLint rules ignored


const ProductQuickView = ({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart, 
  onToggleWishlist,
  onAddToComparison 
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [animationPhase, setAnimationPhase] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    if (isOpen && product) {
      setAnimationPhase(0);
      setSelectedImage(0);
      setQuantity(1);
      setActiveTab('details');
      
      // Stagger entrance animations
      const timer1 = setTimeout(() => setAnimationPhase(1), 200);
      const timer2 = setTimeout(() => setAnimationPhase(2), 400);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [isOpen, product]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && selectedImage > 0) {
        setSelectedImage(prev => prev - 1);
      } else if (e.key === 'ArrowRight' && selectedImage < images.length - 1) {
        setSelectedImage(prev => prev + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedImage, onClose]);

  const handleAddToCart = useCallback(async () => {
    if (!product.inStock || product.stock === 0) return;
    
    setIsLoading(true);
    try {
      await onAddToCart({ ...product, quantity });
      // Don't close modal - let user continue shopping
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsLoading(false);
    }
  }, [product, quantity, onAddToCart]);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this ${product.name} for $${product.price}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        // Could add a toast notification here
      } catch (error) {
        console.log('Copy failed');
      }
    }
  }, [product]);

  if (!isOpen || !product) return null;

  // In a real app, you'd have multiple product images
  const images = [
    product.image, 
    product.image, 
    product.image
  ];

  const features = [
    { icon: Package, text: "Free shipping on orders over $50" },
    { icon: Truck, text: "Fast 2-day delivery available" },
    { icon: Shield, text: "30-day money back guarantee" }
  ];

  const isOutOfStock = !product.inStock || product.stock === 0;
  const isLowStock = product.stock <= 5 && product.stock > 0;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[95vh] overflow-hidden shadow-2xl relative">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#E6D5B8]/15 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-[#C2A67E]/12 to-transparent rounded-full blur-2xl"></div>
        
        <div className="relative overflow-y-auto max-h-[95vh]">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between p-8 border-b border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-2xl">
                <Eye size={24} className="text-gray-700" />
              </div>
              <div>
                <h2 id="quick-view-title" className="text-2xl font-bold bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                  Quick View
                </h2>
                <p className="text-gray-500">Product details and specifications</p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="p-3 hover:bg-gray-100 rounded-xl transition-colors duration-200 group"
              aria-label="Close quick view"
            >
              <X size={24} className="text-gray-500 group-hover:text-gray-700 transition-colors duration-200" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8">
            {/* Enhanced Product Images */}
            <div className={`transition-all duration-1000 ${
              animationPhase >= 0 ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
            }`}>
              <div className="relative group">
                <img
                  src={images[selectedImage]}
                  alt={`${product.name} - Image ${selectedImage + 1}`}
                  className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Enhanced Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.discount && (
                    <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg">
                      -{product.discount}% OFF
                    </div>
                  )}
                  {product.isNew && (
                    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg">
                      NEW ARRIVAL
                    </div>
                  )}
                  {isLowStock && (
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg">
                      LOW STOCK
                    </div>
                  )}
                </div>
                
                {/* Image Navigation */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(prev => Math.max(0, prev - 1))}
                      disabled={selectedImage === 0}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Previous image"
                    >
                      <ChevronDown className="w-5 h-5 rotate-90" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(prev => Math.min(images.length - 1, prev + 1))}
                      disabled={selectedImage === images.length - 1}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Next image"
                    >
                      <ChevronDown className="w-5 h-5 -rotate-90" />
                    </button>
                  </>
                )}
              </div>
              
              {/* Enhanced Image Thumbnails */}
              <div className="flex space-x-3 mt-6">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      selectedImage === index 
                        ? 'border-[#C2A67E] shadow-lg scale-105' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                    {selectedImage === index && (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/20"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Product Details */}
            <div className={`transition-all duration-1000 delay-200 ${
              animationPhase >= 1 ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}>
              {/* Product Title and Rating */}
              <div className="mb-6">
                <h3 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={`${
                          i < product.rating 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        } transition-colors duration-200`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">({product.reviews} reviews)</span>
                  
                  {/* Enhanced Stock Status */}
                  {isOutOfStock ? (
                    <span className="flex items-center text-red-500 font-semibold bg-red-50 px-3 py-1 rounded-lg">
                      <XCircle size={16} className="mr-1" /> Out of Stock
                    </span>
                  ) : isLowStock ? (
                    <span className="flex items-center text-orange-500 font-semibold bg-orange-50 px-3 py-1 rounded-lg">
                      <AlertCircle size={16} className="mr-1" /> Only {product.stock} left
                    </span>
                  ) : (
                    <span className="flex items-center text-green-600 font-semibold bg-green-50 px-3 py-1 rounded-lg">
                      <CheckCircle size={16} className="mr-1" /> In Stock
                    </span>
                  )}
                </div>
              </div>

              {/* Enhanced Pricing */}
              <div className="mb-8 p-6 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-2xl border border-gray-200">
                <div className="flex items-baseline space-x-4 mb-3">
                  <span className="text-4xl font-bold bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                  )}
                  {product.discount && (
                    <span className="bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-xl text-sm font-bold">
                      Save {product.discount}%
                    </span>
                  )}
                </div>
                
                {product.originalPrice && (
                  <div className="flex items-center text-green-600 font-semibold">
                    <Award size={16} className="mr-2" />
                    You save ${(product.originalPrice - product.price).toFixed(2)}
                  </div>
                )}
              </div>

              {/* Tab Navigation */}
              <div className="mb-6">
                <div className="flex space-x-1 bg-gray-100 rounded-xl p-1">
                  {[
                    { id: 'details', label: 'Details', icon: Package },
                    { id: 'features', label: 'Features', icon: Zap },
                    { id: 'shipping', label: 'Shipping', icon: Truck }
                  ].map(tab => {
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'bg-white shadow-sm text-gray-900'
                            : 'text-gray-600 hover:text-gray-800'
                        }`}
                      >
                        <TabIcon size={16} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content */}
              <div className="mb-8 min-h-[120px]">
                {activeTab === 'details' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">Product Details</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {product.description || `Premium ${product.name.toLowerCase()} featuring cutting-edge technology and exceptional build quality. Designed for performance and style, this product delivers outstanding value with modern functionality that enhances your daily experience.`}
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-white p-4 rounded-xl border border-gray-100">
                        <div className="text-sm text-gray-500">Category</div>
                        <div className="font-semibold text-gray-900">{product.category}</div>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-gray-100">
                        <div className="text-sm text-gray-500">SKU</div>
                        <div className="font-semibold text-gray-900">PRD-{product.id.toString().padStart(4, '0')}</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'features' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">Key Features</h4>
                    <div className="grid gap-3">
                      {(product.features || ['Premium Quality', 'Modern Design', 'Durable Construction']).map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-xl border border-gray-100">
                          <div className="w-8 h-8 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-lg flex items-center justify-center">
                            <CheckCircle size={16} className="text-green-600" />
                          </div>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'shipping' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">Shipping & Returns</h4>
                    <div className="space-y-3">
                      {features.map((feature, index) => {
                        const FeatureIcon = feature.icon;
                        return (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-xl border border-gray-100">
                            <div className="w-8 h-8 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-lg flex items-center justify-center">
                              <FeatureIcon size={16} className="text-gray-600" />
                            </div>
                            <span className="text-gray-700 font-medium">{feature.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Enhanced Quantity Selector */}
              <div className="mb-8">
                <label className="block text-lg font-bold text-gray-900 mb-4">Quantity</label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-4 hover:bg-gray-200 transition-colors duration-200 group disabled:opacity-50"
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={20} className={`${quantity <= 1 ? 'text-gray-400' : 'text-gray-600 group-hover:text-gray-800'} transition-colors duration-200`} />
                    </button>
                    <div className="px-6 py-4 bg-white font-bold text-lg min-w-[80px] text-center">
                      {quantity}
                    </div>
                    <button
                      onClick={() => setQuantity(prev => Math.min(product.stock || 99, prev + 1))}
                      className="p-4 hover:bg-gray-200 transition-colors duration-200 group disabled:opacity-50"
                      disabled={quantity >= (product.stock || 99)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={20} className="text-gray-600 group-hover:text-gray-800 transition-colors duration-200" />
                    </button>
                  </div>
                  
                  <div className="text-gray-500">
                    <span className="font-medium">Total: </span>
                    <span className="text-xl font-bold text-gray-900">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                  
                  {product.stock && quantity > product.stock && (
                    <div className="text-red-500 text-sm flex items-center">
                      <AlertCircle size={16} className="mr-1" />
                      Only {product.stock} available
                    </div>
                  )}
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock || isLoading || quantity > (product.stock || 0)}
                  className={`group w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden ${
                    isOutOfStock || quantity > (product.stock || 0)
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white hover:from-[#C2A67E] hover:via-[#B8956A] hover:to-[#E6D5B8]'
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                        Adding to Cart...
                      </>
                    ) : isOutOfStock ? (
                      <>
                        <XCircle size={20} className="mr-3" />
                        Out of Stock
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={20} className="mr-3" />
                        Add {quantity} to Cart
                      </>
                    )}
                  </span>
                  
                  {/* Shine Effect */}
                  {!isOutOfStock && !isLoading && (
                    <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  )}
                </button>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className={`group flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-300 border-2 ${
                      product.isWishlisted 
                        ? 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200 text-red-600 hover:from-red-100 hover:to-pink-100' 
                        : 'bg-white border-gray-200 text-gray-700 hover:border-[#C2A67E] hover:bg-gradient-to-r hover:from-[#E6D5B8]/10 hover:to-[#C2A67E]/10'
                    }`}
                  >
                    <span className="flex items-center justify-center">
                      <Heart 
                        size={18} 
                        className="mr-2 transition-transform duration-200 group-hover:scale-110" 
                        fill={product.isWishlisted ? 'currentColor' : 'none'} 
                      />
                      {product.isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                    </span>
                  </button>
                  
                  <button 
                    onClick={() => onAddToComparison?.(product)}
                    className="group py-3 px-6 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:border-[#C2A67E] hover:bg-gradient-to-r hover:from-[#E6D5B8]/10 hover:to-[#C2A67E]/10 transition-all duration-300"
                    aria-label="Add to comparison"
                  >
                    <TrendingUp size={18} className="transition-transform duration-200 group-hover:scale-110" />
                  </button>
                  
                  <button 
                    onClick={handleShare}
                    className="group py-3 px-6 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:border-[#C2A67E] hover:bg-gradient-to-r hover:from-[#E6D5B8]/10 hover:to-[#C2A67E]/10 transition-all duration-300"
                    aria-label="Share product"
                  >
                    <Share2 size={18} className="transition-transform duration-200 group-hover:scale-110" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Specifications Section */}
          <div className={`p-8 bg-gradient-to-r from-white to-gray-50/50 border-t border-gray-100 transition-all duration-1000 delay-600 ${
            animationPhase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <div className="max-w-4xl mx-auto">
              <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Product Overview</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Star size={24} className="text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{product.rating}/5</div>
                  <div className="text-sm text-gray-500">Customer Rating</div>
                </div>
                
                <div className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Package size={24} className="text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{product.stock || 25}</div>
                  <div className="text-sm text-gray-500">Units Available</div>
                </div>
                
                <div className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Truck size={24} className="text-purple-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">2-3</div>
                  <div className="text-sm text-gray-500">Days Shipping</div>
                </div>

                <div className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <Clock size={24} className="text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{product.reviews}</div>
                  <div className="text-sm text-gray-500">Total Reviews</div>
                </div>
              </div>

              {/* Quick Actions Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button 
                  onClick={onClose}
                  className="group px-8 py-3 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-[#C2A67E] hover:bg-gradient-to-r hover:from-[#E6D5B8]/10 hover:to-[#C2A67E]/10 transition-all duration-300"
                >
                  Continue Browsing
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Shield size={16} className="mr-2" />
                  <span>Secure checkout • 30-day returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/4 left-8 w-2 h-2 bg-gradient-to-br from-[#E6D5B8] to-[#C2A67E] rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-12 w-3 h-3 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse" style={{ animationDelay: '1000ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickView;