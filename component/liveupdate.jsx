import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function ScrollNotificationPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Hero section is 500px tall
      const heroHeight = 500;
      const scrollPosition = window.scrollY;

      // Show popup when scrolled past the hero section
      if (scrollPosition > heroHeight && !hasShown) {
        setShowPopup(true);
        setHasShown(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasShown]);

  const closePopup = () => {
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-[slideIn_0.4s_ease-out]">
      <div className="bg-white rounded-2xl shadow-2xl w-80 overflow-hidden">
        {/* Header with Logo */}
        <div className="bg-gradient-to-r from-red-600 to-yellow-400 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 220 60"
              width="110"
              height="30"
            >
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
                </linearGradient>
              </defs>

              <path
                d="M25 8 L10 32 H22 L18 52 L38 22 H25 L29 8 Z"
                fill="url(#grad)"
              />

              <text
                x="55"
                y="38"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="26"
                fontWeight="600"
                fill="white"
              >
                LightWatch
              </text>
            </svg>
          </div>
          <button
            onClick={closePopup}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-gray-900 mb-2">
            Live Updates Available!
          </h3>
          <p className="text-sm text-gray-600">
            Stay informed with real-time notifications about power updates and meter status.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}