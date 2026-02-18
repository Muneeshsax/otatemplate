import React, { useEffect, useState } from 'react';
import { X, Phone, Clock, Shield, Award } from 'lucide-react';

const BookingModal = ({ isOpen, onClose, flightDetails }) => {
  const [isMobile, setIsMobile] = useState(false);
  const phoneNumber = '+18665741247';

  useEffect(() => {
    // Detect if mobile device
    const checkMobile = () => {
      const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
      
      // If mobile, directly initiate call
      if (mobile && isOpen) {
        window.location.href = `tel:${phoneNumber}`;
        // Still show modal for a moment before redirecting
        setTimeout(() => {
          onClose();
        }, 1000);
      }
    };
    
    checkMobile();
  }, [isOpen, onClose, phoneNumber]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 transition-colors shadow-lg"
        >
          <X size={20} className="text-gray-700" />
        </button>

        {/* Content */}
        <div className="grid md:grid-cols-2">
          {/* Left Side - Image */}
          <div 
            className="relative h-64 md:h-auto bg-cover bg-center"
            style={{
              backgroundImage: 'linear-gradient(rgba(30, 58, 95, 0.1), rgba(30, 58, 95, 0.1)), url(https://images.unsplash.com/photo-1766066014237-00645c74e9c6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwzfHxjdXN0b21lciUyMHNlcnZpY2UlMjBoZWFkc2V0fGVufDB8fHx8MTc3MTM5MjE0Mnww&ixlib=rb-4.1.0&q=85)'
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900/90 to-transparent p-6">
              <div className="flex items-center gap-2 text-white">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Available 24/7</span>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">
                Complete Your Booking
              </h2>
              <p className="text-gray-600">
                Speak with our travel experts to secure the best deals and get instant confirmation
              </p>
            </div>

            {/* Flight Details */}
            {flightDetails && (
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <img 
                    src={flightDetails.outbound.logo} 
                    alt={flightDetails.outbound.airline}
                    className="w-8 h-8 object-contain"
                  />
                  <span className="font-semibold text-sm">{flightDetails.outbound.airline}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {flightDetails.outbound.from} → {flightDetails.outbound.to}
                </div>
                <div className="text-2xl font-bold text-teal-600 mt-2">
                  ${flightDetails.price}
                </div>
              </div>
            )}

            {/* Benefits */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="text-teal-600" size={20} />
                </div>
                <span className="text-sm text-gray-700">Best price guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="text-teal-600" size={20} />
                </div>
                <span className="text-sm text-gray-700">Instant confirmation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="text-teal-600" size={20} />
                </div>
                <span className="text-sm text-gray-700">Secure booking</span>
              </div>
            </div>

            {/* Call Button */}
            <a
              href={`tel:${phoneNumber}`}
              className="block w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-center shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center justify-center gap-3">
                <Phone size={20} />
                <div>
                  <div className="text-sm opacity-90">Call Now</div>
                  <div className="text-lg">+1-866-574-1247</div>
                </div>
              </div>
            </a>

            <p className="text-xs text-gray-500 text-center mt-4">
              Our travel experts are ready to assist you
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
