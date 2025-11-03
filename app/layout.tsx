import type React from 'react';
import type { Metadata } from 'next';

import './globals.css';

import {
  Mulish as V0_Font_Mulish,
  Mulish as V0_Font_Mulish_Mono,
  Source_Serif_4 as V0_Font_Source_Serif_4,
} from 'next/font/google';

// Initialize fonts
const _mulish = V0_Font_Mulish({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
});
const _mulishMono = V0_Font_Mulish_Mono({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
});
const _sourceSerif_4 = V0_Font_Source_Serif_4({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Hệ thống chấm công',
  description: 'Created with v0',
  generator: 'v0.app',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  );
}
