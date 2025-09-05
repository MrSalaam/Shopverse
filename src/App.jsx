// src/App.jsx

import { useState, useEffect, useCallback, useMemo } from "react"
import { TrendingUp } from "lucide-react"
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import './index.css';

/* eslint-disable */
console.log('debug'); // all ESLint rules ignored

import Categories from "./components/Categories"
import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import ProductsSection from "./components/ProductsSection"
import DealsSection from "./components/DealsSection"
import RecentlyViewed from "./components/RecentlyViewed"
import FeaturesSection from "./components/FeaturesSection"
import NewsletterSection from "./components/NewsletterSection"
import Footer from "./components/Footer"
import CartSidebar from "./components/CartSidebar"
import LoginModal from "./components/LoginModal"
import NotificationToast from "./components/NotificationToast"
import ProductQuickView from "./components/ProductQuickView"
import CheckoutModal from "./components/CheckoutModal"
import ComparisonModal from "./components/ComparisonModal"
import OrderSuccess from "./components/OrderSuccess"
import WishListModal from "./components/WishListModal"
import ErrorBoundary from "./components/ErrorBoundary"
import WithLoading from "./components/WithLoading"

function App() {
  // State management with better organization
  const [cartItems, setCartItems] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    categories: [],
    ratings: []
  });
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [notifications, setNotifications] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [comparisonProducts, setComparisonProducts] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  

  // Products data with better structure
  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: "Premium Shirt", 
      price: 89.99, 
      originalPrice: 129.99, 
      image: "/images/data/shirt.jpeg", 
      rating: 5, 
      reviews: 124, 
      discount: 30, 
      isWishlisted: false, 
      category: "Men's Fashion",
      description: "High-quality cotton shirt with premium stitching and modern fit.",
      features: ["100% Cotton", "Machine Washable", "Wrinkle Resistant"],
      inStock: true,
      stock: 25
    }, 
    {
      id: 2,
      name: "Cargo Pants",
      price: 199.99,
      image: "/images/data/cargo.jpeg",
      rating: 4,
      reviews: 89,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Durable cargo pants with multiple pockets and comfortable fit.",
      features: ["Multiple Pockets", "Durable Fabric", "Comfortable Fit"],
      inStock: true,
      stock: 15
    },
    {
      id: 3,
      name: "Fancy Gown",
      price: 49.99,
      originalPrice: 79.99,
      image: "/images/data/dress1.jpeg",
      rating: 4,
      reviews: 156,
      discount: 37,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "Elegant gown perfect for special occasions and formal events.",
      features: ["Elegant Design", "Comfortable Fabric", "Perfect Fit"],
      inStock: true,
      stock: 8
    },
    {
      id: 4,
      name: "Quality Hoodie",
      price: 39.99,
      image: "/images/data/hoodie.jpeg",
      rating: 5,
      reviews: 203,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Soft and comfortable hoodie perfect for casual wear.",
      features: ["Soft Material", "Adjustable Hood", "Kangaroo Pocket"],
      inStock: true,
      stock: 30
    },
    {
      id: 5,
      name: "Polo Shirt",
      price: 79.99,
      originalPrice: 99.99,
      image: "/images/data/poloshirt.jpeg",
      rating: 4,
      reviews: 67,
      discount: 20,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Stylish polo shirt with a modern fit.",
      features: ["Modern Fit", "Stylish Design", "Comfortable Fabric"],
      inStock: true,
      stock: 12
    },
    {
      id: 6,
      name: "Ripped Jeans",
      price: 24.99,
      image: "/images/data/ripped_jean.jpeg",
      rating: 4,
      reviews: 91,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Stylish ripped jeans with a modern fit.",
      features: ["Modern Fit", "Stylish Design", "Comfortable Fabric"],
      inStock: true,
      stock: 50
    },
    {
      id: 7,
      name: "Long Sleeve Shirt",
      price: 19.99,
      originalPrice: 29.99,
      image: "/images/data/longsleeve.jpeg",
      rating: 3,
      reviews: 45,
      discount: 33,
      isWishlisted: false,
      category: "Kid's Fashion",
      description: "Rawr-some style for dino-loving kids.",
      features: ["Modern Fit", "Stylish Design", "Comfortable Fabric"],
      inStock: true,
      stock: 35
    },
    {
      id: 8,
      name: "Crop Top - Cotton Black",
      price: 9.99,
      image: "/images/data/croptop.jpeg",
      rating: 5,
      reviews: 78,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "Stylish crop top with a modern fit.",
      features: ["Modern Fit", "Stylish Design", "Comfortable Fabric"],
      inStock: false,
      stock: 0
    },
    {
      id: 9,
      name: "Maxi Dress",
      price: 149.99,
      originalPrice: 199.99,
      image: "/images/data/maxi-dress.jpeg",
      rating: 5,
      reviews: 95,
      discount: 25,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "Stylish maxi dress with a stylish fit.",
      features: ["Modern Fit", "Stylish Design", "3step Dress"],
      inStock: true,
      stock: 10
    },
    {
      id: 10,
      name: "Miniskirt",
      price: 29.99,
      image: "/images/data/miniskirt.jpeg",
      rating: 4,
      reviews: 112,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "Stylish miniskirt with a stylish fit.",
      features: ["Modern Fit", "Stylish Design", "Comfortable Fabric"],
      inStock: true,
      stock: 22
    },
    {
      id: 11,
      name: "LV Sneakers",
      price: 99.99,
      originalPrice: 139.99,
      image: "/images/data/sneaker.jpeg",
      rating: 4,
      reviews: 234,
      discount: 28,
      isWishlisted: false,
      category: "Footwear",
      description: "Premium LV sneakers  .",
      features: ["Comfortable", "Stylish Design", "Premium Quality"],
      inStock: true,
      stock: 18
    },
    {
      id: 12,
      name: "Leather Belt",
      price: 129.99,
      image: "/images/data/belt.jpeg",
      rating: 5,
      reviews: 189,
      isWishlisted: false,
      category: "Accessories",
      description: "Premium leather belt.",
      features: ["Lightweight", "Premium Quality"],
      inStock: true,
      stock: 16
    },
    {
      id: 13,
      name: "NYC Teeshirt",
      price: 129.99,
      image: "/images/data/nycprint.jpeg",
      rating: 5,
      reviews: 189,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "City of NYC on Tee",
      features: ["Slim-Fit", "Premium Quality"],
      inStock: true,
      stock: 9
    },
    {
      id: 14,
      name: "- School Shoes – Black Buckle",
      price: 57.99,
      image: "/images/data/schoolshoes.jpeg",
      rating: 4,
      reviews: 89,
      isWishlisted: false,
      category: "Footwear",
      description: "Premium leather shoe.",
      features: ["Lightweight", "Premium Quality"],
      inStock: true,
      stock: 21
    },
    {
      id: 15,
      name: "Bagpack",
      price: 39.99,
      image: "/images/data/bagpack.jpeg",
      rating: 5,
      reviews: 239,
      isWishlisted: false,
      category: "Accessories",
      description: "Luxury Bagpack.",
      features: ["Lightweight", "Premium Quality"],
      inStock: true,
      stock: 12
    },

    {
      id: 16,
      name: "Hairbands",
      price: 9.99,
      image: "/images/data/hairband.jpeg",
      rating: 5,
      reviews: 98,
      isWishlisted: false,
      category: "Accessories",
      description: "Colorful Hairbands",
      features: ["Thick", "Colorful", "Attractive"],
      inStock: true,
      stock: 9
    },

    {
      id: 17,
      name: "Bodycon Dress",
      price: 49.99,
      image: "/images/data/bodycon.jpeg",
      rating: 3,
      reviews: 98,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "Make a bold entrance. This stretch-fit bodycon is designed for nights out and special occasions.",
      features: ["Premium Quality", "Modern Style", "Affordable"],
      inStock: true,
      stock: 19
    },

    {
      id: 18,
      name: "Nike Sneaker",
      price: 69.99,
      image: "/images/data/nike.jpeg",
      rating: 5,
      reviews: 198,
      isWishlisted: false,
      category: "Footwear",
      description: "Every step glows. Fun meets function.",
      features: ["Premium Quality", "Modern Style", "Affordable"],
      inStock: true,
      stock: 119
    },
    {
      id: 19,
      name: "Socks",
      price: 4.99,
      image: "/images/data/socks.jpeg",
      rating: 5,
      reviews: 200,
      isWishlisted: false,
      category: "Accessories",
      description: "Soft, stretchy, and full of personality.",
      features: ["Premium Quality", "Thick", "Affordable"],
      inStock: true,
      stock: 100
    },
    {
      id: 20,
      name: "Girls' Sundress",
      price: 39.99,
      image: "/images/data/sundress.jpeg",
      rating: 5,
      reviews: 18,
      isWishlisted: false,
      category: "Kid's Fashion",
      description: "Sweet and stylish, this cotton sundress is perfect for sunny days and birthday parties. Lightweight and easy to wear.",
      features: ["Premium Quality", "Modern Design", "Attractive"],
      inStock: true,
      stock: 90
    },
    {
      id: 21,
      name: "SweatShirt",
      price: 39.99,
      image: "/images/data/sweatshirt.jpeg",
      rating: 3,
      reviews: 198,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Bold, cozy, and unapologetically Nigerian. Rock it with jeans or joggers.",
      features: ["Premium Quality", "Modern Style"],
      inStock: true,
      stock: 39
    },
    {
      id: 22,
      name: "Cargo Short",
      price: 19.99,
      image: "/images/data/cargoshort.jpeg",
      rating: 3,
      reviews: 98,
      isWishlisted: false,
      category: "Men's Fashion",
      description: "Make a bold entrance.",
      features: ["Premium Quality", "Modern Style", "Affordable"],
      inStock: true,
      stock: 19
    },
    {
      id: 23,
      name: "Leather Skirt",
      price: 59.99,
      image: "/images/data/leatherskirt.jpeg",
      rating: 3,
      reviews: 298,
      isWishlisted: false,
      category: "Women's Fashion",
      description: "This stretch-fit leather is designed for nights out and special occasions.",
      features: ["Premium Quality", "Modern Style", "Affordable"],
      inStock: true,
      stock: 10
    },
    {
      id: 24,
      name: "Face Cap",
      price: 3.99,
      image: "/images/data/cap.jpeg",
      rating: 5,
      reviews: 198,
      isWishlisted: false,
      category: "Accessories",
      description: "High Quality Face Cap",
      features: ["Premium Quality", "Modern Style", "Affordable"],
      inStock: true,
      stock: 219
    },
   


    
  ]);

  // Memoized calculations for better performance
  const cartTotal = useMemo(() => 
    cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    [cartItems]
  );

  const cartCount = useMemo(() => 
    cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const wishlistCount = useMemo(() => 
    products.filter(product => product.isWishlisted).length,
    [products]
  );

  const wishlistProducts = useMemo(() => 
    products.filter(product => product.isWishlisted),
    [products]
  );

  // Enhanced functionality with better error handling
  const addNotification = useCallback((type, message) => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [...prev, { id, type, message }]);
    
    // Auto-remove notification
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  }, []);
  
  const addToRecentlyViewed = useCallback((product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  }, []);

  const onAddToComparison = useCallback((product) => {
    if (comparisonProducts.length >= 4) {
      addNotification('error', 'You can only compare up to 4 products');
      return;
    }
    if (comparisonProducts.find(p => p.id === product.id)) {
      addNotification('info', 'Product already in comparison');
      return;
    }
    setComparisonProducts(prev => [...prev, product]);
    addNotification('success', `${product.name} added to comparison`);
  }, [comparisonProducts, addNotification]);

  const removeFromComparison = useCallback((productId) => {
    setComparisonProducts(prev => prev.filter(p => p.id !== productId));
    const product = products.find(p => p.id === productId);
    if (product) {
      addNotification('info', `${product.name} removed from comparison`);
    }
  }, [products, addNotification]);

  // Enhanced cart functionality with error handling
  const addToCart = useCallback((product, customQuantity = 1) => {
    if (!product || !product.id) {
      addNotification('error', 'Invalid product');
      return;
    }

    // Check stock availability
    const productData = products.find(p => p.id === product.id);
    if (!productData?.inStock || productData.stock === 0) {
      addNotification('error', 'Product is out of stock');
      return;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      
      if (existing) {
        const newQuantity = existing.quantity + customQuantity;
        
        // Check if new quantity exceeds stock
        if (newQuantity > productData.stock) {
          toast.error(`Only ${productData.stock} items available`);
          return prev;
        }
        
        toast.success(`${product.name} quantity updated in cart`);
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: newQuantity }
            : item
        );
      } else {
        // Check if initial quantity exceeds stock
        if (customQuantity > productData.stock) {
          toast.error(`Only ${productData.stock} items available`);
          return prev;
        }
        
        toast.success(`${product.name} added to cart`);
        return [...prev, { ...product, quantity: customQuantity }];
      }
    });
  }, [products, addNotification]);

  const updateQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    // Check stock availability
    const product = products.find(p => p.id === productId);
    if (product && newQuantity > product.stock) {
      addNotification('error', `Only ${product.stock} items available`);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }, [products, addNotification]);

  const removeFromCart = useCallback((productId) => {
    const item = cartItems.find(item => item.id === productId);
    setCartItems(prev => prev.filter(item => item.id !== productId));
    if (item) {
      addNotification('info', `${item.name} removed from cart`);
    }
  }, [cartItems, addNotification]);

  const toggleWishlist = useCallback((productId) => {
    setProducts(prev =>
      prev.map(product => {
        if (product.id === productId) {
          const newWishlistState = !product.isWishlisted;
          addNotification(
            'success', 
            newWishlistState ? `${product.name} added to wishlist` : `${product.name} removed from wishlist`
          );
          return { ...product, isWishlisted: newWishlistState };
        }
        return product;
      })
    );
  }, [addNotification]);

  const handleQuickView = useCallback((product) => {
    setQuickViewProduct(product);
    addToRecentlyViewed(product);
  }, [addToRecentlyViewed]);

  const handlePlaceOrder = useCallback(() => {
    setIsLoading(true);
    
    // Simulate order processing
    setTimeout(() => {
      setCartItems([]);
      setIsCheckoutOpen(false);
      setIsSuccessOpen(true);
      setIsLoading(false);
      addNotification('success', 'Order placed successfully!');
    }, 2000);
  }, [addNotification]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setIsCartOpen(false);
        setIsLoginOpen(false);
        setIsCheckoutOpen(false);
        setIsWishlistOpen(false);
        setShowComparison(false);
        setIsSuccessOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Auto-save cart to localStorage (if available)
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('cart', JSON.stringify(cartItems));
      }
    } catch (error) {
      console.warn('Could not save cart to localStorage:', error);
    }
  }, [cartItems]);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }
      }
    } catch (error) {
      console.warn('Could not load cart from localStorage:', error);
    }
  }, []);

  return (
        <ErrorBoundary>

        <WithLoading brand="Shopverse" delay={4000} className="min-h-screen">
        <div className="min-h-screen bg-white">
          <Header 
            cartCount={cartCount}
            onCartClick={() => setIsCartOpen(true)}
            onMenuClick={() => setIsMenuOpen(!isMenuOpen)}
            onLoginClick={() => setIsLoginOpen(true)}
            onWishlistClick={() => setIsWishlistOpen(true)}
            wishlistCount={wishlistCount}
            isMenuOpen={isMenuOpen}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        
          <Toaster 
            position="top-right" 
            reverseOrder={false}
            toastOptions={{
              duration: 3000,
              style: {
                background: '#fff',
                color: '#333',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                borderRadius: '12px',
                padding: '12px 16px'
              }
            }}
          />
        
        <HeroSection />
        <Categories />
        
        <ProductsSection 
          products={products}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          onQuickView={handleQuickView}
          onAddToComparison={onAddToComparison}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          filters={filters}
          onFilterChange={setFilters}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
        />
        
        <DealsSection products={products} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} />
        <RecentlyViewed products={recentlyViewed} onProductClick={handleQuickView} />
        <FeaturesSection />
        <NewsletterSection />
        <Footer />

        {/* Modals and Sidebars */}
        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onCheckout={() => {
            if (cartItems.length === 0) {
              addNotification('error', 'Your cart is empty');
              return;
            }
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />

        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
        />

        <WishListModal
          isOpen={isWishlistOpen}
          onClose={() => setIsWishlistOpen(false)}
          wishlistProducts={wishlistProducts}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          onQuickView={handleQuickView}
        />

        <ProductQuickView
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
          onAddToComparison={onAddToComparison}
        />

        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          cartItems={cartItems}
          total={cartTotal}
          onPlaceOrder={handlePlaceOrder}
          isLoading={isLoading}
        />

        <OrderSuccess 
          isOpen={isSuccessOpen} 
          onClose={() => setIsSuccessOpen(false)} 
        />

        <ComparisonModal
          products={comparisonProducts}
          isOpen={showComparison}
          onClose={() => setShowComparison(false)}
          onRemoveFromComparison={removeFromComparison}
          onAddToCart={addToCart}
          onToggleWishlist={toggleWishlist}
        />

        <NotificationToast
          notifications={notifications}
          onRemove={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
        />

        {/* Enhanced Floating Action Button */}
        {comparisonProducts.length > 0 && (
          <div className="fixed bottom-6 right-6 z-40">
            <button
              onClick={() => setShowComparison(true)}
              className="group bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center space-x-3"
              aria-label={`Compare ${comparisonProducts.length} products`}
            >
              <TrendingUp size={20} className="group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-semibold">Compare ({comparisonProducts.length})</span>
              {comparisonProducts.length >= 4 && (
                <span className="bg-white/20 text-xs px-2 py-1 rounded-full">MAX</span>
              )}
            </button>
          </div>
        )}

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-40 bg-gray-900 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 opacity-0 hover:opacity-100 focus:opacity-100"
          aria-label="Back to top"
          onMouseEnter={(e) => e.target.style.opacity = '1'}
          onMouseLeave={(e) => e.target.style.opacity = window.scrollY > 500 ? '0.7' : '0'}
        >
          <TrendingUp size={20} className="rotate-180" />
        </button>
      </div>

      </WithLoading>
    </ErrorBoundary>
  
  );
}

export default App;