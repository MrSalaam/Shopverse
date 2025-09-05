import React from "react";
import { Shirt, ShoppingBag, Watch, Glasses, Gem, ArrowRight, Sparkles, TrendingUp } from "lucide-react";

const categories = [
  { 
    name: "Men's Fashion", 
    icon: Shirt, 
    description: "Tailored essentials for the modern gentleman", 
    count: "120+ items",
    color: "from-blue-500 to-indigo-600",
    bgColor: "from-blue-50 to-indigo-50"
  },
  { 
    name: "Women's Fashion", 
    icon: ShoppingBag, 
    description: "Curated collections for sophisticated style", 
    count: "200+ items",
    color: "from-pink-500 to-rose-600",
    bgColor: "from-pink-50 to-rose-50"
  },
  { 
    name: "Footwear", 
    icon: Watch, 
    description: "Premium styles that make a statement", 
    count: "85+ items",
    color: "from-purple-500 to-violet-600",
    bgColor: "from-purple-50 to-violet-50"
  },
  { 
    name: "Accessories", 
    icon: Glasses, 
    description: "Finishing touches for every occasion", 
    count: "150+ items",
    color: "from-emerald-500 to-green-600",
    bgColor: "from-emerald-50 to-green-50"
  },
  { 
    name: "Kids Fashion", 
    icon: Gem, 
    description: "Timeless pieces for little ones", 
    count: "75+ items",
    color: "from-amber-500 to-orange-600",
    bgColor: "from-amber-50 to-orange-50"
  },
];

const Categories = () => {
  return (
    <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-gradient-to-br from-white via-[#F5F5DC]/20 to-[#F0E6D2]/30 overflow-hidden" id="categories">
      {/* Enhanced Background Elements - Better responsive positioning */}
      <div className="absolute top-4 sm:top-10 lg:top-20 left-2 sm:left-6 lg:left-10 w-20 sm:w-32 md:w-48 lg:w-64 h-20 sm:h-32 md:h-48 lg:h-64 bg-gradient-to-br from-[#E6D5B8]/10 to-transparent rounded-full blur-xl sm:blur-2xl lg:blur-3xl animate-pulse"></div>
      <div className="absolute top-8 sm:top-20 lg:top-40 right-4 sm:right-8 lg:right-20 w-16 sm:w-24 md:w-36 lg:w-48 h-16 sm:h-24 md:h-36 lg:h-48 bg-gradient-to-bl from-[#C2A67E]/8 to-transparent rounded-full blur-lg sm:blur-xl lg:blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-4 sm:bottom-10 lg:bottom-20 left-1/4 lg:left-1/3 w-12 sm:w-20 md:w-24 lg:w-32 h-12 sm:h-20 md:h-24 lg:h-32 bg-gradient-to-r from-[#B8956A]/6 to-transparent rounded-full blur-md sm:blur-lg lg:blur-xl animate-pulse" style={{animationDelay: '4s'}}></div>

      {/* Grid pattern overlay - Responsive sizing */}
      <div className="absolute inset-0 opacity-5 sm:hidden">
        <div className="w-full h-full" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }} 
        ></div>
        <div className="w-full h-full hidden sm:block" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}></div>
        <div className="w-full h-full hidden lg:block" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Enhanced Header - Better responsive typography */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 lg:mb-8">
            <div className="p-1.5 sm:p-2 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-lg sm:rounded-xl">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-white" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-600 uppercase tracking-wide sm:tracking-[0.2em]">
              Discover Collections
            </span>
            <div className="p-1.5 sm:p-2 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded-lg sm:rounded-xl">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-white" />
            </div>
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black mb-3 sm:mb-4 lg:mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
              Shop by Category
            </span>
          </h2>
          
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 lg:gap-3 mb-4 sm:mb-6 lg:mb-8">
            <div className="w-6 sm:w-8 lg:w-12 xl:w-16 h-0.5 bg-gradient-to-r from-transparent to-[#E6D5B8] rounded-full"></div>
            <div className="w-2.5 sm:w-3 lg:w-4 h-2.5 sm:h-3 lg:h-4 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full animate-pulse"></div>
            <div className="w-12 sm:w-16 lg:w-24 xl:w-32 h-0.5 sm:h-1 bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] rounded-full"></div>
            <div className="w-2.5 sm:w-3 lg:w-4 h-2.5 sm:h-3 lg:h-4 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            <div className="w-6 sm:w-8 lg:w-12 xl:w-16 h-0.5 bg-gradient-to-l from-transparent to-[#B8956A] rounded-full"></div>
          </div>
          
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg xl:text-xl max-w-sm sm:max-w-xl lg:max-w-2xl xl:max-w-4xl mx-auto leading-relaxed font-light">
            Explore our meticulously curated collections designed for the modern lifestyle. 
            Each category represents excellence in craftsmanship and contemporary design.
          </p>
        </div>

        {/* Enhanced Categories Grid - Improved responsive layout */}
        <div className="max-w-7xl mx-auto">
          {/* Mobile: Single column */}
          <div className="grid grid-cols-1 sm:hidden gap-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} isMobile={true} />
            ))}
          </div>
          
          {/* Tablet: 2x2 + 1 centered */}
          <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 sm:gap-6">
            {categories.slice(0, 4).map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
            <div className="col-span-2 max-w-md mx-auto w-full">
              <CategoryCard category={categories[4]} index={4} />
            </div>
          </div>
          
          {/* Desktop: 2x2 + 1 centered */}
          <div className="hidden lg:grid grid-cols-2 gap-6 lg:gap-8 xl:gap-12">
            {categories.slice(0, 4).map((category, index) => (
              <CategoryCard key={category.name} category={category} index={index} />
            ))}
            <div className="col-span-2 max-w-2xl mx-auto w-full">
              <CategoryCard category={categories[4]} index={4} />
            </div>
          </div>
        </div>

        {/* Enhanced Bottom Section - Better responsive design */}
        <div className="text-center mt-8 sm:mt-12 lg:mt-16 xl:mt-20">
          <div className="relative inline-block w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl">
            {/* Decorative background - Responsive scaling */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#E6D5B8]/10 via-[#C2A67E]/10 to-[#B8956A]/10 rounded-xl sm:rounded-2xl lg:rounded-3xl blur-md sm:blur-lg lg:blur-xl scale-105 sm:scale-110 lg:scale-150"></div>
            
            <div className="relative bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl border border-[#C2A67E]/20">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 lg:mb-4">Ready to explore?</h3>
              <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 max-w-xs sm:max-w-sm lg:max-w-md mx-auto leading-relaxed">
                Browse our complete collection of premium products across all categories
              </p>
              
              <button className="group relative inline-flex items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-4 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 font-bold text-sm sm:text-base lg:text-lg rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden w-full sm:w-auto min-w-48">
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"></div>
                
                <span className="relative z-10 mr-2">View All Categories</span>
                <ArrowRight className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>

      
    </section>
  );
};

