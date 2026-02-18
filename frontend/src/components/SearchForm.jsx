import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ChevronDown } from 'lucide-react';
import { airports } from '../data/mockData';
import { format } from 'date-fns';

const SearchForm = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('roundtrip');
  const [fromLocation, setFromLocation] = useState('ORD');
  const [toLocation, setToLocation] = useState('LAX');
  const [departDate, setDepartDate] = useState(format(new Date(Date.now() + 86400000 * 5), 'yyyy-MM-dd'));
  const [returnDate, setReturnDate] = useState(format(new Date(Date.now() + 86400000 * 12), 'yyyy-MM-dd'));
  const [showTravelerDropdown, setShowTravelerDropdown] = useState(false);
  const [travelers, setTravelers] = useState({
    adults: 1,
    children: 0,
    infantLap: 0,
    infantSeat: 0,
  });
  const [cabinClass, setCabinClass] = useState('Economy');

  const totalTravelers = travelers.adults + travelers.children + travelers.infantLap + travelers.infantSeat;

  const handleSearch = (e) => {
    e.preventDefault();
    const searchParams = new URLSearchParams({
      from: fromLocation,
      to: toLocation,
      departDate,
      returnDate: tripType === 'roundtrip' ? returnDate : '',
      tripType,
      adults: travelers.adults,
      children: travelers.children,
      class: cabinClass,
    });
    navigate(`/search?${searchParams.toString()}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Trip Type Tabs */}
      <div className="flex gap-4 mb-4">
        <button
          className={`px-6 py-2 rounded-t-lg font-medium transition-colors ${
            tripType === 'roundtrip' ? 'bg-white text-navy-900' : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
          onClick={() => setTripType('roundtrip')}
        >
          Round trip
        </button>
        <button
          className={`px-6 py-2 rounded-t-lg font-medium transition-colors ${
            tripType === 'oneway' ? 'bg-white text-navy-900' : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
          onClick={() => setTripType('oneway')}
        >
          One way
        </button>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white rounded-lg shadow-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          {/* From */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none cursor-pointer"
              >
                {airports.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* To */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 appearance-none cursor-pointer"
              >
                {airports.map((airport) => (
                  <option key={airport.code} value={airport.code}>
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Departure Date */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">Departure</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="date"
                value={departDate}
                onChange={(e) => setDepartDate(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                required
              />
            </div>
          </div>

          {/* Return Date */}
          {tripType === 'roundtrip' && (
            <div className="relative">
              <label className="block text-sm text-gray-600 mb-1">Return</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                  required
                />
              </div>
            </div>
          )}

          {/* Travelers & Class */}
          <div className="relative">
            <label className="block text-sm text-gray-600 mb-1">Traveler & Class</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <button
                type="button"
                onClick={() => setShowTravelerDropdown(!showTravelerDropdown)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-left bg-white"
              >
                {totalTravelers} Adult{totalTravelers !== 1 ? 's' : ''}, {cabinClass}
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2" size={20} />
              </button>
            </div>

            {/* Dropdown */}
            {showTravelerDropdown && (
              <div className="absolute top-full mt-2 left-0 w-full md:w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Adult</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTravelers({ ...travelers, adults: Math.max(1, travelers.adults - 1) })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{travelers.adults}</span>
                      <button
                        type="button"
                        onClick={() => setTravelers({ ...travelers, adults: travelers.adults + 1 })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Child (2-11)</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setTravelers({ ...travelers, children: Math.max(0, travelers.children - 1) })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{travelers.children}</span>
                      <button
                        type="button"
                        onClick={() => setTravelers({ ...travelers, children: travelers.children + 1 })}
                        className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <label className="block text-sm font-medium mb-2">Cabin Class</label>
                    <select
                      value={cabinClass}
                      onChange={(e) => setCabinClass(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option>Economy</option>
                      <option>Premium Economy</option>
                      <option>Business</option>
                      <option>First</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowTravelerDropdown(false)}
                    className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition-colors font-medium"
                  >
                    DONE
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="bg-teal-600 text-white py-3 px-8 rounded-lg hover:bg-teal-700 transition-all font-semibold flex items-center justify-center gap-2 col-span-1 md:col-span-2 lg:col-span-1 shadow-md hover:shadow-lg"
          >
            <Search size={20} />
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
