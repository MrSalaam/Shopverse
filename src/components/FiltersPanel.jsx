// src/components/FiltersPanel.jsx
import React from "react";
import { X, Star } from "lucide-react";

const FiltersPanel = ({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  categories,
  priceRange,
  onPriceChange,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:relative lg:inset-auto">
      {/* Mobile overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 lg:hidden"
        onClick={onClose}
      ></div>

      {/* Sidebar container */}
      <div className="absolute left-0 top-0 h-full w-80 bg-white shadow-xl lg:relative lg:w-full lg:shadow-none lg:bg-gradient-to-br lg:from-[#F5F5DC] lg:via-[#F5EAD6] lg:to-[#E8DCC3] lg:rounded-xl">
        {/* Header */}
        <div className="p-4 border-b lg:border-none flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Filters</h3>
          <button
            onClick={onClose}
            className="lg:hidden p-1 rounded-md hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-8">
          {/* Categories */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Categories</h4>
            <div className="space-y-2">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex items-center text-gray-700 hover:text-gray-900 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={(e) => {
                      const newCategories = e.target.checked
                        ? [...filters.categories, category]
                        : filters.categories.filter((c) => c !== category);
                      onFilterChange({ ...filters, categories: newCategories });
                    }}
                    className="mr-2 rounded border-gray-300 text-gray-900 focus:ring-gray-600"
                  />
                  <span className="text-sm">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Price Range</h4>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) =>
                  onPriceChange({ ...priceRange, min: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) =>
                  onPriceChange({ ...priceRange, max: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-600"
              />
            </div>
          </div>

          {/* Rating */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Rating</h4>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label
                  key={rating}
                  className="flex items-center text-gray-700 hover:text-gray-900 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={filters.ratings.includes(rating)}
                    onChange={(e) => {
                      const newRatings = e.target.checked
                        ? [...filters.ratings, rating]
                        : filters.ratings.filter((r) => r !== rating);
                      onFilterChange({ ...filters, ratings: newRatings });
                    }}
                    className="mr-2 rounded border-gray-300 text-gray-900 focus:ring-gray-600"
                  />
                  <div className="flex items-center">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={
                            i < rating
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm">& up</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersPanel;