const CategoryCard = ({ category, index, isMobile = false }) => {
  const Icon = category.icon;

  return (
    <div
      className="group relative cursor-pointer"
      style={{ animation: `fadeInUp 0.8s ease-out ${index * 0.15}s both` }}
    >
      <div className="relative bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#C2A67E]/30 hover:-translate-y-1 sm:hover:-translate-y-2 overflow-hidden">
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${category.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

        {/* Decorative elements - Better responsive sizing */}
        <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-8 sm:w-12 lg:w-18 xl:w-24 h-8 sm:h-12 lg:h-18 xl:h-24 bg-gradient-to-br from-[#E6D5B8]/10 to-[#C2A67E]/5 rounded-full blur-md sm:blur-lg lg:blur-xl group-hover:scale-125 sm:group-hover:scale-150 transition-transform duration-700"></div>

        <div className={`relative z-10 flex ${isMobile ? 'flex-row' : 'flex-col sm:flex-row'} items-center gap-3 sm:gap-4 lg:gap-6`}>
          {/* Icon Container - Better responsive sizing */}
          <div className="relative flex-shrink-0">
            <div className="w-12 sm:w-16 lg:w-18 xl:w-20 h-12 sm:h-16 lg:h-18 xl:h-20 bg-gradient-to-br from-white to-gray-50 rounded-lg sm:rounded-xl lg:rounded-2xl flex items-center justify-center shadow-md sm:shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-105 sm:group-hover:scale-110 group-hover:rotate-3 border border-gray-200 group-hover:border-[#C2A67E]/30">
              <Icon className="w-6 sm:w-8 lg:w-9 xl:w-10 h-6 sm:h-8 lg:h-9 xl:h-10 text-gray-700 group-hover:text-[#C2A67E] transition-colors duration-500" />
            </div>

            {/* Floating indicator - Better positioning */}
            <div className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full flex items-center justify-center shadow-md sm:shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100">
              <ArrowRight className="w-2 sm:w-2.5 lg:w-3 h-2 sm:h-2.5 lg:h-3 text-white" />
            </div>
          </div>

          {/* Content - Better responsive layout */}
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <span className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-300 group-hover:text-[#C2A67E]/30 transition-colors duration-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-900 group-hover:text-[#C2A67E] transition-colors duration-300">
                  {category.name}
                </h3>
                <div className="w-6 sm:w-8 lg:w-12 h-0.5 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </div>

            <p className="text-gray-600 text-xs sm:text-sm lg:text-base mb-2 sm:mb-3 lg:mb-4 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
              {category.description}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-2 sm:gap-0">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 bg-gradient-to-r from-[#E6D5B8]/20 to-[#C2A67E]/20 text-[#B8956A] text-xs sm:text-sm font-bold rounded-full border border-[#C2A67E]/20">
                <Sparkles className="w-2.5 sm:w-3 h-2.5 sm:h-3" />
                {category.count}
              </span>

              <div className="flex items-center text-gray-500 group-hover:text-[#C2A67E] transition-all duration-300">
                <span className="text-xs sm:text-sm font-semibold mr-1 sm:mr-1.5 lg:mr-2">Explore</span>
                <ArrowRight className="w-3 sm:w-4 h-3 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Hover border effect */}
        <div className="absolute inset-0 rounded-xl sm:rounded-2xl lg:rounded-3xl border-2 border-transparent group-hover:border-[#C2A67E]/20 transition-all duration-500"></div>
      </div>
    </div>
  );
};

export default Categories;