import React from "react";
import { X, ShoppingCart, Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Lock, Truck, Gift } from "lucide-react";

const CartSidebar = ({ isOpen, onClose, cartItems = [], onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax rate
  const total = subtotal + shipping + tax;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Full screen backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity duration-500" 
        onClick={onClose}
      ></div>
      
      {/* Full screen cart container */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F5F5DC]/10 to-[#F0E6D2]/20 transform transition-transform duration-500 ease-out flex flex-col">
        
        {/* Enhanced Header */}
        <div className="relative bg-gradient-to-r from-[#F5F5DC] via-[#F0E6D2] to-[#E8DCC3] border-b border-[#C2A67E]/20 shadow-sm">
          <div className="container mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-3 sm:py-4 lg:py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                <button 
                  onClick={onClose} 
                  className="p-1.5 sm:p-2 lg:p-2.5 hover:bg-white/20 rounded-lg lg:rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 group"
                >
                  <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-gray-700 group-hover:text-gray-900 transition-colors" />
                </button>
                
                <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                  <div className="p-1.5 sm:p-2 lg:p-3 bg-white/80 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg backdrop-blur-sm">
                    <ShoppingBag className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-[#C2A67E]" />
                  </div>
                  <div>
                    <h1 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-900">
                      Shopping Cart
                    </h1>
                    <p className="text-gray-700 font-medium text-xs sm:text-sm lg:text-base">
                      {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-3 xl:gap-4">
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm px-3 py-2 rounded-full">
                  <Lock className="w-3 h-3 text-green-600" />
                  <span className="text-xs font-medium text-gray-700">Secure Checkout</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/60 backdrop-blur-sm px-3 py-2 rounded-full">
                  <Truck className="w-3 h-3 text-blue-600" />
                  <span className="text-xs font-medium text-gray-700">Free Shipping Over $50</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-hidden">
          {cartItems.length === 0 ? (
            // Empty Cart State
            <div className="h-full flex items-center justify-center p-4 sm:p-6">
              <div className="text-center max-w-xs sm:max-w-sm lg:max-w-md mx-auto">
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/20 rounded-full mb-4 sm:mb-6 shadow-lg">
                  <ShoppingCart className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-[#C2A67E]" />
                </div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">
                  Your cart is empty
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                  Discover amazing products and add them to your cart to get started
                </p>
                <button 
                  onClick={onClose}
                  className="bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-4 rounded-xl font-bold text-sm sm:text-base lg:text-lg hover:from-[#C2A67E] hover:to-[#B8956A] transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl"
                >
                  Start Shopping
                </button>
              </div>
            </div>
          ) : (
            // Cart with Items - Stack on mobile, side by side on desktop
            <div className="h-full flex flex-col lg:flex-row">
              {/* Left Side - Cart Items */}
              <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
                <div className="max-w-none mx-auto">
                  <div className="grid gap-2 sm:gap-3 lg:gap-4">
                    {cartItems.map((item, index) => (
                      <div 
                        key={`${item.id}-${index}`} 
                        className="group bg-white rounded-lg sm:rounded-xl lg:rounded-2xl p-3 sm:p-4 lg:p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#C2A67E]/30"
                        style={{ animation: `slideInUp 0.5s ease-out ${index * 0.1}s both` }}
                      >
                        <div className="flex items-center gap-3 sm:gap-4">
                          {/* Product Image */}
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 shadow-inner">
                              {item.image ? (
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/20 flex items-center justify-center">
                                  <ShoppingBag className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-[#C2A67E]" />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-[#C2A67E] transition-colors line-clamp-2">
                              {item.name}
                            </h3>
                            
                            {item.category && (
                              <span className="inline-block px-2 sm:px-3 py-1 bg-gradient-to-r from-[#E6D5B8]/20 to-[#C2A67E]/20 text-[#B8956A] text-xs sm:text-sm font-semibold rounded-full mb-2 sm:mb-3 border border-[#C2A67E]/20">
                                {item.category}
                              </span>
                            )}

                            <div className="flex items-center gap-2 mb-2 sm:mb-3">
                              <span className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                                ${item.price}
                              </span>
                              <span className="text-xs sm:text-sm text-gray-500">per item</span>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                              {/* Quantity Controls */}
                              <div className="flex items-center bg-gray-50 rounded-lg p-1">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                                  className="p-1.5 sm:p-2 hover:bg-white rounded transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
                                  disabled={item.quantity <= 1}
                                >
                                  <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                                </button>
                                <span className="px-2 sm:px-3 py-1 font-bold text-sm sm:text-base text-gray-900 min-w-[2rem] sm:min-w-[2.5rem] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="p-1.5 sm:p-2 hover:bg-white rounded transition-all duration-200 hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
                                >
                                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                                </button>
                              </div>

                              {/* Item Total */}
                              <div className="text-right">
                                <div className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </div>
                                <div className="text-xs sm:text-sm text-gray-500">
                                  Total for {item.quantity} item{item.quantity !== 1 ? 's' : ''}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 sm:p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 group/remove flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover/remove:scale-110 transition-transform duration-200" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Order Summary */}
              <div className="w-full lg:w-80 xl:w-96 bg-gradient-to-b from-gray-50/80 to-white border-t lg:border-t-0 lg:border-l border-gray-200 p-3 sm:p-4 lg:p-6 overflow-y-auto">
                <div className="lg:sticky lg:top-0">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                    Order Summary
                  </h2>

                  {/* Summary Details */}
                  <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 shadow-lg border border-gray-100 mb-3 sm:mb-4">
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm lg:text-base text-gray-600">
                          Subtotal ({cartItems.length} items)
                        </span>
                        <span className="font-semibold text-xs sm:text-sm lg:text-base text-gray-900">
                          ${subtotal.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm lg:text-base text-gray-600">Shipping</span>
                        <span className={`font-semibold text-xs sm:text-sm lg:text-base ${shipping === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                          {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                        </span>
                      </div>

                      {shipping > 0 && (
                        <div className="text-xs sm:text-sm text-gray-500 bg-blue-50 p-2 sm:p-3 rounded-lg">
                          <div className="flex items-center gap-1.5 mb-1">
                            <Truck className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
                            <span className="font-medium text-blue-800">Free shipping available!</span>
                          </div>
                          Add ${(50 - subtotal).toFixed(2)} more to qualify for free shipping
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm lg:text-base text-gray-600">Tax</span>
                        <span className="font-semibold text-xs sm:text-sm lg:text-base text-gray-900">
                          ${tax.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="h-px bg-gray-200"></div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                          Total
                        </span>
                        <span className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] bg-clip-text text-transparent">
                          ${total.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 shadow-lg border border-gray-100 mb-3 sm:mb-4">
                    <h3 className="font-bold text-xs sm:text-sm lg:text-base text-gray-900 mb-2 sm:mb-3 flex items-center gap-1.5">
                      <Gift className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-[#C2A67E]" />
                      Promo Code
                    </h3>
                    <div className="flex gap-2 lg: flex-col">
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="flex-1 px-2.5 sm:px-3 lg:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-lg text-xs sm:text-sm lg:text-base focus:ring-2 focus:ring-[#C2A67E]/20 focus:border-[#C2A67E] focus:outline-none transition-all duration-300"
                      />
                      <button className="px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 font-semibold rounded-lg text-xs sm:text-sm lg:text-base hover:from-[#C2A67E] hover:to-[#B8956A] transition-all duration-300 hover:scale-105 active:scale-95 flex-shrink-0">
                        Apply
                      </button>
                    </div>
                  </div>

                  {/* Checkout Buttons */}
                  <div className="space-y-2 sm:space-y-3">
                    <button 
                      onClick={onCheckout}
                      className="w-full bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] text-gray-900 py-2.5 sm:py-3 lg:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base lg:text-lg hover:from-[#C2A67E] hover:to-[#B8956A] transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2"
                    >
                      <Lock className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                      Secure Checkout
                    </button>
                    
                    <button 
                      onClick={onClose}
                      className="w-full text-gray-600 py-2.5 sm:py-3 lg:py-4 rounded-lg sm:rounded-xl font-semibold hover:text-gray-800 hover:bg-gray-100 transition-all duration-200 border border-gray-200 hover:border-gray-300 text-sm sm:text-base lg:text-lg"
                    >
                      Continue Shopping
                    </button>
                  </div>

                  {/* Security Badge */}
                  <div className="mt-3 sm:mt-4 text-center">
                    <div className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2 py-1.5 rounded-full">
                      <Lock className="w-3 h-3" />
                      SSL encrypted & secure
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;