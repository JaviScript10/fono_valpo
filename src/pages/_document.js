import { Html, Head, Main, NextScript } from 'next/document';
import { SITE_CONFIG } from '../lib/config';

const schemaMarkup = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'Cinthya López Suazo - Fonoaudióloga',
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Valparaíso',
    addressRegion: 'Región de Valparaíso',
    addressCountry: 'CL',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -33.0472,
    longitude: -71.6127,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  priceRange: '$$',
  currenciesAccepted: 'CLP',
  paymentAccepted: 'Cash, Transfer',
  image: `${SITE_CONFIG.url}/cinthya-lopez.jpg`,
  sameAs: [],
  medicalSpecialty: [
    'Speech-Language Pathology',
    'Audiology',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios Fonoaudiológicos',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Evaluación y Terapia de Lenguaje Infantil' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Terapia del Habla' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Estimulación Temprana' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fonoaudiología para Adultos Mayores' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Limpieza de Oído Profesional' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Atención Online' } },
    ],
  },
};

export default function Document() {
  return (
    <Html lang="es-CL">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
