import type { Metadata } from 'next';
import { About } from '@/pages/LegalPages';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about TikSaver - The best TikTok Downloader',
};

export default function Page() {
  return <About />;
}
