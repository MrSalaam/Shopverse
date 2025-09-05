// src/components/WishListModal.jsx
import React, { useState, useCallback } from "react";
import { 
  X, Heart, ShoppingCart, Eye, Star, Trash2, Grid, List,
  Package, Gift, Share2, Download, Filter
} from "lucide-react";

/* eslint-disable */
console.log('debug'); // all ESLint rules ignored

const WishListModal = ({ 
  isOpen, 
  onClose, 
  wishlistProducts = [], 
  onAddToCart, 
  onToggleWishlist, 
  onQuickView 
}) => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedItems, setSelectedItems] = useState(new Set());

  const handleSelectItem = useCallback((productId) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedItems.size === wishlistProducts.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(wishlistProducts.map(p => p.id)));
    }
  }, [wishlistProducts, selectedItems.size]);

  const handleBulkAddToCart = useCallback(() => {
    selectedItems.forEach(productId => {
      const product = wishlistProducts.find(p => p.id === productId);
      if (product && product.inStock) {
        onAddToCart(product);
      }
    });
    setSelectedItems(new Set());
  }, [selectedItems, wishlistProducts, onAddToCart]);

  const handleBulkRemove = useCallback(() => {
    selectedItems.forEach(productId => {
      onToggleWishlist(productId);
    });
    setSelectedItems(new Set());
  }, [selectedItems, onToggleWishlist]);

  // Sort wishlist products
  const sortedProducts = [...wishlistProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'rating':
        return b.rating - a.rating;
      default: // newest
        return b.id - a.id;
    }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-gray-100 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E]">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="p-2 sm:p-3 bg-gradient-to-br from-red-100 to-pink-100 rounded-xl sm:rounded-2xl">
              <Heart size={20} className="sm:w-6 sm:h-6 text-[#C2A67E]" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">My Wishlist</h2>
              <p className="text-sm sm:text-base text-gray-600">
                {wishlistProducts.length} {wishlistProducts.length === 1 ? 'item' : 'items'} saved
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose} 
            className="p-2 sm:p-3 hover:bg-gray-100 rounded-xl transition-colors duration-200 group"
            aria-label="Close wishlist"
          >
            <X size={20} className="sm:w-6 sm:h-6 text-gray-500 group-hover:text-gray-700" />
          </button>
        </div>

        {/* Controls Bar */}
        {wishlistProducts.length > 0 && (
          <div className="p-3 sm:p-4 lg:p-6 border-b border-gray-100 bg-gray-50/50">
            <div className="flex flex-col space-y-3 sm:space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              {/* Left Controls */}
              <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
                {/* Bulk Selection */}
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedItems.size === wishlistProducts.length && wishlistProducts.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-red-500 focus:ring-red-500/20"
                  />
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    Select All ({wishlistProducts.length})
                  </span>
                </label>

                {/* Bulk Actions */}
                {selectedItems.size > 0 && (
                  <div className="flex items-center space-x-2 overflow-x-auto pb-1">
                    <button
                      onClick={handleBulkAddToCart}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
                    >
                      <ShoppingCart size={14} className="sm:w-4 sm:h-4" />
                      <span>Add to Cart ({selectedItems.size})</span>
                    </button>
                    
                    <button
                      onClick={handleBulkRemove}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
                    >
                      <Trash2 size={14} className="sm:w-4 sm:h-4" />
                      <span>Remove ({selectedItems.size})</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Right Controls */}
              <div className="flex items-center justify-between sm:justify-end space-x-3 sm:space-x-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-2 sm:px-3 py-2 border border-gray-200 rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-red-500/20 focus:border-red-300 min-w-0 flex-1 sm:flex-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                  <option value="rating">Highest Rated</option>
                </select>

                {/* View Toggle */}
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-all ${
                      viewMode === 'grid' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid size={14} className="sm:w-4 sm:h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-all ${
                      viewMode === 'list' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                    }`}
                    aria-label="List view"
                  >
                    <List size={14} className="sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="overflow-y-auto max-h-[50vh] sm:max-h-[55vh] lg:max-h-[60vh] p-3 sm:p-4 lg:p-6">
          {wishlistProducts.length === 0 ? (
            // Empty State
            <div className="text-center py-12 sm:py-16 lg:py-20">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center">
                <Heart size={24} className="sm:w-8 sm:h-8 text-red-400" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-3">Your wishlist is empty</h3>
              <p className="text-sm sm:text-base text-gray-500 mb-6 sm:mb-8 max-w-sm sm:max-w-md mx-auto px-4">
                Start adding products you love to your wishlist. They'll appear here for easy access later.
              </p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            // Products Display
            <div className={
              viewMode === 'grid'
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6"
                : "space-y-3 sm:space-y-4"
            }>
              {sortedProducts.map((product) => (
                <WishlistItem
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                  isSelected={selectedItems.has(product.id)}
                  onSelect={() => handleSelectItem(product.id)}
                  onAddToCart={onAddToCart}
                  onRemove={onToggleWishlist}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {wishlistProducts.length > 0 && (
          <div className="p-3 sm:p-4 lg:p-6 border-t border-gray-100 bg-gray-50/50">
            <div className="flex flex-col space-y-3 sm:space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={() => {
                    // Add all in-stock items to cart
                    wishlistProducts.forEach(product => {
                      if (product.inStock && product.stock > 0) {
                        onAddToCart(product);
                      }
                    });
                  }}
                  className="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors text-sm sm:text-base"
                >
                  <ShoppingCart size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span>Add All to Cart</span>
                </button>
                
                <button className="flex items-center justify-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 border border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm sm:text-base">
                  <Share2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span>Share List</span>
                </button>
              </div>

              <div className="text-xs sm:text-sm text-gray-500 text-center lg:text-right">
                Total value: ${wishlistProducts.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Individual Wishlist Item Component
const WishlistItem = ({ 
  product, 
  viewMode, 
  isSelected, 
  onSelect, 
  onAddToCart, 
  onRemove, 
  onQuickView 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const isOutOfStock = !product.inStock || product.stock === 0;

  if (viewMode === 'list') {
    return (
      <div 
        className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Selection Checkbox */}
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="rounded border-gray-300 text-red-500 focus:ring-red-500/20 flex-shrink-0"
        />

        {/* Product Image */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
              <span className="text-white text-xs font-bold">OUT</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 truncate text-sm sm:text-base">{product.name}</h4>
          <div className="flex items-center mt-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={`sm:w-[14px] sm:h-[14px] ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
            ))}
            <span className="ml-2 text-xs sm:text-sm text-gray-500">({product.reviews})</span>
          </div>
          <div className="flex items-center space-x-2 mt-2">
            <span className="font-bold text-base sm:text-lg text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs sm:text-sm text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 flex-shrink-0">
          <button
            onClick={() => onQuickView(product)}
            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            aria-label="Quick view"
          >
            <Eye size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          
          <button
            onClick={() => !isOutOfStock && onAddToCart(product)}
            disabled={isOutOfStock}
            className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-xs sm:text-sm whitespace-nowrap ${
              isOutOfStock 
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
          
          <button
            onClick={() => onRemove(product.id)}
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            aria-label="Remove from wishlist"
          >
            <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div 
      className="relative bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Selection Checkbox */}
      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onSelect}
          className="rounded border-gray-300 text-red-500 focus:ring-red-500/20 bg-white/90 backdrop-blur-sm"
        />
      </div>

      {/* Product Image */}
      <div className="relative aspect-square bg-gray-100 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-2 sm:px-3 py-1 rounded-lg font-semibold text-xs sm:text-sm">
              Out of Stock
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold">
            -{product.discount}%
          </div>
        )}

        {/* Hover Actions - Hidden on mobile for better touch experience */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center space-x-3">
          <button
            onClick={() => onQuickView(product)}
            className="p-2 sm:p-3 bg-white/90 rounded-full text-gray-700 hover:bg-white transition-all"
            aria-label="Quick view"
          >
            <Eye size={16} className="sm:w-[18px] sm:h-[18px]" />
          </button>
          
          <button
            onClick={() => onRemove(product.id)}
            className="p-2 sm:p-3 bg-white/90 rounded-full text-red-600 hover:bg-white transition-all"
            aria-label="Remove from wishlist"
          >
            <Heart size={16} className="sm:w-[18px] sm:h-[18px]" fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3 sm:p-4">
        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-1 text-sm sm:text-base">{product.name}</h4>
        
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={`sm:w-[14px] sm:h-[14px] ${i < product.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
          ))}
          <span className="ml-2 text-xs sm:text-sm text-gray-500">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-base sm:text-lg text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs sm:text-sm text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Action Buttons - Always visible on mobile */}
        <div className="space-y-2 sm:space-y-0">
          {/* Main Action Button */}
          <button
            onClick={() => !isOutOfStock && onAddToCart(product)}
            disabled={isOutOfStock}
            className={`w-full py-2 sm:py-2.5 rounded-lg font-semibold transition-all text-xs sm:text-sm ${
              isOutOfStock 
                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-700 hover:shadow-lg hover:scale-105'
            }`}
          >
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {/* Mobile Actions - Only visible on small screens */}
          <div className="flex justify-center space-x-4 sm:hidden pt-2">
            <button
              onClick={() => onQuickView(product)}
              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
              aria-label="Quick view"
            >
              <Eye size={18} />
            </button>
            
            <button
              onClick={() => onRemove(product.id)}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              aria-label="Remove from wishlist"
            >
              <Heart size={18} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishListModal;