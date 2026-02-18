import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Phone, User } from 'lucide-react';

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="text-2xl font-bold">
              <span className="text-navy-900">Book</span>
              <span className="text-teal-600 italic font-extrabold mx-1">MY</span>
              <span className="text-navy-900 uppercase tracking-wide">FLIGHT</span>
            </div>
            <Plane className="text-teal-600" size={28} />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            <button 
              className="flex items-center gap-2 text-gray-700 hover:text-navy-900 transition-colors"
              onClick={() => navigate('/bookings')}
            >
              <User size={20} />
              <span className="hidden sm:inline">My Bookings</span>
            </button>
            
            <a 
              href="tel:+18665741247"
              className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-full hover:bg-teal-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Phone size={20} />
              <span className="font-semibold">+1-866-574-1247</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
