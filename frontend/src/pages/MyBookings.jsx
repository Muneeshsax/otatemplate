import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SEO from '../components/SEO';
import { Search } from 'lucide-react';

const MyBookings = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="My Bookings - BookMyFlight.com"
        description="View and manage your flight bookings with BookMyFlight.com"
      />
      <Header />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-lg shadow-sm p-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-gray-400" size={40} />
            </div>
            <h1 className="text-3xl font-bold mb-4">No Bookings Yet</h1>
            <p className="text-gray-600 mb-8">
              You haven't made any bookings yet. Start searching for your next adventure!
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Search Flights
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
