export const airports = [
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy International Airport', country: 'USA' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International Airport', country: 'USA' },
  { code: 'ORD', city: 'Chicago', name: "O'Hare International Airport", country: 'USA' },
  { code: 'MIA', city: 'Miami', name: 'Miami International Airport', country: 'USA' },
  { code: 'LAS', city: 'Las Vegas', name: 'Harry Reid International Airport', country: 'USA' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International Airport', country: 'USA' },
  { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma International Airport', country: 'USA' },
  { code: 'BOS', city: 'Boston', name: 'Logan International Airport', country: 'USA' },
  { code: 'ATL', city: 'Atlanta', name: 'Hartsfield-Jackson Atlanta International Airport', country: 'USA' },
  { code: 'DFW', city: 'Dallas', name: 'Dallas/Fort Worth International Airport', country: 'USA' },
  { code: 'DEN', city: 'Denver', name: 'Denver International Airport', country: 'USA' },
  { code: 'PHX', city: 'Phoenix', name: 'Phoenix Sky Harbor International Airport', country: 'USA' },
  { code: 'LHR', city: 'London', name: 'Heathrow Airport', country: 'UK' },
  { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle Airport', country: 'France' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport', country: 'UAE' },
  { code: 'NRT', city: 'Tokyo', name: 'Narita International Airport', country: 'Japan' },
  { code: 'SYD', city: 'Sydney', name: 'Sydney Airport', country: 'Australia' },
];

export const airlines = [
  { code: 'UA', name: 'United Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/UA.png' },
  { code: 'DL', name: 'Delta Air Lines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/DL.png' },
  { code: 'AA', name: 'American Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/AA.png' },
  { code: 'WN', name: 'Southwest Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/WN.png' },
  { code: 'B6', name: 'JetBlue Airways', logo: 'https://www.gstatic.com/flights/airline_logos/70px/B6.png' },
  { code: 'AS', name: 'Alaska Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/AS.png' },
  { code: 'NK', name: 'Spirit Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/NK.png' },
  { code: 'F9', name: 'Frontier Airlines', logo: 'https://www.gstatic.com/flights/airline_logos/70px/F9.png' },
];

export const generateMockFlights = (from, to, departDate, returnDate, tripType) => {
  const flights = [];
  const numFlights = 8;

  for (let i = 0; i < numFlights; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const stops = Math.random() > 0.6 ? 0 : Math.random() > 0.5 ? 1 : 2;
    const basePrice = 200 + Math.random() * 600;
    const duration = 2 + Math.random() * 8;
    
    const departHour = 6 + Math.floor(Math.random() * 16);
    const arriveHour = departHour + Math.floor(duration);
    const arriveMinute = Math.floor((duration % 1) * 60);

    const outboundFlight = {
      id: `flight-${i}-outbound`,
      airline: airline.name,
      airlineCode: airline.code,
      logo: airline.logo,
      flightNumber: `${airline.code}${1000 + Math.floor(Math.random() * 9000)}`,
      from: from,
      to: to,
      departTime: `${departHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      arriveTime: `${(arriveHour % 24).toString().padStart(2, '0')}:${arriveMinute.toString().padStart(2, '0')}`,
      duration: `${Math.floor(duration)}h ${Math.floor((duration % 1) * 60)}m`,
      stops: stops,
      date: departDate,
    };

    let returnFlight = null;
    if (tripType === 'roundtrip' && returnDate) {
      const returnDepartHour = 6 + Math.floor(Math.random() * 16);
      const returnArriveHour = returnDepartHour + Math.floor(duration);
      
      returnFlight = {
        id: `flight-${i}-return`,
        airline: airline.name,
        airlineCode: airline.code,
        logo: airline.logo,
        flightNumber: `${airline.code}${1000 + Math.floor(Math.random() * 9000)}`,
        from: to,
        to: from,
        departTime: `${returnDepartHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
        arriveTime: `${(returnArriveHour % 24).toString().padStart(2, '0')}:${Math.floor((duration % 1) * 60).toString().padStart(2, '0')}`,
        duration: `${Math.floor(duration)}h ${Math.floor((duration % 1) * 60)}m`,
        stops: stops,
        date: returnDate,
      };
    }

    flights.push({
      id: `flight-${i}`,
      outbound: outboundFlight,
      return: returnFlight,
      price: Math.round(basePrice),
      tripType: tripType,
    });
  }

  return flights.sort((a, b) => a.price - b.price);
};
