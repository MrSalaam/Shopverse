// src/components/OrderSuccess.jsx
import React, { useState, useEffect } from "react";
import { CheckCircle, Package, Mail, Truck, Gift, ArrowRight, X } from "lucide-react";

const OrderSuccess = ({ isOpen, onClose, orderNumber = "#ORD-2025-001", email = "customer@example.com" }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setShowConfetti(true);
      setAnimationPhase(0);
      
      // Stagger animations
      const timer1 = setTimeout(() => setAnimationPhase(1), 300);
      const timer2 = setTimeout(() => setAnimationPhase(2), 600);
      const timer3 = setTimeout(() => setAnimationPhase(3), 900);
      
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const nextSteps = [
    {
      icon: Mail,
      title: "Confirmation Email",
      description: "Check your inbox for order details",
      time: "Within 5 minutes"
    },
    {
      icon: Package,
      title: "Order Processing",
      description: "We'll prepare your items",
      time: "1-2 business days"
    },
    {
      icon: Truck,
      title: "Shipping",
      description: "Your order is on its way",
      time: "3-5 business days"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-ping"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <div className={`w-2 h-2 rounded-full ${
                i % 4 === 0 ? 'bg-[#E6D5B8]' : 
                i % 4 === 1 ? 'bg-[#C2A67E]' : 
                i % 4 === 2 ? 'bg-green-500' : 'bg-yellow-400'
              }`} />
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[95vh] overflow-y-auto shadow-2xl relative">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-bl from-green-400/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-tr from-[#E6D5B8]/15 to-transparent rounded-full blur-2xl"></div>
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200 group z-10"
        >
          <X size={20} className="text-gray-500 group-hover:text-gray-700 transition-colors duration-200" />
        </button>

        <div className="relative p-6 sm:p-8 lg:p-12 text-center">
          {/* Success Icon with Animation */}
          <div className={`relative mx-auto mb-6 sm:mb-8 transition-all duration-1000 ${
            animationPhase >= 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}>
            <div className="relative">
              {/* Pulsing Background */}
              
              {/* Main Icon */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="text-white w-10 h-10 sm:w-12 sm:h-12" />
              </div>
            </div>
          </div>

          {/* Main Message */}
          <div className={`mb-6 sm:mb-8 transition-all duration-1000 delay-300 ${
            animationPhase >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 bg-clip-text text-transparent">
                Order Confirmed!
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-sm sm:max-w-md mx-auto px-2">
              Thank you for your purchase! Your order has been successfully placed and is being processed.
            </p>
          </div>

          {/* Order Details */}
          <div className={`mb-8 sm:mb-10 transition-all duration-1000 delay-500 ${
            animationPhase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <div className="bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-2xl p-4 sm:p-6 border border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:space-x-8 space-y-4 sm:space-y-0">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-500 mb-1">Order Number</div>
                  <div className="text-base sm:text-lg font-bold text-gray-900 font-mono break-all">{orderNumber}</div>
                </div>
                <div className="hidden sm:block w-px h-12 bg-gray-300"></div>
                <div className="block sm:hidden w-full h-px bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-500 mb-1">Confirmation Sent To</div>
                  <div className="text-sm font-semibold text-gray-900 break-all">{email}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className={`mb-8 sm:mb-10 transition-all duration-1000 delay-700 ${
            animationPhase >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">What Happens Next?</h3>
            <div className="space-y-3 sm:space-y-4">
              {nextSteps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 transition-colors duration-200">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#E6D5B8]/20 to-[#C2A67E]/15 rounded-xl flex items-center justify-center flex-shrink-0">
                      <StepIcon size={18} className="sm:w-5 sm:h-5 text-gray-600" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="font-semibold text-gray-900 text-sm sm:text-base">{step.title}</div>
                      <div className="text-xs sm:text-sm text-gray-500 break-words">{step.description}</div>
                    </div>
                    <div className="text-xs font-medium text-[#C2A67E] bg-[#E6D5B8]/20 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                      {step.time}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`space-y-4 transition-all duration-1000 delay-900 ${
            animationPhase >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <button 
              onClick={onClose} 
              className="group w-full bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:from-[#C2A67E] hover:via-[#B8956A] hover:to-[#E6D5B8] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                Continue Shopping
                <ArrowRight size={18} className="sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </span>
              {/* Shine Effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full h-full transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
            
            <div className="flex items-center justify-center space-x-2 sm:space-x-4 text-xs sm:text-sm text-gray-500">
              <Gift size={14} className="sm:w-4 sm:h-4" />
              <span>Need help? Contact our support team</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-br from-[#E6D5B8] to-[#C2A67E] rounded-full animate-pulse"></div>
          <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-br from-green-400 to-green-500 rounded-full animate-pulse delay-500"></div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;