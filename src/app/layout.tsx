import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { MobileBottomBar } from '@/components/MobileBottomBar';

export const metadata: Metadata = {
  metadataBase: new URL('https://kallservices.in'),
  title: {
    default: 'Kall Services — Cleaning Company | Homes, Tanks, Glass & Solar',
    template: '%s | Kall Services',
  },
  description:
    'Kall Services Cleaning Company in Yeshwantpur, Bengaluru provides professional full house cleaning, water tank sanitization, bathroom descaling, architectural glass, and solar panel cleaning.',
  openGraph: {
    title: 'Kall Services — Cleaning Company',
    description:
      'Professional cleaning services in Yeshwantpur, Bengaluru — Full House, Bathroom, Water Tank, Glass, Solar Panel & Doorstep Car Wash.',
    url: 'https://kallservices.in',
    siteName: 'Kall Services',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main id="top" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
          <MobileBottomBar />
        </div>
      </body>
    </html>
  );
}
