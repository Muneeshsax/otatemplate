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

  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://bookmyflight.com'
      }
    ]
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="BookMyFlight.com" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="author" content="BookMyFlight.com" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbData)}
      </script>
    </Helmet>
  );
};

export default SEO;
