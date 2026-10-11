import type { Metadata, Viewport } from 'next';
import './globals.css';
import PerspectiveGrid from '@/components/PerspectiveGrid';
import GlobalLoader from '@/components/GlobalLoader';
import DeviceFpsManager from '@/components/DeviceFpsManager';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
};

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
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isMobile = (window.innerWidth <= 960) || ('ontouchstart' in window) || (navigator.maxTouchPoints > 0 && window.innerWidth <= 1024);
                  if (isMobile) {
                    if ('scrollRestoration' in history) {
                      history.scrollRestoration = 'manual';
                    }
                    if (window.location.hash) {
                      history.replaceState(null, '', window.location.pathname + window.location.search);
                    }
                    window.scrollTo(0, 0);
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ScrollToTop />
        <DeviceFpsManager />
        <GlobalLoader />
        <PerspectiveGrid />
        {children}
        <Footer />
      </body>
    </html>
  );
}
