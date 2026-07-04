import { useEffect } from 'react';
import { BUSINESS_INFO } from '../data';

interface SEOProps {
  title: string;
  description: string;
}

export default function SEO({ title, description }: SEOProps) {
  useEffect(() => {
    // Dynamically update page title
    document.title = `${title} | ${BUSINESS_INFO.name}`;

    // Dynamically inject or update description meta tag
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Dynamically update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', `${title} | ${BUSINESS_INFO.name}`);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', description);

    // Inject Schema.org JSON-LD LocalBusiness data
    const schemaId = 'attraction-salon-schema';
    let schemaScript = document.getElementById(schemaId) as HTMLScriptElement;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = schemaId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      "name": BUSINESS_INFO.name,
      "image": "/src/assets/images/bride_royal_blue_grey_1783153856522.jpg",
      "@id": "https://attraction-beauty-saloon-north-karachi.example.com",
      "url": "https://attraction-beauty-saloon-north-karachi.example.com",
      "telephone": BUSINESS_INFO.phone,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Plot R-261, Sector 11-C, North Karachi",
        "addressLocality": "Karachi",
        "addressRegion": "Sindh",
        "postalCode": "75850",
        "addressCountry": "PK"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": BUSINESS_INFO.coordinates.lat,
        "longitude": BUSINESS_INFO.coordinates.lng
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "13:00",
        "closes": "22:00"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "10"
      }
    };

    schemaScript.textContent = JSON.stringify(localBusinessSchema);

    return () => {
      // Cleanup script if component unmounts (optional, but keep for robustness)
    };
  }, [title, description]);

  return null;
}
