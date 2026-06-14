import type { Metadata } from 'next';
import { Home } from '@/pages/Home';

export const metadata: Metadata = {
  title: 'Download TikTok Videos Without Watermark',
  description:
    'Fast, free, and secure TikTok video downloader. Download TikTok videos without watermark, in HD quality, and save TikTok MP3 audio.',
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
  return <Home />;
}
