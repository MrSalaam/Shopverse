import React from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Heart,
  User,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";

const Header = ({ 
  cartCount, 
  onCartClick, 
  onMenuClick, 
  isMenuOpen, 
  onLoginClick, 
  searchQuery, 
  onSearchChange,
  onWishlistClick,
  wishlistCount,
  // Navigation props
  onNavigate,        // Function to handle navigation
  currentPage = "home", // Current active page
  isReactRouter = false // Set to true if using React Router
}) => {
  
  // Navigation configuration with routes/sections
  const navLinks = [
    { 
      name: "Home", 
      id: "home",
      href: "/", // For React Router or full page navigation
      section: "hero" // For scroll-to-section navigation
    },
    { 
      name: "Categories", 
      id: "categories",
      href: "/categories",
      section: "categories"
    },
    { 
      name: "Products", 
      id: "products",
      href: "/products", 
      section: "products"
    },
    { 
      name: "Deals", 
      id: "deals",
      href: "/deals",
      section: "deals"
    },
    { 
      name: "Contact", 
      id: "contact",
      href: "/contact",
      section: "contact"
    }
  ];

  // Handle navigation click
  const handleNavClick = (e, link) => {
    e.preventDefault();
    
    if (onNavigate) {
      // Use custom navigation handler
      onNavigate(link.id, link.href, link.section);
    } else if (isReactRouter) {
      // React Router navigation (you'd import and use navigate from useNavigate)
      // navigate(link.href);
      console.log(`Navigate to: ${link.href}`);
    } else {
      // Scroll to section navigation
      scrollToSection(link.section);
    }
    
    // Close mobile menu after navigation
    if (isMenuOpen && onMenuClick) {
      onMenuClick();
    }
  };

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80; // Adjust based on your header height
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  // Check if link is active
  const isActiveLink = (linkId) => {
    return currentPage === linkId;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-[#E6D5B8]/30">
      {/* Promo Bar */}
      <div className="bg-gradient-to-r from-[#F5F5DC] via-[#F0E6D2] to-[#E8DCC3] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 lg:gap-6 py-1.5 sm:py-2 text-[11px] sm:text-sm font-medium text-gray-700">
            {/* Shipping */}
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="p-1 bg-green-100 rounded-full">
                <Truck size={12} className="sm:w-3.5 sm:h-3.5 text-green-600" />
              </div>
              <span className="hidden xs:inline">Free shipping on orders over $50</span>
              <span className="xs:hidden">Free shipping $50+</span>
            </div>

            {/* Returns */}
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="p-1 bg-blue-100 rounded-full">
                <RotateCcw size={13} className="text-blue-600" />
              </div>
              <span>30-Day Returns</span>
            </div>

            {/* Secure */}
            <div className="hidden md:flex items-center gap-1.5">
              <div className="p-1 bg-purple-100 rounded-full">
                <Shield size={13} className="text-purple-600" />
              </div>
              <span>Secure Checkout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
          {/* Left */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Menu */}
            <button
              onClick={onMenuClick}
              aria-label="Toggle Menu"
              className="lg:hidden p-2 sm:p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-[#E6D5B8]/10 hover:to-[#C2A67E]/10 transition-all"
            >
              {isMenuOpen ? (
                <X size={20} className="text-gray-700" />
              ) : (
                <Menu size={20} className="text-gray-700" />
              )}
            </button>

            {/* Logo - Make it clickable to go home */}
            <button 
              onClick={(e) => handleNavClick(e, { id: "home", href: "/", section: "hero" })}
              className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="p-0.5 bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] rounded-lg sm:rounded-xl">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl flex items-center justify-center shadow-inner">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gradient-to-br from-[#E6D5B8] to-[#C2A67E] rounded-md shadow">
                    <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-sm m-auto" />
                  </div>
                </div>
              </div>
              <div>
                <h1 className="text-base sm:text-xl lg:text-2xl font-bold">
                  <span className="text-transparent pr-7  bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text">
                    Shopverse
                  </span>
                </h1>
                <p className="hidden sm:block text-[10px] sm:text-xs text-gray-500 uppercase tracking-wide">
                  Premium Marketplace
                </p>
              </div>
            </button>
          </div>

          {/* Center Nav */}
          <nav className="hidden xl:flex items-center gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative px-4 py-2 text-sm transition rounded-lg ${
                  isActiveLink(link.id)
                    ? 'text-[#C2A67E] bg-[#E6D5B8]/10 font-medium'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.name}
                {/* Active indicator */}
                {isActiveLink(link.id) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#C2A67E] rounded-full"></div>
                )}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Desktop Search */}
            <div className="hidden lg:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-56 xl:w-72 pl-9 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/30 focus:bg-white focus:ring-2 focus:ring-[#C2A67E]/20 transition"
              />
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-1.5">
              {/* Login */}
              <button onClick={onLoginClick} className="p-2 sm:p-2.5 rounded-lg hover:bg-[#E6D5B8]/10 transition">
                <User size={18} className="text-gray-700" />
              </button>

              {/* Wishlist */}
              <button onClick={onWishlistClick} className="relative p-2 sm:p-2.5 rounded-lg hover:bg-pink-50 transition">
                <Heart size={18} className="text-gray-700" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </button>
            </div>

            {/* Cart */}
            <button onClick={onCartClick} className="relative p-2 sm:p-2.5 rounded-lg hover:bg-green-50 transition">
              <ShoppingCart size={18} className="text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-md border-t border-gray-100 shadow">
          <nav className="px-3 sm:px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`block px-3 py-2 rounded-lg transition ${
                  isActiveLink(link.id)
                    ? 'text-[#C2A67E] bg-[#E6D5B8]/10 font-medium'
                    : 'text-gray-700 hover:text-[#C2A67E] hover:bg-[#E6D5B8]/10'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            {/* Mobile User Actions */}
            <div className="pt-2 border-t border-gray-100 mt-2">
              {/* Login */}
              <button 
                onClick={onLoginClick} 
                className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:text-[#C2A67E] rounded-lg hover:bg-[#E6D5B8]/10 transition"
              >
                <User size={18} className="text-gray-700" />
                <span>Account</span>
              </button>

              {/* Wishlist */}
              <button 
                onClick={onWishlistClick} 
                className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:text-[#C2A67E] rounded-lg hover:bg-[#E6D5B8]/10 transition"
              >
                <Heart size={18} className="text-gray-700" />
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="ml-auto bg-pink-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {wishlistCount > 99 ? "99+" : wishlistCount}
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* Mobile Search */}
          <div className="px-3 sm:px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-[#C2A67E]/30"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;