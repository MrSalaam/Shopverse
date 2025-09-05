// src/components/CheckoutModal.jsx
import React, { useState } from "react";
import { X, CheckCircle, ArrowLeft, ArrowRight, Mail, User, MapPin, CreditCard, Lock, ShieldCheck, Package } from "lucide-react";

const CheckoutModal = ({ isOpen, onClose, cartItems = [], total = 0, onPlaceOrder }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const stepInfo = [
    { title: "Contact", icon: Mail, subtitle: "Your information" },
    { title: "Shipping", icon: MapPin, subtitle: "Delivery details" },
    { title: "Payment", icon: CreditCard, subtitle: "Secure checkout" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[98vh] sm:max-h-[95vh] overflow-hidden shadow-2xl relative">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-bl from-[#E6D5B8]/15 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-tr from-[#C2A67E]/12 to-transparent rounded-full blur-2xl"></div>
        
        <div className="relative overflow-y-auto max-h-[98vh] sm:max-h-[95vh]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-gray-100">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="p-2 sm:p-3 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-xl sm:rounded-2xl">
                <Package size={20} className="sm:w-6 sm:h-6 text-gray-700" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                  Secure Checkout
                </h2>
                <p className="text-sm sm:text-base text-gray-500">Complete your purchase safely</p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 sm:p-3 hover:bg-gray-100 rounded-lg sm:rounded-xl transition-colors duration-200 group"
            >
              <X size={20} className="sm:w-6 sm:h-6 text-gray-500 group-hover:text-gray-700 transition-colors duration-200" />
            </button>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Main Content */}
            <div className="flex-1 p-4 sm:p-6 lg:p-8">
              {/* Progress Steps */}
              <div className="flex items-center justify-center mb-8 sm:mb-12">
                <div className="flex items-center space-x-2 sm:space-x-4">
                  {stepInfo.map((stepItem, index) => {
                    const StepIcon = stepItem.icon;
                    const stepNumber = index + 1;
                    const isActive = step === stepNumber;
                    const isCompleted = step > stepNumber;
                    
                    return (
                      <div key={stepNumber} className="flex items-center">
                        <div className="flex flex-col items-center">
                          <div className={`relative w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all duration-500 ${
                            isActive 
                              ? 'bg-gradient-to-br from-[#E6D5B8] to-[#C2A67E] text-white scale-110' 
                              : isCompleted 
                                ? 'bg-gradient-to-br from-green-500 to-green-600 text-white' 
                                : 'bg-gray-100 text-gray-400'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle size={16} className="sm:w-5 sm:h-5" />
                            ) : (
                              <StepIcon size={16} className="sm:w-5 sm:h-5" />
                            )}
                            {isActive && (
                              <div className="absolute inset-0 bg-gradient-to-br from-[#E6D5B8] to-[#C2A67E] rounded-xl sm:rounded-2xl blur-lg opacity-30 animate-pulse"></div>
                            )}
                          </div>
                          <div className="text-center mt-1.5 sm:mt-2">
                            <div className={`text-xs sm:text-sm font-semibold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                              {stepItem.title}
                            </div>
                            <div className="text-xs text-gray-400 hidden sm:block">{stepItem.subtitle}</div>
                          </div>
                        </div>
                        {stepNumber < 3 && (
                          <div className={`w-6 sm:w-8 lg:w-12 h-1 mx-2 sm:mx-4 rounded-full transition-all duration-500 ${
                            step > stepNumber ? 'bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E]' : 'bg-gray-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step Content */}
              <div className="min-h-[300px] sm:min-h-[400px]">
                {/* Step 1: Contact Info */}
                {step === 1 && (
                  <div className="space-y-4 sm:space-y-6 max-w-lg mx-auto">
                    <div className="text-center mb-6 sm:mb-8">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Contact Information</h3>
                      <p className="text-sm sm:text-base text-gray-600">We'll use this to send you order updates</p>
                    </div>
                    
                    <div className="space-y-3 sm:space-y-4">
                      <div className="group">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <div className="relative">
                          <Mail size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                          <input
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                          <div className="relative">
                            <User size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                            <input
                              type="text"
                              placeholder="First name"
                              value={formData.firstName}
                              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                            />
                          </div>
                        </div>
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                          <div className="relative">
                            <User size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                            <input
                              type="text"
                              placeholder="Last name"
                              value={formData.lastName}
                              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Shipping */}
                {step === 2 && (
                  <div className="space-y-4 sm:space-y-6 max-w-lg mx-auto">
                    <div className="text-center mb-6 sm:mb-8">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Shipping Address</h3>
                      <p className="text-sm sm:text-base text-gray-600">Where should we deliver your order?</p>
                    </div>
                    
                    <div className="space-y-3 sm:space-y-4">
                      <div className="group">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                        <div className="relative">
                          <MapPin size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                          <input
                            type="text"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                          <input
                            type="text"
                            placeholder="City"
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                            className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                          <input
                            type="text"
                            placeholder="ZIP Code"
                            value={formData.zipCode}
                            onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                            className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <div className="space-y-4 sm:space-y-6 max-w-lg mx-auto">
                    <div className="text-center mb-6 sm:mb-8">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Payment Information</h3>
                      <div className="flex items-center justify-center space-x-2 text-sm sm:text-base text-gray-600">
                        <Lock size={14} className="sm:w-4 sm:h-4" />
                        <span>Your payment is secured with 256-bit SSL encryption</span>
                      </div>
                    </div>
                    
                    <div className="space-y-3 sm:space-y-4">
                      <div className="group">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                        <div className="relative">
                          <CreditCard size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                          <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                            className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                            className="w-full px-3 sm:px-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                          />
                        </div>
                        <div className="group">
                          <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                          <div className="relative">
                            <ShieldCheck size={16} className="sm:w-5 sm:h-5 absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                            <input
                              type="text"
                              placeholder="123"
                              value={formData.cvv}
                              onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                              className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:w-80 bg-gradient-to-br from-gray-50 to-white border-t lg:border-t-0 lg:border-l border-gray-100 p-4 sm:p-6 lg:p-8">
              <div className="lg:sticky lg:top-0">
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center">
                  <Package size={16} className="sm:w-5 sm:h-5 mr-2 text-[#C2A67E]" />
                  Order Summary
                </h4>
                
                {/* Order Items */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 max-h-48 sm:max-h-60 overflow-y-auto">
                  {cartItems.map((item, index) => (
                    <div key={item.id || index} className="flex items-center space-x-3 p-2.5 sm:p-3 bg-white rounded-lg sm:rounded-xl border border-gray-100">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package size={14} className="sm:w-4 sm:h-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-gray-900 truncate">{item.name || 'Product'}</div>
                        <div className="text-xs text-gray-500">Qty: {item.quantity || 1}</div>
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-gray-900">
                        ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 sm:space-y-4 border-t border-gray-200 pt-4 sm:pt-6">
                  <div className="flex justify-between text-sm sm:text-base text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between text-sm sm:text-base text-gray-600">
                    <span>Tax</span>
                    <span>${(total * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 sm:pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg sm:text-xl font-bold text-gray-900">Total</span>
                      <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                        ${(total * 1.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-green-100/50 rounded-lg sm:rounded-xl border border-green-200">
                  <div className="flex items-center space-x-2 text-green-700">
                    <ShieldCheck size={14} className="sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-semibold">SSL Secured Payment</span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">Your information is protected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="border-t border-gray-100 p-4 sm:p-6 lg:p-8 bg-gradient-to-r from-white to-gray-50/50">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              {step > 1 ? (
                <button
                  onClick={handlePrevious}
                  className="group flex items-center px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base text-gray-600 hover:text-gray-800 font-medium rounded-lg sm:rounded-xl hover:bg-gray-100 transition-all duration-200"
                >
                  <ArrowLeft size={16} className="sm:w-5 sm:h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
                  Previous Step
                </button>
              ) : (
                <div></div>
              )}
              
              <div className="flex items-center space-x-3 sm:space-x-4">
                {step < 3 ? (
                  <button
                    onClick={handleNext}
                    className="group flex items-center bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base hover:from-[#C2A67E] hover:via-[#B8956A] hover:to-[#E6D5B8] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Continue
                    <ArrowRight size={16} className="sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                ) : (
                  <button
                    onClick={onPlaceOrder}
                    className="group relative bg-gradient-to-r from-green-600 to-green-700 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      <Lock size={16} className="sm:w-5 sm:h-5 mr-2" />
                      <span className="hidden sm:inline">Place Secure Order</span>
                      <span className="sm:hidden">Place Order</span>
                    </span>
                    {/* Shine Effect */}
                    <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;