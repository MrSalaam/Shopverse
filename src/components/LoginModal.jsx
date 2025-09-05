// src/components/LoginModal.jsx
import React, { useState } from "react";
import { X, User, Lock, Mail, Eye, EyeOff } from "lucide-react";

const LoginModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
      <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-sm sm:max-w-md lg:max-w-lg mx-2 sm:mx-4 relative overflow-hidden shadow-2xl max-h-[95vh] overflow-y-auto">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-gradient-to-bl from-[#E6D5B8]/20 to-transparent rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-tr from-[#C2A67E]/15 to-transparent rounded-full blur-xl"></div>
        
        <div className="relative p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6 sm:mb-8">
            <div className="flex-1 pr-2">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 leading-tight">
                <span className="bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] bg-clip-text text-transparent">
                  {isLogin ? 'Welcome Back' : 'Join Us'}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {isLogin ? 'Sign in to your account' : 'Create your new account'}
              </p>
            </div>
            <button 
              onClick={onClose} 
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg sm:rounded-xl transition-colors duration-200 group flex-shrink-0"
            >
              <X size={18} className="sm:w-5 sm:h-5 text-gray-500 group-hover:text-gray-700 transition-colors duration-200" />
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4 sm:space-y-5 lg:space-y-6">
            {/* Name Field (Sign Up Only) */}
            {!isLogin && (
              <div className="group">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                    <User size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>
            )}

            {/* Email Field */}
            <div className="group">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                  <Mail size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                </div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="group">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                  <Lock size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 group-focus-within:text-[#C2A67E] transition-colors duration-200" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-4 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-[#E6D5B8]/50 focus:border-[#C2A67E] transition-all duration-200 text-gray-800 placeholder-gray-400 text-sm sm:text-base"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 sm:pr-4 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 hover:text-gray-600 transition-colors duration-200" />
                  ) : (
                    <Eye size={16} className="sm:w-[18px] sm:h-[18px] text-gray-400 hover:text-gray-600 transition-colors duration-200" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-base sm:text-lg hover:from-[#C2A67E] hover:via-[#B8956A] hover:to-[#E6D5B8] transition-all duration-300 transform hover:scale-[1.01] sm:hover:scale-[1.02] hover:shadow-lg active:scale-[0.99] touch-manipulation"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </div>

          {/* Toggle Between Login/Signup */}
          <div className="mt-6 sm:mt-8 text-center">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs sm:text-sm">
                <span className="px-3 sm:px-4 bg-white text-gray-500">or</span>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-6">
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
              </p>
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="group relative inline-flex items-center text-gray-700 font-semibold hover:text-gray-900 transition-colors duration-200 text-sm sm:text-base touch-manipulation"
              >
                <span className="relative">
                  {isLogin ? 'Create Account' : 'Sign In Instead'}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#E6D5B8] to-[#C2A67E] group-hover:w-full transition-all duration-300"></span>
                </span>
              </button>
            </div>
          </div>

          {/* Remember Me / Forgot Password (Login Only) */}
          {isLogin && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 sm:mt-6 text-xs sm:text-sm space-y-3 sm:space-y-0">
              <label className="flex items-center space-x-2 text-gray-600 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-[#C2A67E] focus:ring-[#E6D5B8] w-4 h-4 touch-manipulation" 
                />
                <span>Remember me</span>
              </label>
              <a 
                href="#" 
                className="text-gray-600 hover:text-[#C2A67E] transition-colors duration-200 underline sm:no-underline sm:hover:underline touch-manipulation text-center sm:text-left"
              >
                Forgot password?
              </a>
            </div>
          )}
        </div>

        {/* Bottom Accent */}
        <div className="h-1 bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A]"></div>
      </div>
    </div>
  );
};

export default LoginModal;