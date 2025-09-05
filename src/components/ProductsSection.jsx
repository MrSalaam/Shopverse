// src/components/ProductsSection.jsx
import React, { useState, useMemo, useCallback, useEffect } from "react";
import { Filter, Grid, List, Search, ChevronDown, X, RefreshCw, AlertCircle } from "lucide-react";
import ProductCard from "./ProductCard";



/* eslint-disable */
console.log('debug'); // all ESLint rules ignored

const ProductsSection = ({ 
  products = [],
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  onAddToComparison,
  searchQuery = "",
  onSearchChange,
  sortBy = "default",
  onSortChange,
  viewMode = "grid",
  onViewModeChange,
  filters = { categories: [], ratings: [] },
  onFilterChange,
  priceRange = { min: "", max: "" },
  onPriceChange
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [loadMoreCount, setLoadMoreCount] = useState(12);

  // Get unique categories from products with counts
  const availableCategories = useMemo(() => {
    const categoryMap = new Map();
    products.forEach(product => {
      const category = product.category;
      categoryMap.set(category, (categoryMap.get(category) || 0) + 1);
    });
    return Array.from(categoryMap.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  // Enhanced filtering & sorting logic with better performance
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      // Search filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !product.category.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !product.description?.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      
      // Rating filter
      if (filters.ratings.length > 0 && !filters.ratings.some((rating) => product.rating >= rating)) {
        return false;
      }
      
      // Price range filter
      const minPrice = priceRange.min ? parseFloat(priceRange.min) : 0;
      const maxPrice = priceRange.max ? parseFloat(priceRange.max) : Infinity;
      if (product.price < minPrice || product.price > maxPrice) {
        return false;
      }
      
      return true;
    });

    // Sort filtered products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating || (b.reviews || 0) - (a.reviews || 0));
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "reviews":
        filtered.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "discount":
        filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        // Keep original order for "featured" sorting
        break;
    }

    return filtered;
  }, [products, searchQuery, sortBy, filters, priceRange]);

  // Products to display (with load more functionality)
  const displayedProducts = useMemo(() => {
    return filteredProducts.slice(0, loadMoreCount);
  }, [filteredProducts, loadMoreCount]);

  const hasMoreProducts = filteredProducts.length > loadMoreCount;

  // Filter change handlers
  const handleFilterChange = useCallback((newFilters) => {
    onFilterChange(newFilters);
    setLoadMoreCount(12); // Reset load more when filters change
  }, [onFilterChange]);

  const handlePriceChange = useCallback((newPriceRange) => {
    onPriceChange(newPriceRange);
    setLoadMoreCount(12); // Reset load more when price changes
  }, [onPriceChange]);

  const clearAllFilters = useCallback(() => {
    handleFilterChange({ categories: [], ratings: [] });
    handlePriceChange({ min: "", max: "" });
    onSearchChange("");
    setLoadMoreCount(12);
  }, [handleFilterChange, handlePriceChange, onSearchChange]);

  const loadMore = useCallback(() => {
    setLoadMoreCount(prev => prev + 12);
  }, []);

  // Get active filter count
  const activeFilterCount = useMemo(() => {
    return filters.categories.length + 
           filters.ratings.length + 
           (priceRange.min ? 1 : 0) + 
           (priceRange.max ? 1 : 0) +
           (searchQuery ? 1 : 0);
  }, [filters, priceRange, searchQuery]);

  // Handle category filter change
  const handleCategoryToggle = useCallback((category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    handleFilterChange({ ...filters, categories: newCategories });
  }, [filters, handleFilterChange]);

  // Handle rating filter change
  const handleRatingToggle = useCallback((rating) => {
    const newRatings = filters.ratings.includes(rating)
      ? filters.ratings.filter(r => r !== rating)
      : [...filters.ratings, rating];
    handleFilterChange({ ...filters, ratings: newRatings });
  }, [filters, handleFilterChange]);

  // Close filters on mobile when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showFilters && !event.target.closest('.filters-sidebar')) {
        setShowFilters(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFilters]);

  return (
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-white via-gray-50/30 to-white relative overflow-hidden" id="products">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#E6D5B8]/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-[#C2A67E]/5 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 block">
              Premium Collection
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                Featured Products
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] mx-auto rounded-full mb-8"></div>
          </div>
          <p className="text-gray-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Discover our meticulously curated collection of premium products. 
            Each item represents excellence in quality, design, and value.
          </p>
        </div>

        {/* Enhanced Controls Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-6 sm:mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 sm:space-y-6 lg:space-y-0">
            
            {/* Left Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Enhanced Search Bar */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products, categories..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="pl-12 pr-10 py-3 w-full sm:w-72 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange("")}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Enhanced Filters Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="group relative flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-[#E6D5B8]/10 to-[#C2A67E]/10 rounded-xl border border-[#E6D5B8]/20 hover:from-[#E6D5B8]/20 hover:to-[#C2A67E]/20 transition-all duration-300"
                aria-label="Toggle filters"
                aria-expanded={showFilters}
              >
                <Filter className="w-5 h-5 text-gray-700 group-hover:text-gray-900" />
                <span className="font-semibold text-gray-700 group-hover:text-gray-900">Filters</span>
                {activeFilterCount > 0 && (
                  <span className="bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-white text-xs font-bold rounded-full px-2.5 py-1 min-w-[20px] text-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Results Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 text-gray-600">
  <div className="flex items-center space-x-1">
    <span className="text-sm sm:text-base font-medium">{filteredProducts.length}</span>
    <span className="text-xs sm:text-sm">of {products.length} products</span>
  </div>
  {activeFilterCount > 0 && (
    <button
      onClick={clearAllFilters}
      className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center self-start sm:self-auto"
      aria-label="Clear all filters"
    >
      <RefreshCw size={12} className="mr-1" />
      Clear all
    </button>
  )}
</div>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
  {/* Enhanced Sort Dropdown - Smaller on mobile */}
  <div className="relative">
    <select
      value={sortBy}
      onChange={(e) => onSortChange(e.target.value)}
      className="appearance-none px-2 sm:px-4 py-2 sm:py-3 pr-8 sm:pr-10 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] bg-white text-gray-700 font-medium cursor-pointer hover:border-gray-300 transition-all text-sm sm:text-base min-w-0"
      aria-label="Sort products"
    >
      {/* Shorter option text for mobile */}
      <option value="default">Featured</option>
      <option value="price-low">Price ↑</option>
      <option value="price-high">Price ↓</option>
      <option value="rating">Top Rated</option>
      <option value="reviews">Most Reviews</option>
      <option value="name">A-Z</option>
      <option value="newest">Newest</option>
      <option value="discount">Best Deals</option>
    </select>
    <ChevronDown className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400 pointer-events-none" />
  </div>

  {/* Enhanced View Toggle - Smaller on mobile */}
  <div className="flex items-center bg-gray-100 rounded-xl p-0.5 sm:p-1 flex-shrink-0" role="tablist" aria-label="View mode">
    <button
      onClick={() => onViewModeChange("grid")}
      className={`p-1.5 sm:p-2.5 rounded-lg transition-all duration-200 ${
        viewMode === "grid"
          ? "bg-white shadow-sm text-gray-900"
          : "text-gray-500 hover:text-gray-700"
      }`}
      role="tab"
      aria-selected={viewMode === "grid"}
      aria-label="Grid view"
    >
      <Grid className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
    <button
      onClick={() => onViewModeChange("list")}
      className={`p-1.5 sm:p-2.5 rounded-lg transition-all duration-200 ${
        viewMode === "list"
          ? "bg-white shadow-sm text-gray-900"
          : "text-gray-500 hover:text-gray-700"
      }`}
      role="tab"
      aria-selected={viewMode === "list"}
      aria-label="List view"
    >
      <List className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  </div>
</div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="lg:flex lg:space-x-10">
          {/* Enhanced Filters Sidebar - sticky positioning for large screens */}
          <div
 className={`bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700
    w-64 p-4 transform transition-transform duration-300 ease-in-out
    ${showFilters ? "translate-x-0" : "-translate-x-full"}
    fixed inset-y-0 left-0 z-50
    lg:relative lg:translate-x-0 lg:inset-auto lg:h-auto lg:z-auto`}
 >
          <div className="h-full overflow-y-auto">
          <div className="bg-white rounded-none lg:rounded-2xl lg:shadow-sm border border-gray-100 overflow-hidden lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]">
                {/* Filter Header */}
                <div className="bg-gradient-to-r from-[#E6D5B8]/10 to-[#C2A67E]/10 px-4 sm:px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-gray-900 flex items-center">
                      <Filter className="w-5 h-5 mr-2" />
                      Refine Search
                    </h3>
                    <div className="flex items-center space-x-2">
                      {activeFilterCount > 0 && (
                        <button
                          onClick={clearAllFilters}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center"
                          aria-label="Clear all filters"
                        >
                          <RefreshCw size={12} className="mr-1" />
                          Clear all
                        </button>
                      )}
                      <button
                        onClick={() => setShowFilters(false)}
                        className="lg:hidden text-gray-500 hover:text-gray-700 p-1"
                        aria-label="Close filters"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Filter Content */}
                <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 max-h-[calc(100vh-12rem)] lg:max-h-none overflow-y-auto">
                  {/* Categories */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full mr-3"></span>
                      Categories
                    </h4>
                    <div className="space-y-3">
                      {availableCategories.map(({ name, count }) => (
                        <label key={name} className="flex items-center justify-between cursor-pointer group">
                          <div className="flex items-center space-x-3">
                            <input 
                              type="checkbox" 
                              checked={filters.categories.includes(name)}
                              onChange={() => handleCategoryToggle(name)}
                              className="rounded border-gray-300 text-[#C2A67E] focus:ring-[#E6D5B8]/50"
                              aria-describedby={`category-${name}-count`}
                            />
                            <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{name}</span>
                          </div>
                          <span id={`category-${name}-count`} className="text-gray-400 text-sm">({count})</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Price Range */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                      <span className="w-2 h-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full mr-3"></span>
                      Price Range
                    </h4>
                    <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                        <input 
                          type="number" 
                          placeholder="Min ($)" 
                          value={priceRange.min}
                          onChange={(e) => handlePriceChange({ ...priceRange, min: e.target.value })}
                          className="w-full sm:flex-1 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all"
                          aria-label="Minimum price"
                        />
                        <input 
                          type="number" 
                          placeholder="Max ($)" 
                          value={priceRange.max}
                          onChange={(e) => handlePriceChange({ ...priceRange, max: e.target.value })}
                          className="w-full sm:flex-1 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all"
                          aria-label="Maximum price"
                        />
                      </div>
                      
                      {/* Price Range Suggestions */}
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: "Under $25", min: "", max: "25" },
                          { label: "$25-$50", min: "25", max: "50" },
                          { label: "$50-$100", min: "50", max: "100" },
                          { label: "Over $100", min: "100", max: "" }
                        ].map((range) => (
                          <button
                            key={range.label}
                            onClick={() => handlePriceChange({ min: range.min, max: range.max })}
                            className="text-xs px-3 py-1 bg-gray-100 hover:bg-[#E6D5B8]/20 text-gray-600 rounded-full transition-colors"
                          >
                            {range.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                 

                  {/* Active Filters Display */}
                  {activeFilterCount > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Active Filters</h4>
                      <div className="flex flex-wrap gap-2">
                        {filters.categories.map(cat => (
                          <span key={cat} className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full flex items-center">
                            {cat}
                            <button
                              onClick={() => handleCategoryToggle(cat)}
                              className="ml-2 hover:text-blue-900"
                              aria-label={`Remove ${cat} filter`}
                            >
                              <X size={12} />
                            </button>
                          </span>
                        ))}
                        
                    
                        
                        {(priceRange.min || priceRange.max) && (
                          <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full flex items-center">
                            ${priceRange.min || "0"} - ${priceRange.max || "∞"}
                            <button
                              onClick={() => handlePriceChange({ min: "", max: "" })}
                              className="ml-2 hover:text-green-900"
                              aria-label="Remove price filter"
                            >
                              <X size={12} />
                            </button>
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>


          {/* Overlay for mobile */}
{showFilters && (
  <div
    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
    onClick={() => setShowFilters(false)}
  ></div>
)}

          {/* Products Content */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12 sm:py-20 px-4">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/20 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3">
                  No products found
                </h3>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                  We couldn't find any products matching your criteria. Try adjusting your search or filters.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                {/* Products Grid/List */}
                <div
  className={
    viewMode === "grid"
      ? "flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:gap-8 lg:overflow-visible"
      : "space-y-6"
  }
  role="grid"
  aria-label="Products"
>
  {displayedProducts.map((product, index) => (
    <div
      key={product.id}
      className="snap-start flex-shrink-0 w-[80%] sm:w-[60%] md:w-[45%] lg:w-auto animate-fade-in-up"
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: "both",
      }}
      role="gridcell"
    >
      <ProductCard
        product={product}
        viewMode={viewMode}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
        onQuickView={onQuickView}
        onAddToComparison={onAddToComparison}
      />
    </div>
  ))}
</div>


                {/* Load More Section */}
                {hasMoreProducts && (
                  <div className="text-center mt-8 sm:mt-16 px-4">
                    <div className="inline-flex flex-col items-center">
                      <button 
                        onClick={loadMore}
                        className="group relative bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-white px-6 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
                        aria-label="Load more products"
                      >
                        <span className="relative z-10 flex items-center">
                          Load More Products
                          <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
                        </span>
                        
                        {/* Button Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                      </button>
                      
                      <p className="text-gray-500 text-sm mt-3">
                        Showing {displayedProducts.length} of {filteredProducts.length} products
                      </p>
                    </div>
                  </div>
                )}

                {/* Results Summary */}
                {!hasMoreProducts && filteredProducts.length > 12 && (
                  <div className="text-center mt-12 p-6 bg-gray-50 rounded-xl">
                    <p className="text-gray-600">
                      You've reached the end! Showing all {filteredProducts.length} products.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

   
    </section>
  );
};

export default ProductsSection;