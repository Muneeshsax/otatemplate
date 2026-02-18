import React, { useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import SEO from '../components/SEO';
import BookingModal from '../components/BookingModal';
import { generateMockFlights, airports } from '../data/mockData';
import { Plane, Clock, ChevronRight, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const from = searchParams.get('from') || 'ORD';
  const to = searchParams.get('to') || 'LAX';
  const departDate = searchParams.get('departDate');
  const returnDate = searchParams.get('returnDate');
  const tripType = searchParams.get('tripType') || 'roundtrip';
  const adults = searchParams.get('adults') || '1';
  const cabinClass = searchParams.get('class') || 'Economy';

  const fromAirport = airports.find((a) => a.code === from);
  const toAirport = airports.find((a) => a.code === to);

  const flights = useMemo(
    () => generateMockFlights(from, to, departDate, returnDate, tripType),
    [from, to, departDate, returnDate, tripType]
  );

  const handleBookFlight = (flight) => {
    setSelectedFlight(flight);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title={`Cheap Flights from ${fromAirport?.city} to ${toAirport?.city} - BookMyFlight.com`}
        description={`Book cheap flights from ${fromAirport?.city} to ${toAirport?.city}. Compare ${flights.length} flights and find the best deals. Starting from $${flights[0]?.price}.`}
      />
      <Header />

      <BookingModal 
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        flightDetails={selectedFlight}
      />

      {/* Search Summary */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Modify Search</span>
          </button>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{fromAirport?.city}</span>
              <ChevronRight size={16} className="text-gray-400" />
              <span className="font-semibold">{toAirport?.city}</span>
            </div>
            <span className="text-gray-400">|</span>
            <span>{format(new Date(departDate), 'MMM dd, yyyy')}</span>
            {tripType === 'roundtrip' && returnDate && (
              <>
                <span className="text-gray-400">-</span>
                <span>{format(new Date(returnDate), 'MMM dd, yyyy')}</span>
              </>
            )}
            <span className="text-gray-400">|</span>
            <span>{adults} Traveler{adults !== '1' ? 's' : ''}</span>
            <span className="text-gray-400">|</span>
            <span>{cabinClass}</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">
          {flights.length} Flights Found
        </h2>

        <div className="space-y-4">
          {flights.map((flight) => (
            <div
              key={flight.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Flight Info */}
                <div className="flex-1">
                  {/* Outbound Flight */}
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={flight.outbound.logo}
                      alt={flight.outbound.airline}
                      className="w-12 h-12 object-contain"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <div className="text-2xl font-bold">{flight.outbound.departTime}</div>
                          <div className="text-sm text-gray-600">{fromAirport?.code}</div>
                        </div>
                        <div className="flex-1 flex flex-col items-center">
                          <div className="text-sm text-gray-600 mb-1">{flight.outbound.duration}</div>
                          <div className="w-full h-px bg-gray-300 relative">
                            <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400 bg-white" size={16} />
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {flight.outbound.stops === 0 ? 'Nonstop' : `${flight.outbound.stops} stop${flight.outbound.stops > 1 ? 's' : ''}`}
                          </div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{flight.outbound.arriveTime}</div>
                          <div className="text-sm text-gray-600">{toAirport?.code}</div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 mt-2">
                        {flight.outbound.airline} • {flight.outbound.flightNumber}
                      </div>
                    </div>
                  </div>

                  {/* Return Flight */}
                  {flight.return && (
                    <div className="flex items-center gap-4 pt-4 border-t">
                      <img
                        src={flight.return.logo}
                        alt={flight.return.airline}
                        className="w-12 h-12 object-contain"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <div>
                            <div className="text-2xl font-bold">{flight.return.departTime}</div>
                            <div className="text-sm text-gray-600">{toAirport?.code}</div>
                          </div>
                          <div className="flex-1 flex flex-col items-center">
                            <div className="text-sm text-gray-600 mb-1">{flight.return.duration}</div>
                            <div className="w-full h-px bg-gray-300 relative">
                              <Plane className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400 bg-white" size={16} />
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {flight.return.stops === 0 ? 'Nonstop' : `${flight.return.stops} stop${flight.return.stops > 1 ? 's' : ''}`}
                            </div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold">{flight.return.arriveTime}</div>
                            <div className="text-sm text-gray-600">{fromAirport?.code}</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-600 mt-2">
                          {flight.return.airline} • {flight.return.flightNumber}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Price & Book Button */}
                <div className="lg:border-l lg:pl-6 flex flex-col items-center lg:items-end gap-3">
                  <div className="text-center lg:text-right">
                    <div className="text-3xl font-bold text-gray-900">${flight.price}</div>
                    <div className="text-sm text-gray-600">per person</div>
                  </div>
                  <button
                    onClick={() => handleBookFlight(flight)}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors w-full lg:w-auto"
                  >
                    Book Now
                  </button>
                  <div className="text-xs text-gray-500">Seats available</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
