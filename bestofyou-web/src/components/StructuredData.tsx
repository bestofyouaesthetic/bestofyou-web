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
          name: 'Best of You Ästhetik Bonn',
          description:
            'Best of You Ästhetik Bonn - Professionelle ästhetische Medizin Behandlungen in Bonn. Botox®, Hyaluron, Anti-Aging und mehr durch erfahrene Ärzte bei Best of You Ästhetik.',
          url: 'https://bestofyou-aesthetic.de',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Am Michaelshof 4A 3.OG',
            addressLocality: 'Bonn',
            postalCode: '53177',
            addressCountry: 'DE',
          },
          medicalSpecialty: 'Aesthetic Medicine',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Best of You Ästhetische Medizin Bonn Behandlungen',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Best of You Ästhetische Medizin Botox Stirnfalten Bonn',
                  description:
                    'Professionelle Botox® Behandlung gegen Stirnfalten bei Best of You Ästhetische Medizin in Bonn',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Best of You Ästhetische Medizin Botox Krähenfüße Bonn',
                  description:
                    'Botox® Behandlung für Krähenfüße um die Augen bei Best of You Ästhetische Medizin in Bonn',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'MedicalProcedure',
                  name: 'Best of You Ästhetische Medizin Botox Zornesfalte Bonn',
                  description:
                    'Botox® Behandlung der Zornesfalte zwischen den Augenbrauen bei Best of You Ästhetische Medizin in Bonn',
                },
              },
            ],
          },
          sameAs: ['https://www.instagram.com/bestofyou_aesthetic/'],
        };
      case 'Service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Best of You Ästhetische Medizin Botox Behandlungen Bonn',
          description:
            'Best of You Ästhetische Medizin - Professionelle Botox® Behandlungen in Bonn für natürliche Gesichtsverjüngung',
          provider: {
            '@type': 'MedicalBusiness',
            name: 'Best of You Ästhetik Bonn',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Am Michaelshof 4A 3.OG',
              addressLocality: 'Bonn',
              postalCode: '53177',
              addressCountry: 'DE',
            },
          },
          areaServed: {
            '@type': 'City',
            name: 'Bonn',
          },
          serviceType: 'Aesthetic Medicine',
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
