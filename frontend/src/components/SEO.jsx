import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = 'BookMyFlight.com - Cheap Flights & Best Airfare Deals',
  description = 'Book cheap flights and find the best airfare deals with BookMyFlight.com. Compare prices from 500+ airlines and save on your next trip. 24/7 customer support.',
  keywords = 'cheap flights, flight tickets, airfare deals, book flights, airline tickets, flight booking, discount flights, travel deals',
  ogImage = 'https://images.unsplash.com/photo-1528123887526-0775584e2093?w=1200&h=630&fit=crop',
  url = 'https://bookmyflight.com',
  type = 'website'
}) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'BookMyFlight.com',
    description: 'Leading online travel agency offering cheap flights and best airfare deals worldwide',
    url: 'https://bookmyflight.com',
    logo: 'https://bookmyflight.com/logo.png',
    telephone: '+1-866-574-1247',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-866-574-1247',
      contactType: 'Customer Service',
      availableLanguage: 'English',
      areaServed: 'Worldwide'
    },
    sameAs: [
      'https://www.facebook.com/bookmyflight',
      'https://www.twitter.com/bookmyflight',
      'https://www.instagram.com/bookmyflight'
    ]
  };

  return (
    <Helmet>
      <title>{String(title)}</title>
      <meta name="description" content={String(description)} />
      <meta name="keywords" content={String(keywords)} />
      <link rel="canonical" href={String(url)} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={String(type)} />
      <meta property="og:url" content={String(url)} />
      <meta property="og:title" content={String(title)} />
      <meta property="og:description" content={String(description)} />
      <meta property="og:image" content={String(ogImage)} />
      <meta property="og:site_name" content="BookMyFlight.com" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={String(url)} />
      <meta name="twitter:title" content={String(title)} />
      <meta name="twitter:description" content={String(description)} />
      <meta name="twitter:image" content={String(ogImage)} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="BookMyFlight.com" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
