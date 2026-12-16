
import '../index.css';

const siteUrl = 'https://quinova.tech';
const logoUrl = `${siteUrl}/logo.svg`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Quinova IT Solutions | Websites, Software & Digital Solutions',
    template: '%s',
  },
  description:
    'Quinova IT Solutions helps businesses plan and build websites, ecommerce platforms, software, mobile apps and digital experiences from Lucknow, India.',
  openGraph: {
    type: 'website',
    siteName: 'Quinova IT Solutions',
    images: [
      {
        url: logoUrl,
        alt: 'Quinova IT Solutions Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    images: [logoUrl],
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Quinova IT Solutions',
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: logoUrl },
        image: logoUrl,
        email: 'solutions@quinova.tech',
        telephone: '+916389600624',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lucknow',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.instagram.com/quinova.official/',
          'https://x.com/QuinovaITS',
          'https://www.facebook.com/profile.php?id=61586674365553',
          'https://www.linkedin.com/company/quinova-it-solutions/',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Quinova IT Solutions',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}
