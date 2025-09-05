import { useState, useEffect } from "react";

const LoadingScreen = ({ brand = "Shopverse", duration = 3000 }) => {
  const messages = [
    "Curating premium experiences",
    "Preparing your personalized journey",
    "Loading exclusive collections",
    "Optimizing your marketplace",
  ];

  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, duration / messages.length);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 3 + 1;
      });
    }, 50);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, [duration, messages.length]);

  return (
    <div className="relative flex items-center justify-center min-h-screen w-full overflow-hidden bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A]">
      {/* Subtle overlay for contrast */}
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative z-10 text-center w-full max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto px-4 xs:px-6 sm:px-8 text-white">
        {/* Brand logo/name */}
        <div className="mb-8 xs:mb-10 sm:mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 xs:w-18 xs:h-18 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-4 xs:mb-5 sm:mb-6 bg-white/20 rounded-xl xs:rounded-2xl shadow-2xl">
            <div className="w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white rounded-md xs:rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-r from-[#C2A67E] to-[#B8956A] rounded"></div>
            </div>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.1em] xs:tracking-[0.15em] sm:tracking-[0.2em] mb-2 drop-shadow-lg">
            {brand.toUpperCase()}
          </h1>
          <div className="w-16 xs:w-20 sm:w-24 md:w-32 h-0.5 bg-gradient-to-r from-[#E6D5B8] to-[#B8956A] mx-auto"></div>
        </div>

        {/* Loading message */}
        <div className="mb-6 xs:mb-7 sm:mb-8 h-6 xs:h-7 sm:h-8 flex items-center justify-center">
          <p
            key={messageIndex}
            className="text-sm xs:text-base sm:text-lg md:text-xl font-light text-white/90 transition-all duration-500 ease-in-out px-2 text-center leading-relaxed"
            style={{
              animation: "fadeInUp 0.6s ease-out",
            }}
          >
            {messages[messageIndex]}
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-6 xs:mb-7 sm:mb-8">
          <div className="w-full max-w-xs xs:max-w-sm sm:max-w-md mx-auto h-1 xs:h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#E6D5B8] via-[#C2A67E] to-[#B8956A] rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${Math.min(progress, 100)}%`,
                backgroundSize: "200% 100%",
                animation: "shimmer 2s infinite",
              }}
            ></div>
          </div>
          <div className="mt-2 xs:mt-3 text-xs xs:text-sm font-light text-white/80">
            {Math.round(Math.min(progress, 100))}%
          </div>
        </div>

        {/* Elegant spinner */}
        <div className="relative flex justify-center mb-8 xs:mb-10 sm:mb-12">
          <div className="relative">
            {/* Outer ring */}
            <div
              className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 border-2 xs:border-[2.5px] sm:border-[3px] border-white/30 rounded-full"
              style={{ animation: "spin 3s linear infinite" }}
            ></div>
            {/* Inner spinning element */}
            <div
              className="absolute top-0.5 left-0.5 xs:top-1 xs:left-1 sm:top-1 sm:left-1 md:top-1.5 md:left-1.5 w-11 h-11 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-17 md:h-17 border-2 xs:border-[2.5px] sm:border-[3px] border-transparent border-t-white rounded-full"
              style={{ animation: "spin 1.5s linear infinite reverse" }}
            ></div>
            {/* Center dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 xs:w-2 xs:h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Subtle hint text */}
        <div className="mt-6 xs:mt-8 sm:mt-12">
          <p className="text-[10px] xs:text-xs sm:text-sm font-light text-white/60 tracking-wide xs:tracking-wider">
            PREMIUM EXPERIENCE LOADING
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        /* Custom responsive breakpoints */
        @media (max-width: 374px) {
          .text-center {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }

        @media (min-width: 475px) {
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }

        @media (min-width: 768px) {
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }

        /* Touch-friendly adjustments */
        @media (hover: none) and (pointer: coarse) {
          .animate-pulse {
            animation-duration: 1.5s;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;