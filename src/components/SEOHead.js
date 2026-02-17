import Head from 'next/head';
import { SITE_CONFIG } from '../lib/config';

export default function SEOHead({
  title,
  description,
  url,
  image,
  type = 'website',
  noindex = false,
}) {
  const fullTitle = title ? `${title} | Cinthya López Fonoaudióloga Valparaíso` : SITE_CONFIG.name;
  const fullDescription = description || SITE_CONFIG.description;
  const fullUrl = url ? `${SITE_CONFIG.url}${url}` : SITE_CONFIG.url;
  const fullImage = image || `${SITE_CONFIG.url}/cinthya-lopez.jpg`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={SITE_CONFIG.keywords.join(', ')} />
      <link rel="canonical" href={fullUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="es_CL" />
      <meta property="og:site_name" content={SITE_CONFIG.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />

      {/* Geo tags for local SEO */}
      <meta name="geo.region" content="CL-VS" />
      <meta name="geo.placename" content="Valparaíso" />
      <meta name="geo.position" content="-33.0472;-71.6127" />
      <meta name="ICBM" content="-33.0472, -71.6127" />
    </Head>
  );
}
