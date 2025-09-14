import React from 'react';

interface StructuredDataProps {
  type: 'MedicalBusiness' | 'Service' | 'Organization';
  data?: Record<string, unknown>;
}

export default function StructuredData({ type }: StructuredDataProps) {
  const getStructuredData = () => {
    switch (type) {
      case 'MedicalBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': 'MedicalBusiness',
          name: 'Best of You Ästhetik',
          description:
            'Professionelle Botox® Behandlungen in Bonn. Ästhetische Medizin durch erfahrene Ärzte.',
          url: 'https://bestofyou-aesthetic.de',
          telephone: '+49-228-1234567', // Replace with actual phone
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Musterstraße 123', // Replace with actual address
            addressLocality: 'Bonn',
            postalCode: '53111',
            addressCountry: 'DE',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '50.7374',
            longitude: '7.0982',
          },
          openingHours: 'Mo-Fr 09:00-18:00',
          medicalSpecialty: 'Aesthetic Medicine',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Botox Behandlungen',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Botox Stirnfalten',
                  description: 'Professionelle Botox® Behandlung gegen Stirnfalten',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Botox Krähenfüße',
                  description: 'Botox® Behandlung für Krähenfüße um die Augen',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Botox Zornesfalte',
                  description: 'Botox® Behandlung der Zornesfalte zwischen den Augenbrauen',
                },
              },
            ],
          },
          sameAs: [
            'https://www.instagram.com/bestofyou_bonn',
            'https://www.facebook.com/bestofyoubonn',
          ],
        };
      case 'Service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Botox Behandlungen Bonn',
          description:
            'Professionelle Botox® Behandlungen in Bonn für natürliche Gesichtsverjüngung',
          provider: {
            '@type': 'MedicalBusiness',
            name: 'Best of You Ästhetik',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Bonn',
              addressCountry: 'DE',
            },
          },
          areaServed: {
            '@type': 'City',
            name: 'Bonn',
          },
          serviceType: 'Aesthetic Medicine',
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'EUR',
          },
        };
      default:
        return {};
    }
  };

  const structuredData = getStructuredData();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
