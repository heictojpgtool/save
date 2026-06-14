import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import '../index.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://tiktokdownloader.com'),
  title: {
    default: 'TikTok Downloader - Download TikTok Videos Without Watermark',
    template: '%s | TikTok Downloader',
  },
  description:
    'Download TikTok videos without watermark, in HD quality, and save TikTok MP3 audio. Fast, free, and secure TikTok video downloader.',
  keywords: [
    'TikTok Downloader',
    'Download TikTok Video',
    'TikTok Video Downloader',
    'TikTok Downloader Without Watermark',
    'Download TikTok MP3',
    'Save TikTok Video',
  ],
  robots: 'index, follow',
  openGraph: {
    title: 'TikTok Downloader - Download TikTok Videos Without Watermark',
    description:
      'Fast, free, and secure TikTok video downloader. Download TikTok videos without watermark, in HD quality, and save TikTok MP3 audio.',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-200">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
