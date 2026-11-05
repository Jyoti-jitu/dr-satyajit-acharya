import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://drsatyajitacharya.com'),
  title: {
    default: 'Dr. Satyajit Acharya | Pulmonologist & Sleep Medicine Specialist in Bhubaneswar',
    template: '%s | Dr. Satyajit Acharya - Bhubaneswar Pulmonologist'
  },
  description: 'Official medical website of Dr. Satyajit Acharya, MBBS, DNB (Respiratory Diseases), PDF (Pulmonology, CMC Vellore). Consultant Pulmonologist at SUM Ultimate Medicare, Bhubaneswar, specializing in asthma, COPD, ILD, bronchoscopy, and sleep medicine.',
  keywords: [
    'Dr Satyajit Acharya',
    'Pulmonologist in Bhubaneswar',
    'Best Chest Specialist Bhubaneswar',
    'Lung Specialist Bhubaneswar',
    'Respiratory Doctor Odisha',
    'Sleep Apnea Specialist Bhubaneswar',
    'Bronchoscopy Specialist Bhubaneswar',
    'SUM Ultimate Medicare Pulmonologist',
    'Asthma COPD Specialist Bhubaneswar'
  ],
  authors: [{ name: 'Dr. Satyajit Acharya' }],
  creator: 'Dr. Satyajit Acharya',
  publisher: 'Dr. Satyajit Acharya',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'profile',
    locale: 'en_IN',
    url: 'https://drsatyajitacharya.com',
    title: 'Dr. Satyajit Acharya | Pulmonary & Sleep Medicine Specialist Bhubaneswar',
    description: 'Expert respiratory and sleep medicine care by Dr. Satyajit Acharya, MBBS, DNB (Respiratory Diseases), PDF (Pulmonology CMC Vellore). Practicing at SUM Ultimate Medicare, Bhubaneswar.',
    siteName: 'Dr. Satyajit Acharya - Pulmonologist',
    images: [
      {
        url: '/images/doctor/dr-satyajit-acharya-portrait.jpg',
        width: 1024,
        height: 1024,
        alt: 'Dr. Satyajit Acharya - Pulmonologist in Bhubaneswar',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://drsatyajitacharya.com',
  },
};

export default function RootLayout({ children }) {
  // Global Physician Structured Data for Local & Clinical SEO
  const physicianSchema = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: 'Dr. Satyajit Acharya',
    jobTitle: 'Consultant Pulmonologist & Sleep Medicine Specialist',
    description: 'Specialist in Pulmonary Medicine, Respiratory Diseases, Sleep-Disordered Breathing, and Diagnostic Bronchoscopy in Bhubaneswar, Odisha.',
    image: 'https://drsatyajitacharya.com/images/doctor/dr-satyajit-acharya-portrait.jpg',
    url: 'https://drsatyajitacharya.com',
    telephone: '+91-0674-3500500',
    medicalSpecialty: [
      'Pulmonology',
      'Respiratory Medicine',
      'Sleep Medicine'
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Christian Medical College (CMC), Vellore'
      }
    ],
    worksFor: {
      '@type': 'Hospital',
      name: 'SUM Ultimate Medicare',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'K-8, Kalinga Nagar, Ghatikia',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751003',
        addressCountry: 'IN'
      },
      telephone: '+91-0674-3500500'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'K-8, Kalinga Nagar, Ghatikia',
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      postalCode: '751003',
      addressCountry: 'IN'
    }
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-navy antialiased selection:bg-accent selection:text-primary-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

