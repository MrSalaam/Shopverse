import React, { useState, useCallback } from "react";
import {
  Heart,
  Star,
  Eye,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  ShoppingCart,
  XCircle,
  Package,
  Zap,
  Award,
  Clock
} from "lucide-react";

// Enhanced Rating Stars Component
const RatingStars = ({ rating, reviews, size = 16 }) => (
  <div className="flex items-center gap-2" role="group" aria-label={`Rating: ${rating} out of 5 stars`}>
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={`transition-all duration-200 ${
            i < rating 
              ? "text-yellow-400 fill-yellow-400 drop-shadow-sm" 
              : "text-gray-300"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
    {reviews !== undefined && (
      <span className="text-xs text-gray-500 font-medium" aria-label={`${reviews} reviews`}>
        ({reviews})
      </span>
    )}
  </div>
);

// Enhanced Stock Status Component
const StockStatus = ({ stock }) => {
  if (!stock || stock === 0) {
    return (
      <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-semibold">
        <XCircle size={12} />
        <span>Out of Stock</span>
      </div>
    );
  }
  
  if (stock <= 5) {
    return (
      <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-semibold">
        <AlertCircle size={12} />
        <span>Only {stock} left</span>
      </div>
    );
  }
  
  if (stock <= 10) {
    return (
      <div className="flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-semibold">
        <Clock size={12} />
        <span>Low Stock</span>
      </div>
    );
  }
  
  return (
    <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">
      <CheckCircle size={12} />
      <span>In Stock</span>
    </div>
  );
};

const ProductCard = ({
  product,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  onAddToComparison,
  viewMode = "grid",
}) => {
 /* eslint-disable */
console.log('debug'); // all ESLint rules ignored
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = useCallback(async () => {
    if (!product.inStock || product.stock === 0) return;
    
    setIsLoading(true);
    try {
      await onAddToCart(product);
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setIsLoading(false);
    }
  }, [product, onAddToCart]);

  const handleWishlistToggle = useCallback(() => {
    onToggleWishlist(product.id);
  }, [product.id, onToggleWishlist]);

  const handleQuickView = useCallback(() => {
    onQuickView(product);
  }, [product, onQuickView]);

  const handleAddToComparison = useCallback(() => {
    onAddToComparison(product);
  }, [product, onAddToComparison]);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  const isOutOfStock = !product.inStock || product.stock === 0;

  return viewMode === "grid" ? (
    // PREMIUM GRID VIEW
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 focus-within:shadow-2xl border border-gray-100 hover:border-[#C2A67E]/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-labelledby={`product-${product.id}-title`}
    >
      {/* Image Container with Enhanced Effects */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        {imageError ? (
          <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <Package size={56} className="text-gray-400" />
          </div>
        ) : (
          <>
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
              onError={handleImageError}
              loading="lazy"
            />
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </>
        )}

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-white/95 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-2xl font-bold shadow-lg">
              Out of Stock
            </div>
          </div>
        )}

        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0">
          <button
            onClick={handleWishlistToggle}
            className={`rounded-2xl p-3 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 ${
              product.isWishlisted
                ? "bg-gradient-to-r from-pink-500 to-red-500 text-white"
                : "bg-white/90 text-gray-600 hover:bg-white"
            }`}
            aria-label={product.isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={18} fill={product.isWishlisted ? "currentColor" : "none"} />
          </button>
          
          <button
            onClick={handleQuickView}
            className="rounded-2xl bg-white/90 p-3 text-gray-600 shadow-xl hover:bg-white hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md"
            aria-label="Quick view product"
          >
            <Eye size={18} />
          </button>
          
          <button
            onClick={handleAddToComparison}
            className="rounded-2xl bg-white/90 p-3 text-gray-600 shadow-xl hover:bg-white hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md"
            aria-label="Add to comparison"
          >
            <TrendingUp size={18} />
          </button>
        </div>

        {/* Premium Badges */}
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          {product.discount && (
            <div className="flex items-center gap-1 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-sm">
              <Zap size={12} />
              -{product.discount}%
            </div>
          )}
          {product.isNew && (
            <div className="flex items-center gap-1 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-sm">
              <Award size={12} />
              NEW
            </div>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <div className="flex items-center gap-1 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-sm animate-pulse">
              <AlertCircle size={12} />
              LOW STOCK
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Content Section */}
      <div className="flex flex-col flex-1 p-4 sm:p-6 bg-gradient-to-b from-white to-gray-50/30">
        {/* Category */}
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#E6D5B8]/20 to-[#C2A67E]/20 text-[#B8956A] text-xs font-bold uppercase tracking-wider rounded-full border border-[#C2A67E]/20">
            {product.category}
          </span>
        </div>

        {/* Product Title */}
        <h3 
  id={`product-${product.id}-title`}
  className="mb-3 text-base sm:text-lg lg:text-xl font-bold text-gray-900 leading-tight min-h-[2.5rem] sm:min-h-[3rem] flex items-start group-hover:text-[#C2A67E] transition-colors duration-300"
>

          {product.name}
        </h3>

        {/* Description */}
        {product.description && (
          <p className="mb-4 text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Rating */}
        <div className="mb-4">
          <RatingStars rating={product.rating} reviews={product.reviews} size={16} />
        </div>

        {/* Price Section */}
        <div className="mb-4 space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
            )}
          </div>
          {product.discount && product.originalPrice && (
            <div className="inline-flex items-center gap-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              <Zap size={12} />
              Save ${(product.originalPrice - product.price).toFixed(2)}
            </div>
          )}
        </div>

        {/* Stock Status */}
        <div className="mb-6">
          <StockStatus stock={product.stock} />
        </div>

        {/* Action Buttons */}
        <div className="mt-auto space-y-3">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isLoading}
            className={`w-full rounded-2xl px-6 py-4 text-sm font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
              isOutOfStock
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : isLoading
                ? "bg-gradient-to-r from-blue-400 to-blue-500 text-white cursor-wait"
                : "bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 hover:from-[#C2A67E] hover:to-[#B8956A] hover:scale-105 active:scale-95 hover:shadow-xl"
            }`}
            aria-label={isOutOfStock ? "Out of stock" : "Add to cart"}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding to Cart...
              </>
            ) : (
              <>
                <ShoppingCart size={18} />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </>
            )}
          </button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={handleQuickView}
              className="rounded-xl border-2 border-gray-200 px-4 py-3 text-sm text-gray-700 font-semibold transition-all duration-300 hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-1"
              aria-label="Quick view product"
            >
              <Eye size={14} />
              View
            </button>
            
            <button
              onClick={handleAddToComparison}
              className="rounded-xl border-2 border-gray-200 px-4 py-3 text-sm text-gray-700 font-semibold transition-all duration-300 hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-1"
              aria-label="Add to comparison"
            >
              <TrendingUp size={14} />
              Compare
            </button>
          </div>
        </div>
      </div>
    </article>
  ) : (
    // PREMIUM LIST VIEW
    <article
  className="group relative flex flex-col lg:flex-row gap-3 sm:gap-4 md:gap-6 rounded-2xl sm:rounded-3xl bg-white shadow-lg p-3 sm:p-4 md:p-6 transition-all duration-500 hover:shadow-2xl focus-within:shadow-2xl border border-gray-100 hover:border-[#C2A67E]/30 hover:-translate-y-1"
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  aria-labelledby={`product-${product.id}-title-list`}
>
  {/* Enhanced Image Section */}
  <div className="relative w-full h-48 xs:h-52 sm:h-56 md:h-64 lg:h-72 xl:h-80 lg:w-72 xl:w-80 overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex-shrink-0">

    {imageError ? (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <Package size={40} className="xs:w-12 xs:h-12 sm:w-14 sm:h-14 text-gray-400" />
      </div>
    ) : (
      <>
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
          onError={handleImageError}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </>
    )}

    {/* Out of Stock Overlay */}
    {isOutOfStock && (
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center">
        <div className="bg-white/95 backdrop-blur-sm text-gray-900 px-3 py-2 xs:px-4 xs:py-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl font-bold shadow-lg text-sm xs:text-base">
          Out of Stock
        </div>
      </div>
    )}

    {/* Wishlist Button */}
    <button
      onClick={handleWishlistToggle}
      className={`absolute top-2 right-2 xs:top-3 xs:right-3 sm:top-4 sm:right-4 rounded-xl sm:rounded-2xl p-2 xs:p-2.5 sm:p-3 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 ${
        product.isWishlisted
          ? "bg-gradient-to-r from-pink-500 to-red-500 text-white"
          : "bg-white/90 text-gray-600 hover:bg-white"
      }`}
      aria-label={product.isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart size={14} className="xs:w-4 xs:h-4 sm:w-5 sm:h-5" fill={product.isWishlisted ? "currentColor" : "none"} />
    </button>

    {/* Premium Badges */}
    <div className="absolute left-2 top-2 xs:left-3 xs:top-3 sm:left-4 sm:top-4 flex flex-col gap-1 xs:gap-1.5 sm:gap-2">
      {product.discount && (
        <div className="flex items-center gap-1 rounded-xl sm:rounded-2xl bg-gradient-to-r from-red-500 to-red-600 px-2 py-1 xs:px-2.5 xs:py-1.5 sm:px-3 sm:py-2 text-xs font-bold text-white shadow-xl">
          <Zap size={10} className="xs:w-3 xs:h-3 sm:w-3 sm:h-3" />
          -{product.discount}%
        </div>
      )}
      {product.isNew && (
        <div className="flex items-center gap-1 rounded-xl sm:rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 px-2 py-1 xs:px-2.5 xs:py-1.5 sm:px-3 sm:py-2 text-xs font-bold text-white shadow-xl">
          <Award size={10} className="xs:w-3 xs:h-3 sm:w-3 sm:h-3" />
          NEW
        </div>
      )}
    </div>
  </div>

  {/* Enhanced Content Section */}
  <div className="flex flex-col flex-1 justify-between min-w-0">
    <div className="space-y-2 xs:space-y-3 sm:space-y-4">
      {/* Category */}
      <div>
        <span className="inline-block px-2 py-1 xs:px-3 xs:py-1.5 sm:px-4 sm:py-2 bg-gradient-to-r from-[#E6D5B8]/30 to-[#C2A67E]/30 text-[#B8956A] text-xs xs:text-sm font-bold uppercase tracking-wider rounded-full border border-[#C2A67E]/20">
          {product.category}
        </span>
      </div>

      {/* Title */}
      <h3 
        id={`product-${product.id}-title-list`}
        className="text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-tight group-hover:text-[#C2A67E] transition-colors duration-300 line-clamp-2"
      >
        {product.name}
      </h3>

      {/* Description */}
      {product.description && (
       <p className="text-gray-600 leading-relaxed line-clamp-2 xs:line-clamp-3 text-xs xs:text-sm sm:text-base">
          {product.description}
        </p>
      )}

      {/* Rating */}
      <div className="flex items-center">
        <RatingStars 
          rating={product.rating} 
          reviews={product.reviews} 
          size={12} 
          className="xs:text-sm sm:text-base" 
        />
      </div>

      {/* Price Section */}
      <div className="space-y-1 xs:space-y-2">
        <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
          <span className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900">${product.price}</span>
          {product.originalPrice && (
            <span className="text-base xs:text-lg sm:text-xl text-gray-400 line-through">${product.originalPrice}</span>
          )}
        </div>
        {product.discount && product.originalPrice && (
          <div className="inline-flex items-center gap-1 xs:gap-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 px-2 py-1 xs:px-3 xs:py-1.5 sm:px-4 sm:py-2 rounded-full text-xs xs:text-sm font-bold">
            <Zap size={12} className="xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
            Save ${(product.originalPrice - product.price).toFixed(2)}
          </div>
        )}
      </div>

      {/* Stock Status */}
      <div className="text-xs xs:text-sm">
        <StockStatus stock={product.stock} />
      </div>

      {/* Features */}
      {product.features && product.features.length > 0 && (
        <div className="space-y-1.5 xs:space-y-2">
          <h4 className="text-xs xs:text-sm font-semibold text-gray-700">Key Features:</h4>
          <div className="flex flex-wrap gap-1 xs:gap-1.5 sm:gap-2">
            {product.features.slice(0, window.innerWidth < 640 ? 2 : 4).map((feature, index) => (
              <span 
                key={index}
                className="text-xs bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-2 py-0.5 xs:px-2.5 xs:py-1 sm:px-3 sm:py-1 rounded-full font-medium border border-gray-200"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>

    {/* Action Buttons */}
    <div className="mt-3 xs:mt-4 sm:mt-6 space-y-2 xs:space-y-3">
      <button
        onClick={handleAddToCart}
        disabled={isOutOfStock || isLoading}
        className={`w-full rounded-xl sm:rounded-2xl px-3 py-2.5 xs:px-4 xs:py-3 sm:px-6 sm:py-4 text-sm xs:text-base font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
          isOutOfStock
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : isLoading
            ? "bg-gradient-to-r from-blue-400 to-blue-500 text-white cursor-wait"
            : "bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 hover:from-[#C2A67E] hover:to-[#B8956A] hover:scale-105 active:scale-95 hover:shadow-xl"
        }`}
        aria-label={isOutOfStock ? "Out of stock" : "Add to cart"}
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 xs:w-5 xs:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span className="hidden xs:inline">Adding to Cart...</span>
            <span className="xs:hidden">Adding...</span>
          </>
        ) : (
          <>
            <ShoppingCart size={16} className="xs:w-5 xs:h-5" />
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </>
        )}
      </button>
      
      <div className="grid grid-cols-2 gap-2 xs:gap-3">
        <button
          onClick={handleQuickView}
          className="rounded-lg xs:rounded-xl border-2 border-gray-200 px-2 py-2 xs:px-3 xs:py-2.5 sm:px-4 sm:py-3 text-xs xs:text-sm text-gray-700 font-semibold transition-all duration-300 hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-1 xs:gap-2"
          aria-label="Quick view product"
        >
          <Eye size={14} className="xs:w-4 xs:h-4" />
          <span className="hidden xs:inline">Quick View</span>
          <span className="xs:hidden">View</span>
        </button>
        
        <button
          onClick={handleAddToComparison}
          className="rounded-lg xs:rounded-xl border-2 border-gray-200 px-2 py-2 xs:px-3 xs:py-2.5 sm:px-4 sm:py-3 text-xs xs:text-sm text-gray-700 font-semibold transition-all duration-300 hover:border-[#C2A67E] hover:text-[#C2A67E] hover:bg-[#F5F5DC]/20 hover:scale-105 active:scale-95 flex items-center justify-center gap-1 xs:gap-2"
          aria-label="Add to comparison"
        >
          <TrendingUp size={14} className="xs:w-4 xs:h-4" />
          <span className="hidden xs:inline">Compare</span>
          <span className="xs:hidden">Comp</span>
        </button>
      </div>
    </div>
  </div>
</article>
  );
};

export default ProductCard;