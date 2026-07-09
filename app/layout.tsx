import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'K2 Khao Daba Ke | Authentic Indo-Chinese Food in Lucknow',
  description: 'Welcome to K2 Khao Daba Ke! Enjoy the best Indian and Chinese cuisine in Lucknow. Dine-in, Takeaway, and Delivery via Zomato & Swiggy.',
  keywords: 'Chinese restaurant, Indian restaurant, Lucknow food, K2 Khao Daba Ke, Momo, Noodles, Zomato, Swiggy',
  openGraph: {
    title: 'K2 Khao Daba Ke | Lucknow',
    description: 'Authentic Indian and Chinese cuisine in Indira Nagar, Lucknow.',
    type: 'website',
    locale: 'en_IN',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Work+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body>{children}</body>
    </html>
  );
}
