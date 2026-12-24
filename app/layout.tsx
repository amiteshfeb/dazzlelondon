import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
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
  title: 'Dazzle: Commercial & Office Cleaning | London · Est. 2011',
  description:
    "London's most trusted commercial office cleaning company. Delivering consistently high standards to 500+ businesses across London since 2011.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
