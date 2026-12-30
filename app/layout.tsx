import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { MotionProvider } from '@/components/motion';
import { WhatsAppButton } from '@/components/common';
import '@/styles/common.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const sora = Sora({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sora',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dazzle.london'),
  title: {
    default: 'Dazzle: Commercial & Office Cleaning | London · Est. 2011',
    template: '%s | Dazzle',
  },
  description:
    "London's most trusted commercial office cleaning company. Delivering consistently high standards to 500+ businesses across London since 2011.",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: 'https://dazzle.london/wp-content/uploads/2020/09/fav.png',
    shortcut: 'https://dazzle.london/wp-content/uploads/2020/09/fav.png',
    apple: 'https://dazzle.london/wp-content/uploads/2020/09/fav.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Dazzle: Commercial & Office Cleaning | London · Est. 2011',
    description:
      "London's most trusted commercial office cleaning company. Delivering consistently high standards to 500+ businesses across London since 2011.",
    url: '/',
    siteName: 'Dazzle London',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dazzle: Commercial & Office Cleaning | London · Est. 2011',
    description:
      "London's most trusted commercial office cleaning company. Delivering consistently high standards to 500+ businesses across London since 2011.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppButton />
      </body>
    </html>
  );
}
