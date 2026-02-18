import React, { useState } from 'react';
import Header from '../components/Header';
import SearchForm from '../components/SearchForm';
import SEO from '../components/SEO';
import { Star, Award, Clock, Headphones } from 'lucide-react';

const Home = () => {
  const [showCookieBanner, setShowCookieBanner] = useState(true);
  const airlineLogos = [
    { name: 'United Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/UA.png' },
    { name: 'Delta', logo: 'https://www.gstatic.com/flights/airline_logos/70px/DL.png' },
    { name: 'American Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/AA.png' },
    { name: 'Turkish Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/TK.png' },
    { name: 'Lufthansa', logo: 'https://www.gstatic.com/flights/airline_logos/70px/LH.png' },
    { name: 'Air Canada', logo: 'https://www.gstatic.com/flights/airline_logos/70px/AC.png' },
    { name: 'Qatar Airways', logo: 'https://www.gstatic.com/flights/airline_logos/70px/QR.png' },
    { name: 'Southwest', logo: 'https://www.gstatic.com/flights/airline_logos/70px/WN.png' },
    { name: 'British Airways', logo: 'https://www.gstatic.com/flights/airline_logos/70px/BA.png' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO />
      <Header />

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center py-20 md:py-32"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(https://images.unsplash.com/photo-1528123887526-0775584e2093?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwdG93bnxlbnwwfHx8fDE3NzEzOTEyMjJ8MA&ixlib=rb-4.1.0&q=85)',
        }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Affordable Flights to Anywhere
            </h1>
            <p className="text-xl text-white/90">Your Next Amazing Trip Starts Here</p>
          </div>

          <SearchForm />

          {/* Trustpilot Link */}
          <div className="text-center mt-6">
            <a
              href="https://www.trustpilot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors"
            >
              <span>Review us on</span>
              <Star className="fill-green-500 text-green-500" size={20} />
              <span className="font-semibold">Trustpilot</span>
            </a>
          </div>
        </div>
      </section>

      {/* Trusted Airlines Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted By 500+ Airlines</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {airlineLogos.map((airline, index) => (
              <div
                key={index}
                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
              >
                <img
                  src={airline.logo}
                  alt={airline.name}
                  className="h-12 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Book With Us!</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <Award className="text-teal-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Best Price Guarantee</h3>
              <p className="text-gray-600 leading-relaxed">
                Discovered a lower fare on another site? Get a refund of the difference amount from us.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <Clock className="text-teal-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Quick & Easy</h3>
              <p className="text-gray-600 leading-relaxed">
                We make the whole booking process quick and easy. With just a few clicks, you can book your
                preferred flights at affordable rates.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <Headphones className="text-teal-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Customer Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Get assistance 24/7 on any kind of travel related query. We are happy to assist you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">BookMyFlight.com</h3>
              <p className="text-gray-400 text-sm">
                Your trusted partner for affordable flight bookings worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <p className="text-sm text-gray-400 mb-2">Phone: +1-866-574-1247</p>
              <p className="text-sm text-gray-400">Email: support@bookmyflight.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 BookMyFlight.com. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white py-4 px-4 z-50 shadow-lg">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              Our site uses cookies so we can provide you with the best possible web experience.{' '}
              <a href="#" className="underline hover:text-gray-300">Click here</a> to learn more about how we use cookies.
            </p>
            <button 
              onClick={() => setShowCookieBanner(false)}
              className="bg-teal-600 hover:bg-teal-700 px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap"
            >
              Accept & Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
