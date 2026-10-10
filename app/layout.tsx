import type { Metadata } from 'next';
import './globals.css';
import PerspectiveGrid from '@/components/PerspectiveGrid';
import GlobalLoader from '@/components/GlobalLoader';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Bedrock Standard — A Global Growth Enterprise | Make Better Decisions',
  description:
    'Bedrock Standard helps businesses make better decisions and build enduring enterprises. We offer strategy, brand building, growth systems, digital infrastructure, and financial advisory services.',
  keywords: [
    'business consulting',
    'growth enterprise',
    'business strategy',
    'brand building',
    'digital infrastructure',
    'financial advisory',
    'business operations',
    'Bedrock Standard',
  ],
  openGraph: {
    title: 'Bedrock Standard — Make Better Decisions',
    description:
      'A global growth enterprise helping businesses make better decisions and build enduring businesses.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Bedrock Standard',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bedrock Standard — Make Better Decisions',
    description:
      'A global growth enterprise helping businesses make better decisions and build enduring businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
      </head>
      <body>

        <GlobalLoader />
        <PerspectiveGrid />
        {children}
        <Footer />
      </body>
    </html>
  );
}
